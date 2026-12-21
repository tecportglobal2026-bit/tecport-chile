import Image from "next/image";
import Link from "next/link";
import EquipmentShowcase from "@/components/EquipmentShowcase";
import Hero from "@/components/Hero";
import HomeContact from "@/components/HomeContact";
import HomeFeatures from "@/components/HomeFeatures";
import HomeIntro from "@/components/HomeIntro";
import HomeSpecials from "@/components/HomeSpecials";
import SiteShell from "@/components/SiteShell";

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <HomeIntro />
      <HomeFeatures />
      <section className="bg-primary py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 md:grid-cols-2">
          <Link
            href="/servicios"
            className="group relative aspect-video overflow-hidden rounded-xl shadow-xl"
          >
            <Image
              src="/images/cl-servicios.jpg"
              alt="Servicios"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 transition duration-500 group-hover:bg-black/20" />
            <h2 className="absolute inset-0 flex items-center px-8 font-heading text-3xl font-bold uppercase tracking-tight text-white drop-shadow-lg md:px-12 md:text-5xl">
              Servicios
            </h2>
          </Link>

          <div className="relative aspect-video overflow-hidden rounded-xl shadow-xl">
            <Image
              src="/images/cl-representaciones.jpg"
              alt="Representaciones"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <h2 className="absolute inset-0 flex items-center px-8 font-heading text-3xl font-bold uppercase tracking-tight text-white drop-shadow-lg md:px-12 md:text-5xl">
              Representaciones
            </h2>
          </div>

          <Link
            href="/servicios-especiales"
            className="group relative aspect-video overflow-hidden rounded-xl shadow-xl"
          >
            <Image
              src="/images/cl-servicios-especiales.jpg"
              alt="Servicios especiales"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 transition duration-500 group-hover:bg-black/20" />
            <h2 className="absolute inset-0 flex items-center px-8 font-heading text-3xl font-bold uppercase tracking-tight text-white drop-shadow-lg md:px-12 md:text-5xl">
              Servicios especiales
            </h2>
          </Link>

          <Link
            href="/repuestos"
            className="group relative aspect-video overflow-hidden rounded-xl shadow-xl"
          >
            <Image
              src="/images/cl-repuestos.jpg"
              alt="Repuestos"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 transition duration-500 group-hover:bg-black/20" />
            <h2 className="absolute inset-0 flex items-center px-8 font-heading text-3xl font-bold uppercase tracking-tight text-white drop-shadow-lg md:px-12 md:text-5xl">
              Repuestos
            </h2>
          </Link>
        </div>
      </section>
      <EquipmentShowcase />
      <HomeSpecials />
      <HomeContact />
    </SiteShell>
  );
}
