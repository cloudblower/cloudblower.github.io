import { siteConfig } from "../config";

function escapeInline(value: string): string {
  return value
    .replace(/\r\n|[\n\r]/g, " ")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\\/g, "\\\\")
    .replace(/([`*_[\]{}~|#])/g, "\\$1")
    .replace(/^([ \t]*)([-+])/, "$1\\$2")
    .replace(/^([ \t]*)(\d{1,9})([.)])(?=[ \t]|$)/, "$1$2\\$3")
    .replace(/^[ \t]+/, (whitespace) =>
      whitespace.replace(/ /g, "&#32;").replace(/\t/g, "&#9;"),
    );
}

export function GET(): Response {
  const entries = siteConfig.experience ?? [];
  const sections = entries.map((entry) => {
    const bullets = entry.bullets
      .map((bullet) => `- ${escapeInline(bullet)}`)
      .join("\n");
    const lines = [
      `## ${escapeInline(entry.title)}`,
      "",
      `**Company:** ${escapeInline(entry.company)}`,
      "",
      `**Date range:** ${escapeInline(entry.dateRange)}`,
    ];

    if (bullets) {
      lines.push("", bullets);
    }

    return lines.join("\n");
  });

  const body = [
    "# Experience",
    "",
    sections.length > 0
      ? sections.join("\n\n")
      : "No experience entries are listed.",
  ].join("\n");

  return new Response(`${body}\n`, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
