import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import TextGrid from "@/components/TextGrid";
import { cvsFerrari } from "@/lib/content";
import { paragraphClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "CVS Ferrari",
  description: "Mantenimiento de equipos portacontenedores de todas las marcas: preventivos, correctivos, mejoras e integración de sistemas.",
  alternates: { canonical: "/representaciones/cvs-ferrari" },
};

export default function CvsFerrariPage() {
  return (
    <SiteShell>
      <PageHero title="CVS Ferrari" image="/images/cl-representaciones.jpg" />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 inline-flex rounded-xl bg-primary px-5 py-4">
          <Image
            src="/images/cvsblanco.png"
            alt="CVS Ferrari"
            width={180}
            height={120}
            className="h-14 w-auto object-contain"
            style={{ width: "auto" }}
          />
        </div>
        <p className={`mb-10 ${paragraphClass}`}>{cvsFerrari.intro}</p>
        <TextGrid items={cvsFerrari.items} />
      </section>
    </SiteShell>
  );
}
