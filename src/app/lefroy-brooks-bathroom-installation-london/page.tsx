import type { Metadata } from "next";
import { LefroyBrooksInstallArticle } from "@/components/LefroyBrooksInstallArticle";

const title = "Lefroy Brooks Bathroom Installation London";
const description =
  "Lefroy Brooks installers in London: period taps, bath mixers, ceiling showers and towel rails, fitted in a full renovation with new pipework. Free visit.";
const path = "/lefroy-brooks-bathroom-installation-london";
const image = {
  src: "/images/lefroy-brooks/lefroy-brooks-bath-shower-mixer-herringbone-alcove.jpg",
  alt: "Lefroy Brooks bath shower mixer in a sage herringbone bathroom installed by Maycor in Fulham, London",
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

export default function LefroyBrooksBathroomInstallationLondonPage() {
  return <LefroyBrooksInstallArticle />;
}
