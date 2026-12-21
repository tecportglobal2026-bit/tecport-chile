import { acercaDe } from "@/lib/content";
import { paragraphClass, sectionTitleClass } from "@/lib/ui";

export default function HomeIntro() {
  return (
    <section className="bg-primary px-6 py-16 text-white md:px-12 md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
        <h2 className={`${sectionTitleClass} max-w-md leading-tight`}>
          Mantenimiento con personal in house
        </h2>
        <div className="space-y-4">
          <p className={paragraphClass}>{acercaDe[0]}</p>
          <p className={paragraphClass}>{acercaDe[1]}</p>
        </div>
      </div>
    </section>
  );
}
