import { siteConfig } from "../config";

function escapeInlineText(value: string): string {
  return value
    .replace(/\r\n?|\n/g, " ")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/[\\`*_[\]{}()#+\-.!|~]/g, "\\$&");
}

export function GET(): Response {
  const content = siteConfig.skills.length
    ? siteConfig.skills.map((skill) => `- ${escapeInlineText(skill)}`).join("\n")
    : "No skills are listed.";

  return new Response(`# Skills\n\n${content}\n`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
