import { createFileRoute } from "@tanstack/react-router";
import {
  Header,
  Hero,
  Vision,
  Studio,
  Services,
  Methodology,
  Impact,
  Philosophy,
  Contact,
  Footer,
} from "@/components/architecture/sections";
import { Portfolio, Gallery } from "@/components/architecture/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EA Arquitectura | Buenos Aires" },
      {
        name: "description",
        content:
          "Estudio de arquitectura en Merlo, Buenos Aires. Proyecto arquitectónico, dirección de obra e interiorismo para diseñar espacios con identidad y propósito.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "EA Arquitectura | Arquitectura con identidad" },
      { property: "og:image", content: "https://ea-arquitectura.vercel.app/favicon.png" },
      { property: "og:image:alt", content: "Logo de EA Arquitectura" },
      {
        property: "og:description",
        content:
          "Diseñamos espacios con identidad, equilibrio y propósito. Proyecto arquitectónico, dirección de obra e interiorismo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://ea-arquitectura.vercel.app/favicon.png" },
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Vision />
        <Portfolio />
        <Studio />
        <Services />
        <Methodology />
        <Impact />
        <Gallery />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
