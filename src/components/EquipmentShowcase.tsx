"use client";

import Image from "next/image";
import { useState } from "react";
import { homeEquipment } from "@/lib/content";

export default function EquipmentShowcase() {
  const [activeId, setActiveId] = useState(homeEquipment[0].id);
  const active = homeEquipment.find((item) => item.id === activeId) ?? homeEquipment[0];

  return (
    <section className="bg-primary py-16 text-white md:py-20">
      <div className="mx-auto max-w-[1920px]">
        <div className="mb-10 flex flex-wrap items-center justify-center gap-6 px-6 md:gap-12">
          {homeEquipment.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveId(category.id)}
              className={`text-sm font-bold uppercase tracking-wider transition-colors md:text-lg ${
                active.id === category.id ? "text-accent" : "text-white hover:text-accent"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4">
          {active.images.map((src, index) => (
            <div
              key={`${active.id}-${src}-${index}`}
              className="group relative aspect-video overflow-hidden lg:aspect-[4/3]"
            >
              <Image
                src={src}
                alt={`${active.title} ${index + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
