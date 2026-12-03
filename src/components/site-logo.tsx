import Link from "next/link";

/** Brand mark: CARLA PALOMA inside an irregular circle (Perimeter-style). */
export function SiteLogo() {
  return (
    <Link
      href="/"
      aria-label="Carla Paloma — home"
      className="group relative inline-flex shrink-0 transition-opacity duration-200 hover:opacity-70"
    >
      <svg
        viewBox="0 0 120 120"
        className="h-[4.75rem] w-[4.75rem] sm:h-[5.75rem] sm:w-[5.75rem] lg:h-[6.5rem] lg:w-[6.5rem]"
        role="img"
        aria-hidden="true"
      >
        <path
          d="M58.2 6.4
             C78.5 4.1 98.8 14.6 108.4 32.8
             C117.2 49.4 116.1 72.6 104.8 88.2
             C92.6 105.1 70.9 115.8 49.6 112.9
             C28.8 110.1 11.4 95.2 6.8 74.6
             C2.4 54.8 11.9 32.1 28.6 19.4
             C38.1 12.2 48.1 7.5 58.2 6.4 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
          className="text-ink"
        />
        <text
          x="60"
          y="51"
          textAnchor="middle"
          fill="currentColor"
          fontSize="13.5"
          fontWeight="500"
          letterSpacing="0.08em"
          className="text-ink"
          style={{ fontFamily: "inherit" }}
        >
          CARLA
        </text>
        <text
          x="60"
          y="70"
          textAnchor="middle"
          fill="currentColor"
          fontSize="13.5"
          fontWeight="500"
          letterSpacing="0.08em"
          className="text-ink"
          style={{ fontFamily: "inherit" }}
        >
          PALOMA
        </text>
      </svg>
    </Link>
  );
}
