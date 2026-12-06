export function serviceUrl(category: string | undefined, slug: string): string {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, "");
  return category === "commercial"
    ? `/commercial-pressure-washing/${cleanSlug}`
    : `/residential-pressure-washing/${cleanSlug}`;
}

export function locationUrl(urlSlug: string): string {
  const clean = urlSlug.replace(/^\/+|\/+$/g, "");
  return clean.endsWith("-pressure-washing")
    ? `/near-me/${clean}`
    : `/near-me/${clean}-pressure-washing`;
}

export function projectUrl(slug: string): string {
  return `/our-work/${slug.replace(/^\/+/, "")}`;
}

export function blogUrl(slug: string): string {
  return `/pressure-washing-blog/${slug.replace(/^\/+|\/+$/g, "")}`;
}
