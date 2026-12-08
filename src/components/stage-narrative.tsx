import Link from "next/link";
import type { NarrativeBullet, StageNarrative } from "@/content/projects";

type StageNarrativeBlockProps = {
  narrative: StageNarrative;
};

function bulletKey(item: NarrativeBullet): string {
  return typeof item === "string" ? item : `${item.text}-${item.linkLabel ?? ""}`;
}

function BulletContent({ item }: { item: NarrativeBullet }) {
  if (typeof item === "string") return item;

  if (item.href && item.linkLabel) {
    return (
      <>
        {item.text}{" "}
        <Link
          href={item.href}
          className="underline decoration-line underline-offset-[3px] transition-opacity duration-200 hover:opacity-60"
        >
          {item.linkLabel}
        </Link>
        {item.afterLink ?? ""}
      </>
    );
  }

  return item.text;
}

export function StageNarrativeBlock({ narrative }: StageNarrativeBlockProps) {
  return (
    <div className="space-y-4">
      <p className="text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink/65 sm:text-[11px]">
        {narrative.summary}
      </p>

      {narrative.bullets && narrative.bullets.length > 0 ? (
        <ul className="space-y-2">
          {narrative.bullets.map((item) => (
            <li
              key={bulletKey(item)}
              className="text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink sm:text-[11px]"
            >
              <span className="mr-2 text-ink/35">—</span>
              <BulletContent item={item} />
            </li>
          ))}
        </ul>
      ) : null}

      {narrative.note ? (
        <p className="border-t border-line pt-4 text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink/45 sm:text-[11px]">
          {narrative.note}
        </p>
      ) : null}
    </div>
  );
}
