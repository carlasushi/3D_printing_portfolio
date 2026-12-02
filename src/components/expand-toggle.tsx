type ExpandToggleProps = {
  open: boolean;
};

export function ExpandToggle({ open }: ExpandToggleProps) {
  return (
    <span
      aria-hidden="true"
      className="shrink-0 text-[14px] font-semibold leading-none text-ink/55"
    >
      {open ? "−" : "+"}
    </span>
  );
}
