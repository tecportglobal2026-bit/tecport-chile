import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import HomeCompromiso from "@/components/HomeCompromiso";
import HomeContact from "@/components/HomeContact";
import HomeContactForm from "@/components/HomeContactForm";
import HomeFeatures from "@/components/HomeFeatures";
import HomeIntro from "@/components/HomeIntro";
import SiteShell from "@/components/SiteShell";

// Tarjetas con el mismo diseño que tecportglobal.com (título centrado a la izquierda y "Ver más" abajo a la derecha).
const homeCards: Array<{ title: string; href: string; image: string; position?: string }> = [
  { title: "Servicios", href: "/servicios", image: "/images/cl-card-servicios-tecnico.jpg" },
  { title: "Representaciones", href: "/representaciones/cvs-ferrari", image: "/images/cl-card-representaciones.jpg" },
  { title: "Servicios especiales", href: "/servicios-especiales", image: "/images/cl-card-servicios-especiales.jpg" },
  { title: "Repuestos", href: "/repuestos", image: "/images/cl-card-repuestos-almacen.jpg", position: "center 72%" },
];

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <HomeIntro />
      <HomeFeatures />
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 md:grid-cols-2">
          {homeCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative aspect-video overflow-hidden rounded-xl shadow-xl"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                style={card.position ? { objectPosition: card.position } : undefined}
              />
              <div className="absolute inset-0 bg-black/40 transition duration-500 group-hover:bg-black/20" />

              <div className="pointer-events-none absolute inset-0 flex items-center px-[32px] md:px-[40px]">
                <h2 className="max-w-[360px] origin-left font-heading text-[28px] font-bold uppercase leading-tight tracking-tight text-white drop-shadow-lg transition-transform duration-500 group-hover:scale-105 md:text-[36px]">
                  {card.title}
                </h2>
              </div>

              <div className="absolute bottom-[20px] right-[28px] flex items-center gap-[8px] text-[12px] font-bold text-white/90 drop-shadow-md transition-transform duration-300 group-hover:translate-x-1">
                <span className="tracking-wide" data-en="See more" data-pt="Ver mais">
                  Ver más
                </span>
                <ArrowRight aria-hidden size={14} strokeWidth={3} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <HomeCompromiso />
      <HomeContactForm />
      <HomeContact />
    </SiteShell>
  );
}
