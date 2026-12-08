import { siteConfig } from "../config";

export function GET(): Response {
  const education = (siteConfig.education ?? []).map(
    ({ school, degree, dateRange, achievements }) => ({
      school,
      degree,
      dateRange,
      achievements,
    }),
  );

  return new Response(`${JSON.stringify({ education }, null, 2)}\n`, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
