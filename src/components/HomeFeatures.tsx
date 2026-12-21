"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { homeFeatures } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HomeFeatures() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-feature-item]", {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="bg-primary px-6 py-16 text-white md:px-12 md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 text-center md:grid-cols-3 md:gap-8">
        {homeFeatures.map((feature) => (
          <article
            key={feature.title}
            data-feature-item
            className="group flex flex-col items-center"
          >
            <div className="mb-6 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-110">
              <Image
                src={feature.image}
                alt={feature.title}
                width={220}
                height={220}
                className="h-24 w-auto object-contain md:h-28"
              />
            </div>
            <p className="max-w-xs font-sans text-base font-medium leading-relaxed text-white md:text-lg">
              {feature.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
