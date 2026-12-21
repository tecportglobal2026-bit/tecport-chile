import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import { misionVision } from "@/lib/content";
import { paragraphClass } from "@/lib/ui";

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
