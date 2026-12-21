import InternalComplaintForm from "@/components/InternalComplaintForm";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import { denunciasInternasTexto } from "@/lib/content";
import { paragraphClass } from "@/lib/ui";

export default function DenunciasInternasPage() {
  return (
    <SiteShell>
      <PageHero title="Denuncias Internas" image="/images/cl-banner-04.jpg" />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-2">
        <p className={paragraphClass}>{denunciasInternasTexto}</p>
        <InternalComplaintForm />
      </section>
    </SiteShell>
  );
}
