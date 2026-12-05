import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { business } from "@/config/business";
import { projectsData } from "@/data/projects";

// Generated from src/config/business.ts, services, locations, and projects so it never goes stale.
export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site?.toString().replace(/\/$/, "") ?? "";
  const services = (await getCollection("services", (s) => !s.data.draft)).sort(
    (a, b) => a.data.order - b.data.order
  );
  const locations = (await getCollection("locations", (l) => !l.data.draft)).sort(
    (a, b) => a.data.order - b.data.order
  );

  const lines = [
    `# ${business.name}: ${business.niche}`,
    "",
    `> ${business.tagline}`,
    "",
    "## About",
    `${business.name} is a ${business.niche.toLowerCase()} company founded by ${business.founder} in ${business.yearFounded} and based in ${business.city}, ${business.state}. We serve residential and commercial properties across ${business.serviceRadius} using a ${business.guaranteeText.toLowerCase()}.`,
    "",
    "## Services",
    ...services.map(
      (s) => `- ${s.data.title}: ${s.data.shortDesc} (${siteUrl}/services/${s.data.urlSlug})`
    ),
    "",
    "## Completed Local Projects",
    ...projectsData.map(
      (p) => `- ${p.title} (${p.city}): ${p.summary} (${siteUrl}/projects/${p.slug})`
    ),
    "",
    "## Service Area",
    `Based in ${business.city}, ${business.state}, serving ${business.serviceRadius}:`,
    ...locations.map(
      (l) => `- ${l.data.city}, ${l.data.state} (${siteUrl}/service-areas/${l.data.urlSlug})`
    ),
    "",
    "## Free Interactive Tools",
    `- Soft Wash Cost Estimator: Instant ballpark price range by service and square footage (${siteUrl}/tools/cost-estimator)`,
    `- Preventative Soft Wash Savings Calculator: Compare scheduled maintenance vs. premature replacement (${siteUrl}/tools/savings-calculator)`,
    `- Project Timeline Estimator: Estimate crew size and duration (${siteUrl}/tools/timeline-estimator)`,
    "",
    "## Contact",
    `- Phone & Text Photos: ${business.phone}`,
    `- Email: ${business.email}`,
    `- Free Written Estimate: ${siteUrl}/contact`,
    ...(business.googleMapsUrl ? [`- Google Business Profile: ${business.googleMapsUrl}`] : []),
    ...(business.hours.length ? ["", "## Hours", ...business.hours.map((h) => `- ${h}`)] : []),
    "",
    "## Verifiable Proof & Standards",
    "- BBB A+ Rated local business (founded in Perrysburg, OH in 2021)",
    "- Documented commercial capacity: 1,500-vehicle fleet wash & interior detail in a single Toledo project",
    "- Industrial facility experience including controlled-water washing in no-drain steel plants",
    `- ${business.guaranteeText}`,
    ...business.ctaProof.map((c) => `- ${c}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
