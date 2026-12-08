import { siteConfig } from "../config";

export function GET(): Response {
  const social = {
    ...(siteConfig.social?.email ? { email: siteConfig.social?.email } : {}),
    ...(siteConfig.social?.linkedin
      ? { linkedin: siteConfig.social?.linkedin }
      : {}),
    ...(siteConfig.social?.twitter ? { twitter: siteConfig.social?.twitter } : {}),
    ...(siteConfig.social?.github ? { github: siteConfig.social?.github } : {}),
  };

  const profile = {
    name: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    aboutMe: siteConfig.aboutMe,
    skills: siteConfig.skills,
    social,
  };

  return new Response(`${JSON.stringify(profile, null, 2)}\n`, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
