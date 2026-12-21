"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { homeEspecialesCards } from "@/lib/content";
import { sectionTitleClass } from "@/lib/ui";

const STEP_COUNT = homeEspecialesCards.length;
const LAST_STEP = STEP_COUNT - 1;
const DESKTOP_QUERY = "(min-width: 64rem)";
const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

function cardState(index: number, step: number) {
  if (index > step) return "waiting";
  if (index === step) return "active";
  return "passed";
}

export default function HomeSpecials() {
  const scrollRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrolly, setScrolly] = useState(false);
  const [step, setStep] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [shift, setShift] = useState(0);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const motionQuery = window.matchMedia(MOTION_QUERY);

    const updateMode = () => {
      setScrolly(desktop.matches && motionQuery.matches);
    };

    updateMode();
    desktop.addEventListener("change", updateMode);
    motionQuery.addEventListener("change", updateMode);
    return () => {
      desktop.removeEventListener("change", updateMode);
      motionQuery.removeEventListener("change", updateMode);
    };
  }, []);

  useEffect(() => {
    if (!scrolly) {
      setStep(0);
      setShift(0);
      return;
    }

    let frame = 0;
    const updateStep = () => {
      frame ||= window.requestAnimationFrame(() => {
        frame = 0;
        const section = scrollRef.current;
        const track = trackRef.current;
        if (!section || !track) return;

        const travel = section.offsetHeight - window.innerHeight;
        const top = section.getBoundingClientRect().top;
        const progress = travel > 0 ? Math.min(Math.max(-top / travel, 0), 1) : 1;
        const nextStep = Math.min(LAST_STEP, Math.floor(progress * STEP_COUNT));
        const maxShift = Math.max(0, track.scrollWidth - window.innerWidth + 48);
        const nextShift = STEP_COUNT <= 1 ? 0 : (maxShift * nextStep) / LAST_STEP;

        setStep(nextStep);
        setShift(nextShift);
      });
    };

    updateStep();
    window.addEventListener("scroll", updateStep, { passive: true });
    window.addEventListener("resize", updateStep);
    return () => {
      window.removeEventListener("scroll", updateStep);
      window.removeEventListener("resize", updateStep);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [scrolly]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(track);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={scrollRef}
      className="home-specials-cards bg-primary"
      data-mode={scrolly ? "scrolly" : "static"}
      data-step={step}
    >
      <div className="home-specials-cards__sticky">
        <div className="mx-auto mb-8 max-w-7xl px-6 md:px-12">
          <h2 className={sectionTitleClass}>Servicios especiales</h2>
        </div>
        <div
          className={`home-specials-cards__viewport${revealed ? " is-revealed" : ""}`}
        >
          <div
            ref={trackRef}
            className="home-specials-cards__track"
            style={scrolly ? { transform: `translate3d(${-shift}px, 0, 0)` } : undefined}
          >
            {homeEspecialesCards.map((item, index) => (
              <motion.article
                key={item}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`home-specials-cards__card home-specials-cards__card--${cardState(index, scrolly ? step : LAST_STEP)}`}
              >
                <p>{item}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
