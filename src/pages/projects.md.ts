import { siteConfig } from "../config";

function escapeInline(value: string): string {
  return value
    .trim()
    .replace(/\r\n?|\n/g, " ")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/[\\`*_[\]{}()#+\-.!|~]/g, "\\$&");
}

export function GET(): Response {
  const configuredProjects = siteConfig.projects ?? [];

  if (configuredProjects.length === 0) {
    return new Response("# Projects\n\nNo projects are listed.\n", {
      headers: { "Content-Type": "text/markdown; charset=utf-8" },
    });
  }

  const projects = configuredProjects.map((project) => {
    const blocks: string[] = [];
    const name = escapeInline(project.name ?? "");
    const description = escapeInline(project.description ?? "");
    const link = escapeInline(project.link ?? "");

    if (name) {
      blocks.push(`## ${name}`);
    }

    if (description) {
      blocks.push(description);
    }

    if (link) {
      blocks.push(`Link: ${link}`);
    }

    const skills = (project.skills ?? [])
      .map((skill) => escapeInline(skill))
      .filter(Boolean);
    if (skills.length > 0) {
      blocks.push(["Skills:", ...skills.map((skill) => `- ${skill}`)].join("\n"));
    }

    return blocks.join("\n\n");
  });

  return new Response(`# Projects\n\n${projects.join("\n\n")}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
