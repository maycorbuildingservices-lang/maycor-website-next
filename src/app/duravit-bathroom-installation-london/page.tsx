import type { Metadata } from "next";
import { DuravitInstallArticle } from "@/components/DuravitInstallArticle";

const title = "Duravit Bathroom Installation London";
const description =
  "Duravit installers in London: basins, vanity units, wall-hung WCs and baths fitted in a full renovation by one team, with Porcelanosa tiling. Free visit.";
const path = "/duravit-bathroom-installation-london";
const image = {
  src: "/images/duravit/duravit-bath-walk-in-shower-london.jpg",
  alt: "Duravit bath on a tiled step beside a walk-in shower, installed by Maycor in London",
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

export default function DuravitBathroomInstallationLondonPage() {
  return <DuravitInstallArticle />;
}
