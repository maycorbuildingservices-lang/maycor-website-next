import type { Metadata } from "next";
import { GroheInstallArticle } from "@/components/GroheInstallArticle";

const title = "Grohe Bathroom Installation London";
const description =
  "Grohe installers in London: concealed thermostatic showers, rain heads, basin mixers and wall-hung WCs, fitted in a full renovation. Free site visit.";
const path = "/grohe-bathroom-installation-london";
const image = {
  src: "/images/grohe/grohe-shower-and-wall-hung-wc-london.jpg",
  alt: "Grohe rain shower and wall-hung WC in a marble-effect bathroom installed by Maycor in London",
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

export default function GroheBathroomInstallationLondonPage() {
  return <GroheInstallArticle />;
}
