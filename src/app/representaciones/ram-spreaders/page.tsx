import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import TextGrid from "@/components/TextGrid";
import { ramSpreaders } from "@/lib/content";
import { paragraphClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Ram Spreaders",
  description: "Mantenimiento de spreaders de todas las marcas: preventivos, correctivos, mejoras e integración de sistemas.",
  alternates: { canonical: "/representaciones/ram-spreaders" },
};

export default function RamSpreadersPage() {
  return (
    <SiteShell>
      <PageHero title="Ram Spreaders" image="/images/cl-banner-03.jpg" />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 inline-flex rounded-xl bg-primary px-5 py-4">
          <Image
            src="/images/RAMblanco.png"
            alt="Ram Spreaders"
            width={220}
            height={80}
            className="h-12 w-auto object-contain"
            style={{ width: "auto" }}
          />
        </div>
        <p className={`mb-10 ${paragraphClass}`}>{ramSpreaders.intro}</p>
        <TextGrid items={ramSpreaders.items} />
      </section>
    </SiteShell>
  );
}
