import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[560px] w-full overflow-hidden">
      {/* Cuando exista el video de Chile, reemplazar esta imagen por:
          <video autoPlay loop muted playsInline poster="/images/cl-banner-01.jpg" className="absolute inset-0 h-full w-full object-cover">
            <source src="/videos/home_chile.mp4" type="video/mp4" />
          </video>
      */}
      <Image
        src="/images/cl-banner-01.jpg"
        alt="Terminal portuario en operación"
        fill
        sizes="100vw"
        priority
        className="object-cover"
      />
      <div className="absolute bottom-10 left-6 z-20 md:left-12">
        <h1 className="font-heading text-4xl font-extrabold uppercase tracking-tight text-accent drop-shadow-lg md:text-6xl">
          Operatividad portuaria
        </h1>
      </div>
    </section>
  );
}
