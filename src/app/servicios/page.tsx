import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import TextGrid from "@/components/TextGrid";
import { servicios } from "@/lib/content";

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
