import { siteConfig } from "../config";

function escapeInlineText(value: string): string {
  return value
    .replace(/\r\n?|\n/g, " ")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/([\\`*_[\]{}()#+\-.!|])/g, "\\$1");
}

export function GET(): Response {
  const contacts = [
    ["Email", siteConfig.social.email],
    ["LinkedIn", siteConfig.social.linkedin],
    ["Twitter", siteConfig.social.twitter],
    ["GitHub", siteConfig.social.github],
  ].filter(
    (entry): entry is [string, string] =>
      typeof entry[1] === "string" && entry[1].trim().length > 0,
  );

  const body = contacts.length
    ? `${contacts
        .map(([label, value]) => `${label}: ${escapeInlineText(value)}`)
        .join("\n")}\n`
    : "No contact information is configured.\n";

  return new Response(body, {
    status: 200,
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
