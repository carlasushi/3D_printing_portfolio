"use client";

import { useEffect, useRef, useState } from "react";
import {
  asciiBrailleFloral,
  asciiCarlaPaloma,
  asciiChars,
  brailleChars,
  flickerText,
  sanitizeAscii,
} from "@/content/ascii-brand";

type AsciiBrandProps = {
  title: string;
};

const VIDEO_PLAYBACK_RATE = 0.4;
const FADE_MS = 1400;
const LOOP_GAP_MS = 1100;

type SoftLoopVideoProps = {
  src: string;
  className: string;
  targetOpacity: number;
  reducedMotion: boolean;
  startDelayMs?: number;
};

function SoftLoopVideo({
  src,
  className,
  targetOpacity,
  reducedMotion,
  startDelayMs = 0,
}: SoftLoopVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [opacity, setOpacity] = useState(0);
  const cyclingRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    cyclingRef.current = false;

    const clearTimers = () => {
      for (const id of timersRef.current) window.clearTimeout(id);
      timersRef.current = [];
    };

    const later = (ms: number, fn: () => void) => {
      const id = window.setTimeout(() => {
        timersRef.current = timersRef.current.filter((timer) => timer !== id);
        fn();
      }, ms);
      timersRef.current.push(id);
    };

    const applyRate = () => {
      video.playbackRate = VIDEO_PLAYBACK_RATE;
      video.defaultPlaybackRate = VIDEO_PLAYBACK_RATE;
    };

    const beginPlayback = async () => {
      if (cancelled || reducedMotion) return;
      applyRate();
      video.currentTime = 0;
      setOpacity(targetOpacity);
      try {
        await video.play();
      } catch {
        // Autoplay can be blocked; ignore.
      }
    };

    const softRestart = () => {
      if (cancelled || reducedMotion) return;
      cyclingRef.current = true;
      setOpacity(0);

      later(FADE_MS, () => {
        if (cancelled) return;
        video.pause();
        video.currentTime = 0;

        later(LOOP_GAP_MS, () => {
          if (cancelled) return;
          setOpacity(targetOpacity);
          applyRate();
          void video.play().catch(() => {});

          later(FADE_MS, () => {
            cyclingRef.current = false;
          });
        });
      });
    };

    const onTimeUpdate = () => {
      if (cancelled || reducedMotion || cyclingRef.current || !video.duration) {
        return;
      }

      const fadeLeadSeconds = (FADE_MS / 1000) * VIDEO_PLAYBACK_RATE;
      const remaining = video.duration - video.currentTime;
      if (remaining <= fadeLeadSeconds + 0.02) {
        softRestart();
      }
    };

    const onLoaded = () => {
      applyRate();
      if (reducedMotion) {
        video.pause();
        video.currentTime = 0;
        setOpacity(targetOpacity);
        return;
      }

      later(startDelayMs, () => {
        void beginPlayback();
      });
    };

    video.loop = false;
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("loadedmetadata", onLoaded);

    if (video.readyState >= 1) {
      onLoaded();
    }

    return () => {
      cancelled = true;
      clearTimers();
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("loadedmetadata", onLoaded);
      video.pause();
    };
  }, [reducedMotion, startDelayMs, targetOpacity]);

  return (
    <video
      ref={videoRef}
      className={`pointer-events-none ${className}`}
      src={src}
      muted
      playsInline
      preload="metadata"
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      tabIndex={-1}
      aria-hidden="true"
      style={{
        opacity,
        transition: `opacity ${FADE_MS}ms ease-in-out`,
      }}
    />
  );
}

function toBinaryGlyph(seed: number) {
  return seed % 2 === 0 ? "0" : "1";
}

