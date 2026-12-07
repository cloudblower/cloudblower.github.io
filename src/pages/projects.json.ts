import { siteConfig } from "../config";

export function GET(): Response {
  const projects = siteConfig.projects.map(
    ({ name, description, link, skills }) => ({
      name,
      description,
      link,
      skills,
    }),
  );

  return new Response(`${JSON.stringify({ projects }, null, 2)}\n`, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
