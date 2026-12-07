import { siteConfig } from "../config";

function inlineMarkdown(value: string): string {
  return value
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[\\`*_{}\[\]()#+\-.!|>~]/g, "\\$&");
}

export function GET(): Response {
  const body = `# ${inlineMarkdown(siteConfig.name)}

> ${inlineMarkdown(siteConfig.title)}. ${inlineMarkdown(siteConfig.description)}

## Agent-readable representations

- [Home](/)
- [Full agent guide](/llms-full.txt)
- [About](/about.md)
- [Skills](/skills.md)
- [Contact](/contact.md)
- [Projects (Markdown)](/projects.md)
- [Experience (Markdown)](/experience.md)
- [Education (Markdown)](/education.md)
- [Profile (JSON)](/profile.json)
- [Projects (JSON)](/projects.json)
- [Experience (JSON)](/experience.json)
- [Education (JSON)](/education.json)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
