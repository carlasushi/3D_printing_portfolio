import Link from "next/link";

/** Brand mark: stacked CARLA / PALOMA wordmark. */
export function SiteLogo() {
  return (
    <Link
      href="/"
      aria-label="Carla Paloma — home"
      className="group relative inline-flex shrink-0 transition-opacity duration-200 hover:opacity-70"
    >
      <span className="flex flex-col text-[0.8125rem] font-medium leading-tight tracking-[0.08em] text-ink sm:text-sm lg:text-[0.9375rem]">
        <span>CARLA</span>
        <span>PALOMA</span>
      </span>
    </Link>
  );
}
