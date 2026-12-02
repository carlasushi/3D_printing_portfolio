export { asciiBrailleFloral, brailleChars } from "@/content/ascii-braille-floral";

/** Allowed glyphs: binary, CARLA PALOMA letters, and symbol accents. */
export const ALLOWED_ASCII = new Set([
  "0",
  "1",
  "C",
  "A",
  "R",
  "L",
  "P",
  "O",
  "M",
  "*",
  "&",
  "%",
  "#",
  "$",
  "@",
  " ",
  "\n",
]);

export const asciiChars = "01CARLPOM*&%#$@";

/**
 * Wide field spanning full layout width.
 * Built from 0, 1, CARLA PALOMA letters, and * & % # $ @.
 */
export const asciiCarlaPaloma = [
  "0 1 C A R L A * 1 0 P A L O M A # 0 1 C A R L A $ 1 0 P A L O M A % 0 1 C A R L A @ 1 0 P A L O M A & 0 1 C A R L A * 1 0 P A L O M A # 0 1 C A R L A $",
  "1 * 0 1 C A R 0 L A 1 P & 0 1 O M A C # 1 0 R L A P $ 0 1 O M A C % 1 0 R L A P @ 0 1 O M A C & 1 0 R L A P * 0 1 O M A C # 1 0 R L A P $ 0 1 O M A",
  "C A R L * 0 1 0 A P A L O # 1 0 1 M A C A R $ 0 1 0 L A P O M % 1 0 1 A C A R L @ 0 1 0 P O M A C & 1 0 1 A R L A P * 0 1 0 O M A C A # 1 0 1 R L A",
  "0 1 * C 0 A 1 R 0 L 1 A * P 0 A 1 L 0 O 1 M # C 0 A 1 R 0 L 1 A $ P 0 A 1 L 0 O 1 M % C 0 A 1 R 0 L 1 A @ P 0 A 1 L 0 O 1 M & C 0 A 1 R 0 L 1 A *",
  "P A L O M * 1 0 C A R L A # 0 1 P A L O M $ 1 0 C A R L A % 0 1 P A L O M @ 1 0 C A R L A & 0 1 P A L O M * 1 0 C A R L A # 0 1 P A L O M $ 1 0 C",
  "1 0 # 1 0 * 0 1 $ 1 0 % 0 1 @ 1 0 & 0 1 * 1 0 # 0 1 $ 1 0 % 0 1 @ 1 0 & 0 1 * 1 0 # 0 1 $ 1 0 % 0 1 @ 1 0 & 0 1 * 1 0 # 0 1 $ 1 0 % 0 1 @ 1 0 &",
  "C * A # R $ L % A @ P & O * M # A $ C % A @ R & L * A # P $ O % M @ A & C * A # R $ L % A @ P & O * M # A $ C % A @ R & L * A # P $ O % M @ A &",
  "0 1 0 1 0 1 * 0 1 0 1 0 1 # 0 1 0 1 0 1 $ 0 1 0 1 0 1 % 0 1 0 1 0 1 @ 0 1 0 1 0 1 & 0 1 0 1 0 1 * 0 1 0 1 0 1 # 0 1 0 1 0 1 $ 0 1 0 1 0 1 % 0 1",
  "A R L A P O M A C A R L * A P O M A C A R L # A P O M A C A R L $ A P O M A C A R L % A P O M A C A R L @ A P O M A C A R L & A P O M A C A R L",
  "1 0 * 1 C 0 1 A 0 # 1 R 0 1 L 0 $ 1 A 0 1 P 0 % 1 A 0 1 L 0 @ 1 O 0 1 M 0 & 1 A 0 1 C 0 * 1 A 0 1 R 0 # 1 L 0 1 A 0 $ 1 P 0 1 O 0 % 1 M 0 1 A",
].join("\n");

export function sanitizeAscii(source: string): string {
  return source
    .split("")
    .map((char) => (ALLOWED_ASCII.has(char) ? char : "0"))
    .join("");
}

export function flickerText(
  source: string,
  charset: string,
  intensity: number,
  seed: number,
) {
  let cursor = seed;
  const next = () => {
    cursor = (cursor * 16807 + 7) % 2147483647;
    return cursor / 2147483647;
  };

  return source
    .split("")
    .map((char) => {
      if (char === " " || char === "\n" || char === "⠀") return char;
      if (next() > intensity) return char;
      return charset[Math.floor(next() * charset.length)] ?? char;
    })
    .join("");
}
