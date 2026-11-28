import type { Metadata } from "next";
import { PorcelanosaInstallArticle } from "@/components/PorcelanosaInstallArticle";

const title = "Porcelanosa Bathroom Installation London";
const description =
  "Porcelanosa bathroom installers in London: tiles, Noken, KRION and Gamadecor fitted by one team. Buy at the showroom or through our trade account. Free site visit.";
const path = "/porcelanosa-bathroom-installation-london";
const image = {
  src: "/images/porcelanosa/porcelanosa-shower-room-clapham.jpg",
  alt: "Clapham shower room finished in Porcelanosa large-format tiles, by Maycor",
};

export const metadata: Metadata = {
  title,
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

export default function PorcelanosaBathroomInstallationLondonPage() {
  return <PorcelanosaInstallArticle />;
}
