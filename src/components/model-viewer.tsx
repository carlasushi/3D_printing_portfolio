"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export type ModelInitialView = {
  /** Polar angle from +Y in degrees (0 = top-down, 90 = horizon). */
  polarDeg: number;
  /** Azimuth around Y in degrees. */
  azimuthDeg: number;
  /** Multiplier on fit distance (>1 pulls camera back). */
  distanceScale?: number;
};

type ModelViewerProps = {
  src: string;
  className?: string;
  /** Accessible label for the canvas region. */
  label?: string;
  /** Landing / reset camera on the fitted sphere. */
  initialView?: ModelInitialView;
  /** Hide the rotate hint and zoom controls. */
  showControls?: boolean;
  /** Replace the file material with a flat clay color, as a hex string. */
  shadeColor?: string;
  /** Keep the file color from blowing out under the studio lights. */
  naturalColor?: boolean;
  /** Frame at a shared size and shade with the crab / scorpion glass material. */
  uniformFrame?: boolean;
};

type ViewerApi = {
  reset: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
};

function disposeObject(root: THREE.Object3D) {
  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.geometry?.dispose();
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const material of materials) {
        if (!material) continue;
        for (const key of Object.keys(material) as (keyof THREE.Material)[]) {
          const value = material[key];
          if (value && typeof value === "object" && "minFilter" in (value as object)) {
            (value as THREE.Texture).dispose();
          }
        }
        material.dispose();
      }
    }
  });
}

