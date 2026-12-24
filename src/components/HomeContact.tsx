import Link from "next/link";
import { contactos } from "@/lib/content";
import { sectionTitleClass } from "@/lib/ui";

export default function HomeContact() {
  return (
    <section className="bg-white px-6 pb-20 pt-16 md:px-12 md:pb-28 md:pt-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className={sectionTitleClass}>Contacto</h2>
          <Link
            href="/contacto"
            className="text-sm font-bold uppercase tracking-widest text-accent hover:text-primary"
          >
            Escribir un mensaje
          </Link>
        </div>
        <div className="mb-8 w-[180px] bg-primary px-4 py-1.5">
          <h3 className="font-sans text-sm font-black uppercase tracking-wide text-white">
            Contactos
          </h3>
        </div>
        <div className="grid grid-cols-1 items-start gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-4">
          {contactos.map((contacto) => (
            <article key={contacto.email} className="p-1">
              <h4 className="mb-1.5 font-sans text-base font-bold uppercase leading-tight text-accent">
                {contacto.role}
              </h4>
              <p className="font-sans text-base font-bold leading-snug text-primary">{contacto.name}</p>
              <a
                href={`mailto:${contacto.email}`}
                className="mt-1 block font-sans text-base leading-snug text-primary hover:text-accent"
              >
                {contacto.email}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
