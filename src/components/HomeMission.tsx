import Link from "next/link";
import { misionVision } from "@/lib/content";
import { paragraphClass, sectionTitleClass } from "@/lib/ui";

export default function HomeMission() {
  return (
    <section className="bg-primary px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-7xl">
        <p className={paragraphClass}>{misionVision[0]}</p>
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h2 className={`${sectionTitleClass} mb-4`}>Misión</h2>
            <p className={paragraphClass}>{misionVision[1]}</p>
          </div>
          <div>
            <h2 className={`${sectionTitleClass} mb-4`}>Visión</h2>
            <p className={paragraphClass}>{misionVision[2]}</p>
          </div>
        </div>
        <Link
          href="/compania/mision-y-vision"
          className="mt-10 inline-flex text-sm font-bold uppercase tracking-widest text-accent hover:text-white"
        >
          Ver misión y visión
        </Link>
      </div>
    </section>
  );
}
