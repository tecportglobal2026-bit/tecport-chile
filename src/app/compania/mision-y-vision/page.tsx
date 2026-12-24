import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import { misionVision } from "@/lib/content";
import { paragraphClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Misión y Visión",
  description: "Misión y visión de TECPORT CHILE: liderar el mercado de servicios para terminales portuarios a lo largo de Chile.",
  alternates: { canonical: "/compania/mision-y-vision" },
};

export default function MisionVisionPage() {
  return (
    <SiteShell>
      <PageHero title="Misión y Visión" image="/images/cl-banner-04.jpg" />
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-16">
        {misionVision.map((paragraph) => (
          <p key={paragraph} className={paragraphClass}>
            {paragraph}
          </p>
        ))}
      </section>
    </SiteShell>
  );
}
