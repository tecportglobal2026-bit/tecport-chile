import type { Metadata } from "next";
import ComplaintForm from "@/components/ComplaintForm";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import { denunciasTexto } from "@/lib/content";
import { paragraphClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Denuncias",
  description: "Canal de denuncias de ética de TECPORT CHILE para colaboradores, clientes, proveedores y comunidad. Permite denuncias anónimas.",
  alternates: { canonical: "/denuncias" },
};

export default function DenunciasPage() {
  return (
    <SiteShell>
      <PageHero title="Denuncias" image="/images/cl-banner-05.jpg" />
      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-4xl">
          <p className={`mb-10 ${paragraphClass}`}>{denunciasTexto}</p>
          <ComplaintForm />
        </div>
      </section>
    </SiteShell>
  );
}
