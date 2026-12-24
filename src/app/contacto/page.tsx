import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import { contactos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacta al equipo de TECPORT CHILE: área comercial, operaciones, servicios de grúas y repuestos.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <SiteShell>
      <PageHero title="Contacto" image="/images/cl-banner-02.jpg" />
      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 w-[180px] bg-primary px-4 py-1.5">
            <h2 className="font-sans text-sm font-black uppercase tracking-wide text-white">
              Contactos
            </h2>
          </div>
          <div className="grid grid-cols-1 items-start gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-4">
            {contactos.map((person) => (
              <article key={person.email} className="p-1">
                <h3 className="mb-1.5 font-sans text-base font-bold uppercase leading-tight text-accent">
                  {person.role}
                </h3>
                <p className="font-sans text-base font-bold leading-snug text-primary">{person.name}</p>
                <a
                  href={`mailto:${person.email}`}
                  className="mt-1 block font-sans text-base leading-snug text-primary hover:text-accent"
                >
                  {person.email}
                </a>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-16 max-w-4xl">
            <ContactForm />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
