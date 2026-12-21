import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import SiteShell from "@/components/SiteShell";
import { contactos } from "@/lib/content";

export default function ContactoPage() {
  return (
    <SiteShell>
      <PageHero title="Contacto" image="/images/cl-banner-02.jpg" />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-2">
        <div className="space-y-6">
          {contactos.map((person) => (
            <article key={person.email} className="border-b border-white/10 pb-5">
              <p className="font-heading text-[9px] font-extrabold uppercase tracking-widest text-accent">
                {person.role}
              </p>
              <h2 className="mt-1 font-heading text-xl font-extrabold uppercase tracking-tight text-white">
                {person.name}
              </h2>
              <a href={`mailto:${person.email}`} className="text-sm text-light hover:text-white">
                {person.email}
              </a>
            </article>
          ))}
        </div>
        <ContactForm />
      </section>
    </SiteShell>
  );
}
