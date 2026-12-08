import { siteConfig } from "../config";

export function GET() {
  const experience = (siteConfig.experience ?? []).map(
    ({ company, title, dateRange, bullets }) => ({
      company,
      title,
      dateRange,
      bullets,
    }),
  );

  return new Response(`${JSON.stringify({ experience }, null, 2)}\n`, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
