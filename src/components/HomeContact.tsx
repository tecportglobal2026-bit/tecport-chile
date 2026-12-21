import Link from "next/link";
import { contactos } from "@/lib/content";
import { sectionTitleClass } from "@/lib/ui";

export default function HomeContact() {
  return (
    <section className="bg-primary px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className={`${sectionTitleClass} mb-10`}>Contacto</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {contactos.map((contacto) => (
            <article
              key={contacto.email}
              className="rounded-[18px] border border-white/10 bg-white/5 p-6"
            >
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-accent">
                {contacto.role}
              </p>
              <p className="mb-3 font-heading text-lg font-bold text-white">{contacto.name}</p>
              <a href={`mailto:${contacto.email}`} className="text-sm text-white/70 hover:text-white">
                {contacto.email}
              </a>
            </article>
          ))}
        </div>
        <Link
          href="/contacto"
          className="mt-10 inline-flex text-sm font-bold uppercase tracking-widest text-accent hover:text-white"
        >
          Ir a contacto
        </Link>
      </div>
    </section>
  );
}
