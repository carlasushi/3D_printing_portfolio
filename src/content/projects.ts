import type { FdmCaseStudy } from "@/content/fdm-case-study";
import {
  cancerCrabFdmCaseStudy,
  scorpionPorcelainFdmCaseStudy,
  scorpionResinCaseStudy,
} from "@/content/fdm-case-study";

export type MediaEmphasis = "primary" | "secondary" | "sole";

export type MediaFrame = {
  label: string;
  emphasis: MediaEmphasis;
  imageHref?: string;
  caption?: string;
};

export type SpecificationEntry = {
  text: string;
  href?: string;
};

export type Specification = {
  label: string;
  /** Leave unset until the real project value is known. */
  value?: string;
  /** Optional multi-part value (supports linked items). */
  entries?: SpecificationEntry[];
};

export type ModelInitialView = {
  polarDeg: number;
  azimuthDeg: number;
  /** Multiplier on fit distance (>1 pulls camera back). */
  distanceScale?: number;
};

export type ModelAsset = {
  /** Public path to a GLB for the interactive viewer. */
  glb: string;
  /** Public path to an STL download (optional if downloading the GLB instead). */
  stl?: string;
  /** Optional download filename hint for the browser. */
  stlFileName?: string;
  /** Override download URL (defaults to stl, or glb when stl is unset). */
  downloadHref?: string;
  downloadFileName?: string;
  /** Link text for the file download. */
  downloadLabel?: string;
  label?: string;
  /** Landing / reset camera for this model. */
  initialView?: ModelInitialView;
};

/** Downloadable part drawing shown under the INPUT model / STL row. */
export type TechnicalDrawing = {
  number: string;
  title: string;
  /** Short part note visible under the title. */
  note?: string;
  imageHref?: string;
  downloadHref?: string;
  downloadFileName?: string;
  downloadLabel?: string;
};

/** Bullet that may include an inline project/reference link. */
export type NarrativeBullet =
  | string
  | {
      text: string;
      href?: string;
      linkLabel?: string;
      /** Text after the link (e.g. a closing parenthesis). */
      afterLink?: string;
    };

/** Text brief for CAD / scope columns (no fabricated output). */
export type StageNarrative = {
  summary: string;
  bullets?: NarrativeBullet[];
  note?: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  frames: MediaFrame[];
  /** When set, replaces the primary 3D preview placeholder with an interactive viewer. */
  model?: ModelAsset;
  /** Extra model viewers + STL downloads shown under the primary DOWNLOAD STL. */
  additionalModels?: ModelAsset[];
  /** Optional one-line assembly context above technical drawings. */
  drawingsIntro?: string;
  /** Part drawings listed under the STL download (top → bottom assembly order). */
  technicalDrawings?: TechnicalDrawing[];
  /** Rich FDM case study content for Section 02. */
  fdmCaseStudy?: FdmCaseStudy;
  /** CAD / collaboration brief when there is no media output. */
  narrative?: StageNarrative;
  specifications?: Specification[];
};

/**
 * Repeatable project unit: collapsed browse row + expandable stage matrix.
 * `fabrication` = INPUT → PROCESS → OUTPUT. `cad` = MODEL → DRAWINGS (no output).
 */
export type ProjectLayout = "fabrication" | "cad";

/** Expandable fabrication path on a dual-output project page. */
export type ProjectSection = {
  id: string;
  title: string;
  signals?: string[];
  defaultOpen?: boolean;
  layout?: ProjectLayout;
  stages: ProcessStep[];
};

export type Project = {
  id: string;
  index: string;
  title: string;
  /** One-line hook shown while collapsed — why someone should expand. */
  teaser: string;
  /** Compact signals under the teaser (material, process, place). */
  signals?: string[];
  /** Grid card image (Perimeter-style catalog). */
  coverHref?: string;
  /** Prefer GLB cover rendering on the home grid when set. */
  coverGlb?: string;
  /** Landing camera for the home-grid GLB cover. */
  coverView?: ModelInitialView;
  /** Secondary line under the title on the home grid (publisher/vendor analog). */
  series?: string;
  /** Open on first load. Prefer one featured project. */
  defaultExpanded?: boolean;
  /** Stage matrix shape. Defaults to fabrication (3 columns). */
  layout?: ProjectLayout;
  /** Optional page intro above expandable sections. */
  intro?: StageNarrative;
  /** When set, detail page shows expandable sections instead of a single matrix. */
  sections?: ProjectSection[];
  stages: ProcessStep[];
};

export const portfolio = {
  category: "Digital fabrication / 3D printing / ceramics",
  title: "Carla Paloma",
};

