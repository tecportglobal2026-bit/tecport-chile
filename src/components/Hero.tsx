import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[560px] w-full overflow-hidden">
      <Image
        src="/images/cl-hero-poster.jpg"
        alt="Personal técnico revisando un reach stacker en el puerto"
        fill
        sizes="100vw"
        priority
        className="hidden object-cover motion-reduce:block"
      />
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/cl-hero-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      >
        <source src="/videos/home.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 z-10 bg-primary/20" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-[url('/images/noise.svg')] opacity-10" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-transparent to-black/30" />
      <div className="absolute bottom-10 left-6 z-20 md:left-12">
        <h1 className="font-heading text-4xl font-extrabold uppercase tracking-tight text-accent drop-shadow-lg md:text-6xl">
          Operatividad portuaria
        </h1>
      </div>
    </section>
  );
}
