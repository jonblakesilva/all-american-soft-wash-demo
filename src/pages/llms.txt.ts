import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { business } from "@/config/business";
import { projectsData } from "@/data/projects";

// Generated from src/config/business.ts, services, locations, and projects in llmstxt.org Markdown format.
export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site?.toString().replace(/\/$/, "") ?? "";
  const services = (await getCollection("services", (s) => !s.data.draft)).sort(
    (a, b) => a.data.order - b.data.order
  );
  const locations = (await getCollection("locations", (l) => !l.data.draft)).sort(
    (a, b) => a.data.order - b.data.order
  );

  const lines = [
    `# ${business.name}`,
    "",
    `> ${business.tagline}`,
    "",
    `${business.name} is a ${business.niche.toLowerCase()} company founded by ${business.founder} in ${business.yearFounded} and based in ${business.city}, ${business.state}. We serve residential and commercial properties across ${business.serviceRadius} using a ${business.guaranteeText.toLowerCase()}.`,
    "",
    "## Services",
    ...services.map(
      (s) => `- [${s.data.title}](${siteUrl}/${s.data.category === 'commercial' ? 'commercial-pressure-washing' : 'residential-pressure-washing'}/${s.data.urlSlug}): ${s.data.shortDesc}`
    ),
    "",
    "## Completed Local Projects",
    ...projectsData.map(
      (p) => `- [${p.title} (${p.city})](${siteUrl}/our-work/${p.slug}): ${p.summary}`
    ),
    "",
    "## Service Areas",
    ...locations.map(
      (l) => `- [${l.data.city}, ${l.data.state}](${siteUrl}/near-me/${l.data.urlSlug}-pressure-washing): Local soft washing and exterior cleaning in ${l.data.city}, ${l.data.state}`
    ),
    "",
    "## Interactive Tools",
    `- [Soft Wash Cost Estimator](${siteUrl}/tools/cost-estimator): Instant ballpark price range by service and square footage`,
    `- [Preventative Soft Wash Savings Calculator](${siteUrl}/tools/savings-calculator): Compare scheduled maintenance vs. premature replacement`,
    `- [Project Timeline Estimator](${siteUrl}/tools/timeline-estimator): Estimate crew size and duration`,
    "",
    "## Contact & Proof",
    `- [Request a Free Written Estimate](${siteUrl}/contact-us): Online estimate form, or call/text photos to ${business.phone}`,
    `- [Project Gallery](${siteUrl}/our-work): Before-and-after photos and job-site videos`,
    `- [Reviews & Track Record](${siteUrl}/reviews): BBB A+ rated, documented 1,500-vehicle fleet wash & industrial facility capacity`,
    ...(business.googleMapsUrl
      ? [`- [Google Business Profile](${business.googleMapsUrl}): Directions and live customer reviews`]
      : []),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
