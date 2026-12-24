import type { Metadata } from "next";
import InternalComplaintForm from "@/components/InternalComplaintForm";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import { denunciasInternasTexto } from "@/lib/content";
import { paragraphClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Denuncias Internas",
  description: "Canal de denuncias interno de TECPORT CHILE para empleados, proveedores y socios de negocio.",
  alternates: { canonical: "/denuncias-internas" },
};

export default function DenunciasInternasPage() {
  return (
    <SiteShell>
      <PageHero title="Denuncias Internas" image="/images/cl-banner-04.jpg" />
      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-4xl">
          <p className={`mb-10 ${paragraphClass}`}>{denunciasInternasTexto}</p>
          <InternalComplaintForm />
        </div>
      </section>
    </SiteShell>
  );
}
