import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import { repuestos } from "@/lib/content";
import { paragraphClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Repuestos",
  description: "TECPORT CHILE importa y almacena repuestos multimarca para diversos tipos de equipos portuarios.",
  alternates: { canonical: "/repuestos" },
};

export default function RepuestosPage() {
  return (
    <SiteShell>
      <PageHero title="Repuestos" image="/images/cl-repuestos.jpg" />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <p className={paragraphClass}>{repuestos}</p>
      </section>
    </SiteShell>
  );
}
