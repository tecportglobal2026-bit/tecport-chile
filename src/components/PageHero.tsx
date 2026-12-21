import Image from "next/image";

export default function PageHero({
  title,
  image,
}: {
  title: string;
  image: string;
}) {
  return (
    <section className="relative h-[55vh] min-h-[320px] w-full overflow-hidden">
      <Image src={image} alt={title} fill sizes="100vw" priority className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
      <div className="absolute bottom-12 left-0 right-0 z-10 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white uppercase tracking-tight leading-tight font-heading drop-shadow-2xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
