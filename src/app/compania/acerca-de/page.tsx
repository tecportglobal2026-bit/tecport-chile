import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import { acercaDe } from "@/lib/content";
import { paragraphClass } from "@/lib/ui";

export default function AcercaDePage() {
  return (
    <SiteShell>
      <PageHero title="Acerca de Tecport Chile" image="/images/cl-banner-01.jpg" />
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-16">
        {acercaDe.map((paragraph) => (
          <p key={paragraph} className={paragraphClass}>
            {paragraph}
          </p>
        ))}
      </section>
    </SiteShell>
  );
}