export const stage01Specifications: Specification[] = [
  {
    label: "Software",
    entries: [
      { text: "Nomad Sculpt", href: "https://nomadsculpt.com/manual/" },
      { text: "Blender", href: "https://www.blender.org" },
      { text: "FreeCAD", href: "https://www.freecad.org" },
      {
        text: "Formware (STL repair)",
        href: "https://www.formware.co/onlinestlrepair",
      },
    ],
  },
  { label: "File format", value: "glTF | STL" },
];

/** Patch specification values by label without rewriting the whole list. */
export function withSpecificationValues(
  specifications: Specification[],
  values: Record<string, string>,
): Specification[] {
  return specifications.map((item) =>
    values[item.label] !== undefined ? { ...item, value: values[item.label] } : item,
  );
}

/** Shared three-stage template. Override values per project without rewriting layout. */
export function createProjectStages(
  overrides: Partial<Record<"01" | "02" | "03", Partial<ProcessStep>>> = {},
): ProcessStep[] {
  const stages: ProcessStep[] = [
    {
      number: "01",
      title: "INPUT",
      frames: [{ label: "3D model preview", emphasis: "primary" }],
      specifications: stage01Specifications,
    },
    {
      number: "02",
      title: "PROCESS",
      frames: [
        { label: "Photograph", emphasis: "primary" },
        { label: "Technical drawing or slicer screenshot", emphasis: "secondary" },
      ],
      specifications: [
        { label: "Printer model" },
        { label: "Slicer" },
        { label: "Filament material" },
        { label: "Layer height" },
        { label: "Infill" },
        { label: "Print duration" },
      ],
    },
    {
      number: "03",
      title: "OUTPUT",
      frames: [{ label: "Image", emphasis: "sole" }],
    },
  ];

  return stages.map((stage) => {
    const override = overrides[stage.number as "01" | "02" | "03"];
    if (!override) return stage;

    return {
      ...stage,
      ...override,
      frames: override.frames ?? stage.frames,
      model: override.model ?? stage.model,
      additionalModels: override.additionalModels ?? stage.additionalModels,
      drawingsIntro: override.drawingsIntro ?? stage.drawingsIntro,
      technicalDrawings: override.technicalDrawings ?? stage.technicalDrawings,
      fdmCaseStudy: override.fdmCaseStudy ?? stage.fdmCaseStudy,
      narrative: override.narrative ?? stage.narrative,
      specifications: override.specifications ?? stage.specifications,
    };
  });
}

type CreateProjectConfig = {
  id: string;
  index: string;
  title: string;
  teaser: string;
  signals?: string[];
  coverHref?: string;
  coverGlb?: string;
  coverView?: ModelInitialView;
  series?: string;
  defaultExpanded?: boolean;
  layout?: ProjectLayout;
  intro?: StageNarrative;
  sections?: ProjectSection[];
  stages?: Partial<Record<"01" | "02" | "03", Partial<ProcessStep>>>;
};

/** Factory: fabrication uses 3 columns; cad keeps MODEL + DRAWINGS. */
export function createProject({
  id,
  index,
  title,
  teaser,
  signals,
  coverHref,
  coverGlb,
  coverView,
  series,
  defaultExpanded = false,
  layout = "fabrication",
  intro,
  sections,
  stages,
}: CreateProjectConfig): Project {
  const built = createProjectStages(stages);
  return {
    id,
    index,
    title,
    teaser,
    signals,
    coverHref,
    coverGlb,
    coverView,
    series,
    defaultExpanded,
    layout,
    intro,
    sections,
    stages: sections?.length
      ? []
      : layout === "cad"
        ? built.filter((stage) => stage.number !== "03")
        : built,
  };
}

/**
 * Portfolio list. Append the next object with `createProject(...)`.
 * Collapsed rows browse the catalog; expand to open the full matrix.
 */
