import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import TextGrid from "@/components/TextGrid";
import { servicios } from "@/lib/content";

export const metadata: Metadata = {
  title: "Servicios",
  description: "Soporte técnico en sistemas de control PLC Siemens y Kontron para grúas STS, accionamientos Siemens y Danfoss, motores Cummins e hidráulica.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <SiteShell>
      <PageHero title="Servicios" image="/images/cl-servicios.jpg" />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <TextGrid items={servicios} />
      </section>
    </SiteShell>
  );
}
