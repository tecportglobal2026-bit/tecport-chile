import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import TextGrid from "@/components/TextGrid";
import { serviciosEspeciales, serviciosEspecialesIntro } from "@/lib/content";
import { paragraphClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Servicios especiales",
  description: "Termografía para mantenimiento predictivo, sistemas de monitoreo, anticolisión y cámaras para grúas STS y RTG, y proyectos de automatización.",
  alternates: { canonical: "/servicios-especiales" },
};

export default function ServiciosEspecialesPage() {
  return (
    <SiteShell>
      <PageHero title="Servicios especiales" image="/images/cl-servicios-especiales.jpg" />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="mb-3 font-heading text-[9px] font-extrabold uppercase tracking-widest text-accent">
          Servicios especiales &gt; Para equipos y sistemas
        </p>
        <p className={`mb-10 ${paragraphClass}`}>{serviciosEspecialesIntro}</p>
        <TextGrid items={serviciosEspeciales} />
      </section>
    </SiteShell>
  );
}