export const projects: Project[] = [
  createProject({
    id: "cancer-crab",
    index: "PROJECT 01",
    title: "Crab",
    teaser: "",
    series: "STL | PLA | plaster mold | slip cast",
    coverGlb: "/models/crab/crab.glb",
    // Three-quarter top-down — into the bowl, handle toward the back.
    // Desktop catalog: tighter crop, crab fills more of the card.
    coverView: { polarDeg: 36, azimuthDeg: 28, distanceScale: 1.12 },
    signals: ["Kyoto", "Thin-wall 0.8 mm", "Heat-assisted demold"],
    stages: {
      "01": {
        model: {
          glb: "/models/crab/crab.glb",
          stl: "/models/crab/crab.stl",
          stlFileName: "crab.stl",
          downloadLabel: "DOWNLOAD CRAB STL",
          label: "Cancer Crab sculpture",
          initialView: { polarDeg: 36, azimuthDeg: 28, distanceScale: 1.12 },
        },
        additionalModels: [
          {
            glb: "/models/crab/cancer-5.glb",
            stl: "/models/crab/cancer-5.stl",
            stlFileName: "cancer-5.stl",
            downloadLabel: "DOWNLOAD 3 PART MOLD STL",
            label: "Cancer 5",
          },
        ],
        specifications: [
          {
            label: "Software",
            entries: [
              { text: "Nomad Sculpt", href: "https://nomadsculpt.com/manual/" },
              { text: "Blender", href: "https://www.blender.org" },
              {
                text: "Formware (STL repair)",
                href: "https://www.formware.co/onlinestlrepair",
              },
            ],
          },
          { label: "File format", value: "glTF | STL" },
        ],
      },
      "02": {
        frames: [],
        specifications: [],
        fdmCaseStudy: cancerCrabFdmCaseStudy,
      },
      "03": {
        frames: [
          {
            label: "CRAB SCULPTURE STUDY",
            emphasis: "sole",
            imageHref: "/images/crab/crab-sculpture-study.jpg",
            caption:
              "RESULT: GLAZED FINISHED PIECE\n△10: 1285°C | 2345°F\nKYOTO, JAPAN",
          },
        ],
      },
    },
  }),
  createProject({
    id: "scorpion",
    index: "PROJECT 02",
    title: "Scorpion",
    teaser: "Two end outputs — resin + porcelain",
    series: "STL | resin print | PLA | plaster mold | slip cast",
    coverGlb: "/models/scorpion/scorpion.glb",
    coverView: { polarDeg: 48, azimuthDeg: 32 },
    signals: ["San Francisco", "Two end outputs"],
    intro: {
      summary:
        "One sculpt, two end products. The same digital model was finished twice: once as slip-cast porcelain (crab workflow), once as a resin print. Each path yields a different physical object.",
      bullets: [
        "End output 1 — resin print as a finished object",
        {
          text: "End output 2 — slip-cast porcelain via PLA mold tooling and plaster (same process as",
          href: "/projects/cancer-crab",
          linkLabel: "CRAB",
          afterLink: ")",
        },
      ],
    },
    sections: [
      {
        id: "resin",
        title: "Resin print",
        signals: ["MSLA", "Anycubic Photon Mono", "CHITUBOX"],
        defaultOpen: false,
        stages: createProjectStages({
          "01": {
            frames: [],
            model: {
              glb: "/models/scorpion/scorpion.glb",
              downloadFileName: "scorpion.glb",
              downloadLabel: "DOWNLOAD SCORPION STL",
              label: "Scorpion sculpt",
              initialView: { polarDeg: 48, azimuthDeg: 32 },
            },
            specifications: [
              {
                label: "Software",
                entries: [
                  { text: "Nomad Sculpt", href: "https://nomadsculpt.com/manual/" },
                  { text: "Blender", href: "https://www.blender.org" },
                  { text: "CHITUBOX", href: "https://www.chitubox.com" },
                ],
              },
              { label: "Printer", value: "Anycubic Photon Mono" },
              { label: "Resin", value: "Anycubic ABS-Like Resin+ (transparent)" },
              { label: "File format", value: "glTF | STL | .pwmo" },
            ],
          },
          "02": {
            frames: [],
            specifications: [],
            fdmCaseStudy: scorpionResinCaseStudy,
          },
          "03": {
            frames: [
              {
                label: "FINISHED TRANSPARENT RESIN PRINT",
                emphasis: "sole",
                imageHref: "/images/scorpion/scorpion-resin-print.jpg",
                caption:
                  "END OUTPUT 1\nRESULT: TRANSPARENT RESIN PRINT\nANYCUBIC ABS-LIKE RESIN+\nSAN FRANCISCO",
              },
            ],
          },
        }),
      },
      {
        id: "porcelain",
        title: "Porcelain",
        signals: ["PLA mold", "Plaster", "Slip cast"],
        defaultOpen: false,
        stages: createProjectStages({
          "01": {
            frames: [],
            model: {
              glb: "/models/scorpion/scorpion-mold.glb",
              downloadFileName: "scorpion-mold.glb",
              downloadLabel: "DOWNLOAD SCORPION BODY MOLD 1 STL",
              label: "Scorpion body mold 1",
              initialView: { polarDeg: 55, azimuthDeg: 35 },
            },
            additionalModels: [
              {
                glb: "/models/scorpion/scorpion-mold-2.glb",
                stl: "/models/scorpion/scorpion-mold-2.stl",
                stlFileName: "scorpion-mold-2.stl",
                downloadLabel: "DOWNLOAD SCORPION TAIL MOLD STL",
                label: "Scorpion tail mold",
                initialView: { polarDeg: 55, azimuthDeg: 35 },
              },
            ],
            specifications: [
              {
                label: "Software",
                entries: [
                  { text: "Nomad Sculpt", href: "https://nomadsculpt.com/manual/" },
                  { text: "Blender", href: "https://www.blender.org" },
                  {
                    text: "Formware (STL repair)",
                    href: "https://www.formware.co/onlinestlrepair",
                  },
                ],
              },
              { label: "File format", value: "glTF | STL" },
              { label: "Path", value: "PLA → plaster → slip cast" },
            ],
          },
          "02": {
            frames: [],
            specifications: [],
            fdmCaseStudy: scorpionPorcelainFdmCaseStudy,
          },
          "03": {
            frames: [
              {
                label: "PLASTER MOLDS",
                emphasis: "sole",
                imageHref: "/images/scorpion/scorpion-plaster-mold.jpg",
                caption: "PLASTER MOLDS\nBODY + TAIL\nSAN FRANCISCO",
              },
              {
                label: "GREENWARE",
                emphasis: "sole",
                imageHref: "/images/scorpion/scorpion-greenware.jpg",
                caption: "GREENWARE\nSLIP-CAST PORCELAIN\nSAN FRANCISCO",
              },
              {
                label: "FIRED PORCELAIN",
                emphasis: "sole",
                imageHref: "/images/scorpion/scorpion-fired.jpg",
                caption:
                  "END OUTPUT 2\nRESULT: FIRED PORCELAIN\n△6: 1222°C | 2232°F\nSAN FRANCISCO",
              },
            ],
          },
        }),
      },
    ],
  }),
  createProject({
    id: "thermos",
    index: "PROJECT 03",
    title: "insulated thermos",
    teaser: "",
    series: "FREECAD",
    coverGlb: "/models/thermos/pour-lid-spikes.glb",
    // Side elevation — exploded stack reads clearly on desktop.
    coverView: { polarDeg: 74, azimuthDeg: 28 },
    layout: "cad",
    stages: {
      "01": {
        title: "STL",
        frames: [],
        narrative: {
          summary:
            "CAD package for a four-part insulated vessel prepared for external manufacture — not a studio print or ceramic output.",
          bullets: [
            "Multi-part assembly with dedicated top cap, stopper, vacuum body, and lower storage cap",
            "Unusual screw-on container at the base for secondary storage",
            "Private collaboration — manufacturing partner details withheld",
          ],
        },
        model: {
          glb: "/models/thermos/pour-lid-spikes.glb",
          stl: "/models/thermos/thermos.stl",
          stlFileName: "thermos.stl",
          downloadLabel: "DOWNLOAD THERMOS STL",
          label: "Thermos pour lid spikes",
          initialView: { polarDeg: 74, azimuthDeg: 28 },
        },
        specifications: [
          {
            label: "Software",
            entries: [
              { text: "FreeCAD", href: "https://www.freecad.org" },
              { text: "Nomad Sculpt", href: "https://nomadsculpt.com/manual/" },
            ],
          },
          { label: "File format", value: "glTF | STL" },
        ],
      },
      "02": {
        title: "DRAWINGS",
        frames: [],
        specifications: [],
        drawingsIntro:
          "Assembly order, top → bottom · screw-on storage vessel at the base.",
        technicalDrawings: [
          {
            number: "01",
            title: "Top cap",
            note: "Pour lid / outer cap",
            imageHref: "/drawings/thermos/top-cap-tech-drawing.png",
            downloadHref: "/drawings/thermos/top-cap-tech-drawing.pdf",
            downloadFileName: "top-cap-tech-drawing.pdf",
            downloadLabel: "DOWNLOAD TOP CAP TECHNICAL DRAWING",
          },
          {
            number: "02",
            title: "Stopper cap",
            note: "Inner seal / pour control",
            imageHref: "/drawings/thermos/stopper-cap-tech-drawing.png",
            downloadHref: "/drawings/thermos/stopper-cap-tech-drawing.pdf",
            downloadFileName: "stopper-cap-tech-drawing.pdf",
            downloadLabel: "DOWNLOAD STOPPER CAP TECHNICAL DRAWING",
          },
          {
            number: "03",
            title: "Main body",
            note: "Vacuum insulation wall",
            imageHref: "/drawings/thermos/main-body-tech-drawing.png",
            downloadHref: "/drawings/thermos/main-body-tech-drawing.pdf",
            downloadFileName: "main-body-tech-drawing.pdf",
            downloadLabel: "DOWNLOAD MAIN BODY TECHNICAL DRAWING",
          },
          {
            number: "04",
            title: "Lower storage cap",
            note: "Screw-on bottom container",
            imageHref: "/drawings/thermos/lower-storage-cap-tech-drawing.png",
            downloadHref: "/drawings/thermos/lower-storage-cap-tech-drawing.pdf",
            downloadFileName: "lower-storage-cap-tech-drawing.pdf",
            downloadLabel: "DOWNLOAD LOWER STORAGE CAP TECHNICAL DRAWING",
          },
        ],
      },
    },
  }),
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}
