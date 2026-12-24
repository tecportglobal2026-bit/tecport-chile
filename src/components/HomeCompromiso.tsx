import Image from "next/image";
import Link from "next/link";
import { HardHat } from "lucide-react";

// Seguridad y medio ambiente: contenido real del Código de Conducta (cero accidentes, ISO 14001, código desde 2012).
// Medidas en px porque en este sitio html tiene font-size 12px y las clases rem se achican.
// Cada texto lleva traducción fija (data-en / data-pt) para el selector de idioma.
const IMAGE = "/images/cl-seguridad.jpg";

const points = [
  {
    es: "Nuestra meta es alcanzar cero accidentes en los sitios donde operamos.",
    en: "Our goal is to achieve zero accidents at every site where we operate.",
    pt: "Nossa meta é alcançar zero acidentes nos locais onde operamos.",
  },
  {
    es: "Nuestro Sistema de Gestión Ambiental se basa en las normas ISO 14001.",
    en: "Our Environmental Management System is based on ISO 14001 standards.",
    pt: "Nosso Sistema de Gestão Ambiental é baseado nas normas ISO 14001.",
  },
  {
    es: "Trabajamos bajo el Código de Conducta del Grupo Tecport, establecido en 2012.",
    en: "We work under the Tecport Group Code of Conduct, established in 2012.",
    pt: "Trabalhamos sob o Código de Conduta do Grupo Tecport, estabelecido em 2012.",
  },
];

export default function HomeCompromiso() {
  return (
    <section className="bg-[#E8EAEB] py-[96px]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-[40px] px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-[48px]">
        <div className="flex flex-col items-start gap-[32px]">
          <div className="flex items-center gap-[16px]">
            <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[8px] bg-primary text-white md:h-[52px] md:w-[52px]">
              <HardHat aria-hidden size={28} strokeWidth={2} />
            </span>
            <h2 className="font-heading text-[22px] font-bold uppercase leading-tight text-accent md:text-[26px]">
              <span data-en="Safety and" data-pt="Segurança e">
                Seguridad y
              </span>
              <br />
              <span data-en="environment" data-pt="meio ambiente">
                medio ambiente
              </span>
            </h2>
          </div>

          <ul className="max-w-[512px] space-y-[12px] font-sans text-[13px] font-bold leading-[1.5] text-primary md:text-[14px]">
            {points.map((point) => (
              <li key={point.es} className="flex gap-[8px]">
                <span aria-hidden>-</span>
                <span data-en={point.en} data-pt={point.pt}>
                  {point.es}
                </span>
              </li>
            ))}
          </ul>

          <Link
            href="/compania/codigo-de-conducta"
            className="mt-[8px] inline-block rounded-[2px] bg-accent px-[24px] py-[10px] font-sans text-[11px] font-bold uppercase tracking-widest text-white shadow-md transition-colors hover:bg-accent-hover md:text-[12px]"
            data-en="Read our Code of Conduct"
            data-pt="Leia nosso Código de Conduta"
          >
            Ver Código de Conducta
          </Link>
        </div>

        <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[18px] shadow-xl">
          <Image
            src={IMAGE}
            alt="Técnico con casco y chaleco de seguridad revisando un equipo portuario con una tablet"
            fill
            sizes="(max-width: 768px) 100vw, 500px"
            className="object-cover object-[60%_center]"
          />
        </div>
      </div>
    </section>
  );
}
