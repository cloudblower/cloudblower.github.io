import { siteConfig } from "../config";

function escapeInlineMarkdown(value: string): string {
  return value
    .replace(/\r\n|[\n\r]/g, " ")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\\/g, "\\\\")
    .replace(/([`*_[\]{}()#!|~])/g, "\\$1")
    .replace(/^[-+]/, "\\$&")
    .replace(/^(\d+)([.)])/, "$1\\$2");
}

export function GET(): Response {
  const entries = (siteConfig.education ?? []).map((entry) => {
    const lines = [
      `## ${escapeInlineMarkdown(entry.degree)}`,
      "",
      `**School:** ${escapeInlineMarkdown(entry.school)}`,
      "",
      `**Date range:** ${escapeInlineMarkdown(entry.dateRange)}`,
    ];

    if (entry.achievements.length > 0) {
      lines.push(
        "",
        ...entry.achievements.map(
          (achievement, index) =>
            `${index + 1}. ${escapeInlineMarkdown(achievement)}`,
        ),
      );
    }

    return lines.join("\n");
  });

  const content = entries.length > 0
    ? entries.join("\n\n")
    : "No education entries are listed.";

  return new Response(`# Education\n\n${content}\n`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
