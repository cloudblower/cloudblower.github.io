import { siteConfig } from "../config";

const contactLabels: Array<[keyof typeof siteConfig.social, string]> = [
  ["email", "Email"],
  ["linkedin", "LinkedIn"],
  ["twitter", "Twitter"],
  ["github", "GitHub"],
];

export function GET(): Response {
  const sections: string[] = [
    [siteConfig.name, siteConfig.title, siteConfig.description].join("\n"),
  ];

  if (siteConfig.aboutMe) {
    sections.push(["About", siteConfig.aboutMe].join("\n"));
  }

  const contact = contactLabels.flatMap(([key, label]) => {
    const value = siteConfig.social[key];
    return value ? [`${label}: ${value}`] : [];
  });

  if (contact.length > 0) {
    sections.push(["Contact", ...contact].join("\n"));
  }

  if (siteConfig.skills.length > 0) {
    sections.push(
      ["Skills", ...siteConfig.skills.map((skill) => `- ${skill}`)].join(
        "\n",
      ),
    );
  }

  if (siteConfig.projects.length > 0) {
    sections.push(
      [
        "Projects",
        ...siteConfig.projects.flatMap((project) => {
          const details = [project.name, project.description];

          if (project.link) {
            details.push(`Link: ${project.link}`);
          }

          if (project.skills.length > 0) {
            details.push(`Skills: ${project.skills.join(", ")}`);
          }

          return [details.join("\n")];
        }),
      ].join("\n\n"),
    );
  }

  if (siteConfig.experience.length > 0) {
    sections.push(
      [
        "Experience",
        ...siteConfig.experience.map((job) =>
          [
            job.company,
            job.title,
            job.dateRange,
            ...job.bullets.map((bullet) => `- ${bullet}`),
          ].join("\n"),
        ),
      ].join("\n\n"),
    );
  }

  if (siteConfig.education.length > 0) {
    sections.push(
      [
        "Education",
        ...siteConfig.education.map((entry) =>
          [
            entry.school,
            entry.degree,
            entry.dateRange,
            ...entry.achievements.map((achievement) => `- ${achievement}`),
          ].join("\n"),
        ),
      ].join("\n\n"),
    );
  }

  return new Response(`${sections.join("\n\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
