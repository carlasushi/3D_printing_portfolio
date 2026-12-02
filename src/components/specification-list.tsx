import type { ReactNode } from "react";
import type { Specification, SpecificationEntry } from "@/content/projects";

type SpecificationListProps = {
  specifications: Specification[];
  bordered?: boolean;
};

const valueClassName =
  "text-[9px] font-semibold uppercase tracking-[0.08em] text-ink sm:text-[10px]";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 px-0 py-2.5">
      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
        {label}
      </dt>
      <dd className="min-w-0 text-right">{children}</dd>
    </div>
  );
}

function EntryList({ entries }: { entries: SpecificationEntry[] }) {
  return (
    <span className={valueClassName}>
      {entries.map((entry, index) => (
        <span key={`${entry.text}-${index}`}>
          {index > 0 ? <span className="text-ink/35"> | </span> : null}
          {entry.href ? (
            <a
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-ref underline decoration-line underline-offset-[4px]"
            >
              {entry.text}
            </a>
          ) : (
            entry.text
          )}
        </span>
      ))}
    </span>
  );
}

export function SpecificationList({
  specifications,
  bordered = true,
}: SpecificationListProps) {
  return (
    <dl className={`divide-y divide-line ${bordered ? "px-3 sm:px-4" : ""}`}>
      {specifications.map((item) => {
        const value = item.value?.trim();
        const hasEntries = Boolean(item.entries?.length);

        return (
          <Field key={item.label} label={item.label}>
            {hasEntries ? (
              <EntryList entries={item.entries!} />
            ) : (
              <span className={`${valueClassName} ${value ? "" : "text-ink/45"}`}>
                {value || "—"}
              </span>
            )}
          </Field>
        );
      })}
    </dl>
  );
}