export function ModelViewer({
  src,
  className = "",
  label = "Interactive 3D model",
  initialView,
  showControls = true,
  shadeColor,
  naturalColor = false,
  uniformFrame = false,
}: ModelViewerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<ViewerApi | null>(null);
  const touchTurnRef = useRef(false);
  const syncTouchRef = useRef<(() => void) | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [coarsePointer, setCoarsePointer] = useState(false);
  const [touchTurn, setTouchTurn] = useState(false);
  touchTurnRef.current = touchTurn;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let frameId = 0;
    let modelRoot: THREE.Object3D | null = null;

    setStatus("loading");
    setErrorMessage(null);

    const width = host.clientWidth || 640;
    const height = host.clientHeight || 480;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.01, 200);
    camera.position.set(1.8, 1.2, 2.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const canvas = renderer.domElement;
    const applyTouch = () => {
      const turning = coarse && touchTurnRef.current;
      const action = !coarse || turning ? "none" : "pan-y";
      canvas.style.touchAction = action;
      host.style.touchAction = action;
    };
    const blockPageScrollSteal = (event: PointerEvent) => {
      if (!coarse || touchTurnRef.current) return;
      if (event.pointerType !== "touch") return;
      event.stopImmediatePropagation();
    };
    applyTouch();
    syncTouchRef.current = applyTouch;
    canvas.addEventListener("pointerdown", blockPageScrollSteal, true);
    canvas.addEventListener("pointermove", blockPageScrollSteal, true);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;

    const ambient = new THREE.AmbientLight(0xffffff, naturalColor ? 0.62 : 0.35);
    const hemi = new THREE.HemisphereLight(0xffffff, 0xc8c8c8, naturalColor ? 0.08 : 0.55);
    const key = new THREE.DirectionalLight(0xffffff, naturalColor ? 0.28 : 1.15);
    key.position.set(4.5, 7, 3.5);
    const fill = new THREE.DirectionalLight(0xffffff, naturalColor ? 0.08 : 0.45);
    fill.position.set(-5, 2.5, -2);
    const rim = new THREE.DirectionalLight(0xffffff, naturalColor ? 0.06 : 0.55);
    rim.position.set(-2, 4, -5);
    scene.add(ambient, hemi, key, fill, rim);
    if (naturalColor) {
      renderer.toneMapping = THREE.LinearToneMapping;
      renderer.toneMappingExposure = 1;
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = true;
    controls.minDistance = 0.35;
    controls.maxDistance = 12;
    controls.target.set(0, 0, 0);

    const initialCamera = camera.position.clone();
    const initialTarget = controls.target.clone();
    let modelCentered = false;
    let userOrbited = false;
    let lastFitWidth = width;
    let lastFitHeight = height;
    controls.addEventListener("start", () => {
      userOrbited = true;
    });

    const fitCameraToObject = (object: THREE.Object3D) => {
      if (!modelCentered) {
        const box = new THREE.Box3().setFromObject(object);
        const center = box.getCenter(new THREE.Vector3());
        object.position.sub(center);
        modelCentered = true;
      }

      const fittedBox = new THREE.Box3().setFromObject(object);
      const fittedSize = fittedBox.getSize(new THREE.Vector3());
      const maxDim = Math.max(fittedSize.x, fittedSize.y, fittedSize.z) || 1;
      const sphere = new THREE.Sphere();
      fittedBox.getBoundingSphere(sphere);

      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
      const fitFov = Math.min(vFov, hFov);
      const distanceScale = initialView?.distanceScale ?? 1;
      const distance =
        (sphere.radius / Math.sin(fitFov / 2)) * 1.25 * distanceScale;

      camera.near = Math.max(distance / 100, 0.01);
      camera.far = Math.max(distance * 100, 50);
      camera.updateProjectionMatrix();

      const polarDeg = initialView?.polarDeg ?? 67;
      const azimuthDeg = initialView?.azimuthDeg ?? 42;
      camera.position.setFromSphericalCoords(
        distance,
        THREE.MathUtils.degToRad(polarDeg),
        THREE.MathUtils.degToRad(azimuthDeg),
      );
      controls.target.set(0, 0, 0);
      controls.minDistance = maxDim * 0.35;
      controls.maxDistance = Math.max(maxDim * 12 * distanceScale, distance * 3);
      controls.update();

      initialCamera.copy(camera.position);
      initialTarget.copy(controls.target);
    };

    let scrollSpin = 0;

    apiRef.current = {
      reset: () => {
        camera.position.copy(initialCamera);
        controls.target.copy(initialTarget);
        controls.update();
        scrollSpin = 0;
        if (modelRoot) modelRoot.rotation.y = 0;
      },
      zoomIn: () => {
        const offset = camera.position.clone().sub(controls.target);
        camera.position.copy(controls.target).add(offset.multiplyScalar(0.82));
        controls.update();
      },
      zoomOut: () => {
        const offset = camera.position.clone().sub(controls.target);
        camera.position.copy(controls.target).add(offset.multiplyScalar(1.22));
        controls.update();
      },
    };

    const loader = new GLTFLoader();
    loader.load(
      src,
      (gltf) => {
        if (disposed) {
          disposeObject(gltf.scene);
          return;
        }
        modelRoot = gltf.scene;
        const shade = shadeColor
          ? new THREE.MeshStandardMaterial({
              color: shadeColor,
              roughness: 0.64,
              metalness: 0.04,
            })
          : null;
        let nomadGroups: number[][] | null = null;
        modelRoot.traverse((object) => {
          const nomad = (
            object.userData as { nomad?: { groups?: { color?: number[] }[] } }
          ).nomad;
          if (nomad?.groups) {
            nomadGroups = nomad.groups.map((group) => group.color ?? [1, 1, 1]);
          }
          const mesh = object as THREE.Mesh;
          if (!mesh.isMesh) return;
          if (shade || !mesh.geometry.getAttribute("normal")) {
            mesh.geometry.computeVertexNormals();
          }
          if (shade) mesh.material = shade;
          if (naturalColor && !shade && mesh.material && "color" in mesh.material) {
            const source = mesh.material as THREE.MeshStandardMaterial;
            const groupIndex = (
              mesh.geometry.userData as { nomad?: { group?: number } }
            ).nomad?.group;
            const groupColor =
              nomadGroups && typeof groupIndex === "number"
                ? nomadGroups[groupIndex]
                : null;
            mesh.material = new THREE.MeshLambertMaterial({
              color: groupColor
                ? new THREE.Color(groupColor[0], groupColor[1], groupColor[2])
                : source.color,
              vertexColors: groupColor ? false : source.vertexColors === true,
              side: source.side,
            });
          }
        });
        scene.add(modelRoot);
        if (uniformFrame) {
          modelRoot.traverse((object) => {
            const mesh = object as THREE.Mesh;
            if (!mesh.isMesh) return;
            if (!mesh.geometry.getAttribute("normal")) {
              mesh.geometry.computeVertexNormals();
            }
            const previous = mesh.material;
            mesh.material = new THREE.MeshPhysicalMaterial({
              color: 0xffffff,
              metalness: 0,
              roughness: 0,
              transmission: 1,
              thickness: 0,
              ior: 2.077,
              specularIntensity: 1.411,
              specularColor: new THREE.Color(0xffffff),
              side: THREE.DoubleSide,
              vertexColors: true,
            });
            const materials = Array.isArray(previous) ? previous : [previous];
            for (const material of materials) material?.dispose();
          });
          modelRoot.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(modelRoot);
          const size = new THREE.Vector3();
          box.getSize(size);
          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          modelRoot.scale.multiplyScalar(1 / maxDim);
          modelRoot.updateMatrixWorld(true);
        }
        fitCameraToObject(modelRoot);
        setStatus("ready");
      },
      undefined,
      (error) => {
        if (disposed) return;
        console.error("Failed to load GLB:", error);
        setStatus("error");
        setErrorMessage("Unable to load 3D model.");
      },
    );

    const resize = () => {
      if (!host) return;
      const nextWidth = host.clientWidth;
      const nextHeight = host.clientHeight;
      if (nextWidth === 0 || nextHeight === 0) return;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(nextWidth, nextHeight, false);
      // Re-fit landing frame when the card aspect changes (desktop layout).
      const sizeChanged =
        Math.abs(nextWidth - lastFitWidth) > 2 ||
        Math.abs(nextHeight - lastFitHeight) > 2;
      if (modelRoot && !userOrbited && sizeChanged) {
        lastFitWidth = nextWidth;
        lastFitHeight = nextHeight;
        fitCameraToObject(modelRoot);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const nextScrollY = window.scrollY;
      const delta = nextScrollY - lastScrollY;
      lastScrollY = nextScrollY;
      if (!coarse || reduceMotion || touchTurnRef.current || !modelRoot || delta === 0) return;
      const rect = host.getBoundingClientRect();
      const viewHeight = window.innerHeight || 1;
      if (rect.bottom < 0 || rect.top > viewHeight) return;
      const center = (rect.top + rect.bottom) / 2;
      const visibility = 1 - Math.min(Math.abs(center - viewHeight / 2) / viewHeight, 1);
      scrollSpin += delta * 0.008 * (0.35 + visibility);
    };
    if (coarse && !reduceMotion) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const renderLoop = () => {
      frameId = window.requestAnimationFrame(renderLoop);
      if (modelRoot && coarse && !reduceMotion && !touchTurnRef.current) {
        modelRoot.rotation.y += (scrollSpin - modelRoot.rotation.y) * 0.18;
      }
      controls.update();
      renderer.render(scene, camera);
    };
    renderLoop();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      resizeObserver.disconnect();
      apiRef.current = null;
      syncTouchRef.current = null;
      canvas.removeEventListener("pointerdown", blockPageScrollSteal, true);
      canvas.removeEventListener("pointermove", blockPageScrollSteal, true);
      controls.dispose();
      if (modelRoot) {
        scene.remove(modelRoot);
        disposeObject(modelRoot);
      }
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [src, shadeColor, naturalColor, uniformFrame, initialView?.polarDeg, initialView?.azimuthDeg, initialView?.distanceScale]);

  useEffect(() => {
    const query = window.matchMedia("(pointer: coarse)");
    const update = () => setCoarsePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    syncTouchRef.current?.();
  }, [touchTurn]);

  return (
    <div className={`relative isolate overflow-hidden bg-white ${className}`}>
      <div
        ref={hostRef}
        className="absolute inset-0"
        role="img"
        aria-label={label}
      />

      {status === "loading" ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-white/80">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
            Loading model…
          </p>
        </div>
      ) : null}

      {status === "error" ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white px-4">
          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
            {errorMessage}
          </p>
        </div>
      ) : null}

      {showControls ? (
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 sm:p-4">
        <p className="max-w-[12rem] text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/55 sm:max-w-none sm:text-[10px]">
          {coarsePointer
            ? touchTurn
              ? "Drag to turn"
              : "Scroll to turn"
            : "Drag to rotate · Scroll to zoom"}
        </p>
        <div className="pointer-events-auto flex gap-1.5">
          {coarsePointer ? (
            <ControlButton
              label={touchTurn ? "Done turning" : "Rotate model"}
              onClick={() => setTouchTurn((value) => !value)}
            >
              {touchTurn ? "Done" : "Rotate"}
            </ControlButton>
          ) : null}
          <ControlButton label="Zoom out" onClick={() => apiRef.current?.zoomOut()}>
            −
          </ControlButton>
          <ControlButton label="Zoom in" onClick={() => apiRef.current?.zoomIn()}>
            +
          </ControlButton>
          <ControlButton label="Reset view" onClick={() => apiRef.current?.reset()}>
            Reset
          </ControlButton>
        </div>
      </div>
      ) : null}
    </div>
  );
}

function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="bg-white px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-placeholder sm:text-[10px]"
    >
      {children}
    </button>
  );
}
