import type { Metadata } from "next";
import { VictorianPlumbingInstallArticle } from "@/components/VictorianPlumbingInstallArticle";

const title = "Victorian Plumbing Bathroom Installation London";
const description =
  "Bought a bathroom from Victorian Plumbing? They don't install it, we do: full London renovations fitting Arezzo, Toreno and other ranges. Free site visit.";
const path = "/victorian-plumbing-bathroom-installation-london";
const image = {
  src: "/images/victorian-plumbing/victorian-plumbing-bathroom-brushed-brass-london.jpg",
  alt: "Shower room fitted with Victorian Plumbing products by Maycor in London",
};

export const metadata: Metadata = {
  title: { absolute: `${title} | Maycor` },
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    images: [{ url: image.src, width: 1200, height: 1600, alt: image.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image.src],
  },
};

export default function VictorianPlumbingBathroomInstallationLondonPage() {
  return <VictorianPlumbingInstallArticle />;
}
