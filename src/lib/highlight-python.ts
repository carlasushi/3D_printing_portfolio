/** Minimal Python syntax highlighting for portfolio code blocks. */
export function highlightPython(source: string): string {
  const escape = (value: string) =>
    value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");

  const keywords = new Set([
    "import",
    "from",
    "as",
    "def",
    "class",
    "return",
    "if",
    "elif",
    "else",
    "for",
    "while",
    "with",
    "True",
    "False",
    "None",
    "and",
    "or",
    "not",
    "in",
    "is",
  ]);

  return source
    .split("\n")
    .map((line) => {
      const commentIndex = line.indexOf("#");
      const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
      const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : "";

      const highlightedCode = codePart.replace(
        /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|f"(?:\\.|[^"\\])*"|f'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][\w]*\b)/g,
        (token) => {
          if (
            (token.startsWith('"') && token.endsWith('"')) ||
            (token.startsWith("'") && token.endsWith("'")) ||
            (token.startsWith('f"') && token.endsWith('"')) ||
            (token.startsWith("f'") && token.endsWith("'"))
          ) {
            return `<span class="text-ink/70">${escape(token)}</span>`;
          }
          if (/^\d+(?:\.\d+)?$/.test(token)) {
            return `<span class="text-ink/55">${escape(token)}</span>`;
          }
          if (keywords.has(token)) {
            return `<span class="font-bold text-ink">${escape(token)}</span>`;
          }
          return escape(token);
        },
      );

      const highlightedComment = commentPart
        ? `<span class="text-ink/40">${escape(commentPart)}</span>`
        : "";

      return `${highlightedCode}${highlightedComment}`;
    })
    .join("\n");
}
