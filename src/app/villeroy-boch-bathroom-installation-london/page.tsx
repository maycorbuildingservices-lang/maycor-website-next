import type { Metadata } from "next";
import { VilleroyBochInstallArticle } from "@/components/VilleroyBochInstallArticle";

const title = "Villeroy & Boch Bathroom Installation London";
const description =
  "Villeroy & Boch fitters in London: basins, vanity units, wall-hung WCs, shower trays and tiles installed in a full renovation by one team. Free site visit.";
const path = "/villeroy-boch-bathroom-installation-london";
const image = {
  src: "/images/villeroy-boch/villeroy-boch-shower-room-london.jpg",
  alt: "Villeroy & Boch shower room with a black vanity and walk-in shower, installed by Maycor in London",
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

export default function VilleroyBochBathroomInstallationLondonPage() {
  return <VilleroyBochInstallArticle />;
}