export function AsciiBrand({ title }: AsciiBrandProps) {
  const [field, setField] = useState(() => sanitizeAscii(asciiCarlaPaloma));
  const [floral, setFloral] = useState(asciiBrailleFloral);
  const [offset, setOffset] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [displayTitle, setDisplayTitle] = useState(title);
  const titleTimersRef = useRef<number[]>([]);
  const titleCycleRef = useRef(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const onChange = () => setReducedMotion(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setDisplayTitle(title);
  }, [title]);

  useEffect(() => {
    if (reducedMotion) {
      setField(sanitizeAscii(asciiCarlaPaloma));
      setFloral(asciiBrailleFloral);
      return;
    }

    let frame = 0;
    let raf = 0;
    let last = 0;

    const tick = (time: number) => {
      if (time - last > 130) {
        frame += 1;
        last = time;
        setOffset((frame % 32) / 32);
        setField(
          sanitizeAscii(flickerText(asciiCarlaPaloma, asciiChars, 0.05, frame * 97)),
        );
        setFloral(flickerText(asciiBrailleFloral, brailleChars, 0.035, frame * 53));
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [reducedMotion]);

  useEffect(() => {
    return () => {
      for (const id of titleTimersRef.current) window.clearTimeout(id);
      titleTimersRef.current = [];
    };
  }, []);

  const clearTitleTimers = () => {
    for (const id of titleTimersRef.current) window.clearTimeout(id);
    titleTimersRef.current = [];
  };

  const laterTitle = (ms: number, fn: () => void) => {
    const id = window.setTimeout(() => {
      titleTimersRef.current = titleTimersRef.current.filter((timer) => timer !== id);
      fn();
    }, ms);
    titleTimersRef.current.push(id);
  };

  const scrambleTitle = () => {
    if (reducedMotion) return;

    clearTitleTimers();
    const cycle = ++titleCycleRef.current;
    const source = Array.from(title);
    const letterIndexes = source
      .map((char, index) => (char === " " ? -1 : index))
      .filter((index) => index >= 0);
    const live = [...source];

    // Quickly dissolve into 0/1.
    letterIndexes.forEach((index, step) => {
      laterTitle(36 * step, () => {
        if (cycle !== titleCycleRef.current) return;
        live[index] = toBinaryGlyph(index + step + cycle);
        setDisplayTitle(live.join(""));
      });
    });

    const scrambleDoneAt = 36 * letterIndexes.length + 220;

    // Flicker binary briefly, then slowly restore the name.
    laterTitle(scrambleDoneAt, () => {
      if (cycle !== titleCycleRef.current) return;

      let flickerStep = 0;
      const flicker = () => {
        if (cycle !== titleCycleRef.current) return;
        const next = source.map((char, index) =>
          char === " " ? " " : toBinaryGlyph(index + flickerStep + cycle * 3),
        );
        setDisplayTitle(next.join(""));
        flickerStep += 1;
        if (flickerStep < 5) {
          laterTitle(65, flicker);
          return;
        }

        const restoring = source.map((char, index) =>
          char === " " ? " " : toBinaryGlyph(index + cycle),
        );

        letterIndexes.forEach((index, step) => {
          laterTitle(120 * step, () => {
            if (cycle !== titleCycleRef.current) return;
            restoring[index] = source[index] ?? " ";
            // Keep unread letters gently flickering while letters return.
            for (let i = step + 1; i < letterIndexes.length; i += 1) {
              const pending = letterIndexes[i];
              if (pending === undefined) continue;
              restoring[pending] = toBinaryGlyph(pending + step + cycle);
            }
            setDisplayTitle(restoring.join(""));
          });
        });

        laterTitle(120 * letterIndexes.length + 30, () => {
          if (cycle !== titleCycleRef.current) return;
          setDisplayTitle(title);
        });
      };

      flicker();
    });
  };

  const resetTitle = () => {
    clearTitleTimers();
    titleCycleRef.current += 1;
    setDisplayTitle(title);
  };

  const waveY = Math.sin(offset * Math.PI * 2) * 2;
  const waveYAlt = Math.sin(offset * Math.PI * 2 + 1.2) * 3;

  return (
    <div className="relative mt-8 w-[100vw] max-w-[100vw] overflow-hidden ml-[calc(50%-50vw)]">
      <h1 className="sr-only">{title}</h1>

      <div className="relative min-h-[10rem] w-full sm:min-h-[11rem] md:min-h-[12rem]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
        >
          <SoftLoopVideo
            src="/brand/sigil-a.mp4"
            targetOpacity={0.7}
            reducedMotion={reducedMotion}
            className="absolute inset-0 h-full w-full object-contain mix-blend-multiply md:inset-auto md:right-[6%] md:top-1/2 md:h-[92%] md:w-auto md:max-w-[34%] md:-translate-y-1/2 md:object-contain"
          />
          <SoftLoopVideo
            src="/brand/sigil-b.mp4"
            targetOpacity={0.55}
            reducedMotion={reducedMotion}
            startDelayMs={1800}
            className="absolute inset-0 h-full w-full object-cover mix-blend-multiply"
          />
        </div>

        <pre
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] overflow-hidden whitespace-pre px-5 font-mono text-[8px] leading-[1.15] tracking-[-0.02em] text-ink/45 sm:px-8 sm:text-[10px] md:text-[11px] lg:px-10 lg:text-[12px]"
          style={{
            transform: reducedMotion ? undefined : `translateY(${waveYAlt}px)`,
            opacity: reducedMotion ? 0.4 : 0.35 + Math.sin(offset * Math.PI * 2) * 0.08,
          }}
        >
          {floral}
        </pre>

        <pre
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] overflow-hidden whitespace-pre px-5 font-mono text-[7px] leading-[1.35] tracking-[0.02em] text-ink/35 sm:px-8 sm:text-[9px] md:text-[11px] lg:px-10 lg:text-[12px] xl:text-[13px]"
          style={{
            transform: reducedMotion ? undefined : `translateY(${waveY}px)`,
            opacity: reducedMotion ? 0.45 : 0.38 + Math.cos(offset * Math.PI * 2) * 0.1,
          }}
        >
          {field}
        </pre>

        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] mx-auto flex w-full max-w-[1600px] items-center px-5 font-mono text-[clamp(1.35rem,3.6vw,2.35rem)] font-light uppercase leading-none tracking-[0.42em] text-ink sm:px-8 lg:px-10"
        >
          <span
            className="pointer-events-auto inline-block cursor-default outline-none"
            tabIndex={0}
            onMouseEnter={scrambleTitle}
            onMouseLeave={resetTitle}
            onFocus={scrambleTitle}
            onBlur={resetTitle}
          >
            {displayTitle}
          </span>
        </p>
      </div>
    </div>
  );
}
