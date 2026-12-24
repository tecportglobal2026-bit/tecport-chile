import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import { codigoIntro, codigoSecciones } from "@/lib/content";
import { paragraphClass, sectionTitleClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Código de Conducta",
  description: "Código de Conducta del Grupo Tecport: ética en los negocios, seguridad y salud en el trabajo y cuidado del medioambiente.",
  alternates: { canonical: "/compania/codigo-de-conducta" },
};

export default function CodigoConductaPage() {
  return (
    <SiteShell>
      <PageHero title="Código de Conducta" image="/images/cl-banner-05.jpg" />
      <section className="mx-auto max-w-4xl space-y-10 px-6 py-16">
        <div className="space-y-5">
          {codigoIntro.map((paragraph) => (
            <p key={paragraph} className={paragraphClass}>
              {paragraph}
            </p>
          ))}
        </div>
        {codigoSecciones.map((section) => (
          <article key={section.title} className="space-y-4">
            <h2 className={sectionTitleClass}>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className={paragraphClass}>
                {paragraph}
              </p>
            ))}
            {section.items.length > 0 && (
              <ul className="list-disc space-y-3 pl-5 text-sm md:text-base leading-relaxed text-secondary font-sans">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>
    </SiteShell>
  );
}
