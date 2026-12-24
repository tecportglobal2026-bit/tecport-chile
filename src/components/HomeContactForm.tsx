import ContactForm from "@/components/ContactForm";
import { chileContactEmail } from "@/lib/content";
import { paragraphClass, sectionTitleClass } from "@/lib/ui";

// Formulario de contacto en la home: reutiliza ContactForm (envía a /api/contacto, igual que la página Contacto).
// Estilo según la guía de marca: fondo blanco, tarjeta radio 18px con borde gris claro y sombra suave.
export default function HomeContactForm() {
  return (
    <section id="formulario-contacto" className="bg-white px-6 pt-[96px]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-[40px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-[56px]">
        <div className="lg:pt-[8px]">
          <h2 className={sectionTitleClass}>Contacta a nuestro equipo</h2>
          <p className={`${paragraphClass} mt-[16px] max-w-[400px]`}>
            Cuéntanos qué necesita tu terminal y un especialista de Tecport Chile se pondrá en contacto contigo.
          </p>
          <a
            href={`mailto:${chileContactEmail}`}
            className="notranslate mt-[24px] inline-block font-sans text-base font-bold text-primary transition-colors hover:text-accent"
          >
            {chileContactEmail}
          </a>
        </div>

        <div className="rounded-[18px] border border-gray-100 bg-white p-[24px] shadow-sm md:p-[40px]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
