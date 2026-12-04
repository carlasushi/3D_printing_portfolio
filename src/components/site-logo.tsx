import Link from "next/link";

/** Brand mark: stacked CARLA / PALOMA wordmark. */
export function SiteLogo() {
  return (
    <Link
      href="/"
      aria-label="Carla Paloma — home"
      className="group relative inline-flex shrink-0 transition-opacity duration-200 hover:opacity-70"
    >
      <span className="flex flex-col text-[1.65rem] font-medium leading-[0.95] tracking-[0.06em] text-ink sm:text-[2.15rem] lg:text-[2.65rem]">
        <span>CARLA</span>
        <span>PALOMA</span>
      </span>
    </Link>
  );
}
