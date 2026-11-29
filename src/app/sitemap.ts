import type { MetadataRoute } from "next";
import { headers } from "next/headers";

const bathroomUrls = [
  { path: "london", priority: 1 },
  { path: "bathroom-renovation-notting-hill", priority: 0.9 },
  { path: "bathroom-renovation-kensington", priority: 0.9 },
  { path: "bathroom-renovation-chelsea", priority: 0.9 },
  { path: "bathroom-renovation-hampstead", priority: 0.9 },
  { path: "bathroom-renovation-west-hampstead", priority: 0.9 },
  { path: "bathroom-renovation-putney", priority: 0.9 },
  { path: "bathroom-renovation-hammersmith", priority: 0.9 },
  { path: "bathroom-renovation-shepherds-bush", priority: 0.9 },
  { path: "bathroom-renovation-earls-court", priority: 0.9 },
  { path: "bathroom-renovation-fulham", priority: 0.9 },
  { path: "bathroom-renovation-battersea", priority: 0.9 },
  { path: "bathroom-renovation-chiswick", priority: 0.9 },
  { path: "bathroom-renovation-south-kensington", priority: 0.9 },
  { path: "bathroom-renovation-belgravia", priority: 0.9 },
  { path: "bathroom-renovation-maida-vale", priority: 0.9 },
  { path: "bathroom-renovation-st-johns-wood", priority: 0.9 },
  { path: "bathroom-renovation-angel", priority: 0.9 },
  { path: "bathroom-renovation-st-albans", priority: 0.9 },
  { path: "bathroom-renovation-cost-guide-london", priority: 0.9 },
  { path: "porcelanosa-bathroom-installation-london", priority: 0.9 },
  { path: "villeroy-boch-bathroom-installation-london", priority: 0.9 },
  { path: "duravit-bathroom-installation-london", priority: 0.9 },
  { path: "victorian-plumbing-bathroom-installation-london", priority: 0.9 },
  { path: "lefroy-brooks-bathroom-installation-london", priority: 0.9 },
  { path: "grohe-bathroom-installation-london", priority: 0.9 },
];

// dental.maycor.co.uk now 301s everything to maycor.co.uk, so nothing to list.
const dentalUrls: { path: string; priority: number }[] = [];

// lofts.maycor.co.uk now 301s to maycor.co.uk, so nothing to list.
const loftUrls: { path: string; priority: number }[] = [];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = (await headers()).get("host") || "";
  const isDental = host.includes("dental.maycor.co.uk");
  const isLofts = host.includes("lofts.maycor.co.uk");

  const base = isDental
    ? "https://dental.maycor.co.uk"
    : isLofts
    ? "https://lofts.maycor.co.uk"
    : "https://bathroom-renovations.maycor.co.uk";
  const entries = isDental ? dentalUrls : isLofts ? loftUrls : bathroomUrls;

  return entries.map(({ path, priority }) => ({
    url: path ? `${base}/${path}` : `${base}/`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority,
  }));
}
