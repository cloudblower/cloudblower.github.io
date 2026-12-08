import { siteConfig } from "../config";

function escapeInline(value: string): string {
  return value
    .replace(/\r\n?|[\n\u2028\u2029]/g, " ")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/([\\`*_[\]{}#+\-.!|~])/g, "\\$1");
}

function escapeBiography(value: string): string {
  return value
    .split(/\r\n?|\n/)
    .map((line) => escapeInline(line).trim())
    .join("\n")
    .trim();
}

export function GET(): Response {
  const body = [
    "# About",
    "",
    `- **Name:** ${escapeInline(siteConfig.name)}`,
    `- **Professional title:** ${escapeInline(siteConfig.title)}`,
    `- **Description:** ${escapeInline(siteConfig.description)}`,
    "",
    "## Biography",
    "",
    escapeBiography(siteConfig.aboutMe),
  ].join("\n");

  return new Response(`${body.trimEnd()}\n`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
