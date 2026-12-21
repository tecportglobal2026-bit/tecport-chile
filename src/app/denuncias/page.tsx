import ComplaintForm from "@/components/ComplaintForm";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import { denunciasTexto } from "@/lib/content";
import { paragraphClass } from "@/lib/ui";

export default function DenunciasPage() {
  return (
    <SiteShell>
      <PageHero title="Denuncias" image="/images/cl-banner-05.jpg" />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-2">
        <p className={paragraphClass}>{denunciasTexto}</p>
        <ComplaintForm />
      </section>
    </SiteShell>
  );
}
