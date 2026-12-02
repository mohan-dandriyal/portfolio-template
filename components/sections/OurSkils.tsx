"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { SkillsData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { subtitle, title1, title2, skills, carouselLabel } = SkillsData;

  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true
  );
  const showSlider = !reducedMotion && skills.length > 1;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
            defaults: {
              ease: "power3.out",
            },
          });

          // Heading animation
          timeline.from(".skills-heading", {
            immediateRender: false,
            opacity: 0.8,
            y: 25,
            duration: 0.8,
            stagger: 0.12,
          });
        }
      );

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [skills],
      revertOnUpdate: true,
    }
  );

  if (!skills.length) return null;

  const cards = skills.map((skill) => (
    <div
      key={skill.id}
      className="group relative isolate  flex h-full min-w-0 flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border border-white/80 bg-white/40 px-4 py-6 text-center shadow-[0_4px_20px_rgba(0,0,0,0.025)] transition-[background-color,box-shadow,border-color] duration-500 hover:border-primary/15 hover:bg-white hover:shadow-lg lg:py-8"
    >

      {/* Hover Background */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 left-1/2 -z-10 size-24 -translate-x-1/2 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Technology Logo */}
      <div className="grid size-16 place-items-center rounded-lg bg-mist ring-1 ring-primary/10">
        <div className="relative h-9 w-12 transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transform-none">
          <Image
            src={skill.image}
            alt=""
            fill
            sizes="48px"
            className="object-contain"
          />
        </div>
      </div>

      {/* Technology Name */}
      <h3 className="break-words text-xs font-medium text-dark/75 transition-colors duration-300 group-hover:text-primary lg:text-sm">
        {skill.name}
      </h3>

      {/* Bottom Hover Line */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-primary transition-all duration-500 group-hover:w-1/2"
      />

    </div>
  ));

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-title"
      className="relative isolate overflow-hidden bg-mist py-18"
    >
      {/* Soft Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-32 -z-10 size-80 rounded-full bg-white/50 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 -z-10 size-80 rounded-full bg-primary/5 blur-[100px]"
      />

      <Container>

        {/* Section Heading */}
        <SectionHeader
          id="skills-title"
          subtitle={subtitle}
          title={<>{title1}{" "}<span className="text-primary">{title2}</span></>}
          className="mb-[var(--section-gap)]"
          itemClassName="skills-heading"
          titleClassName="font-heading text-[clamp(1.8rem,3vw,2.8rem)] font-semibold leading-tight tracking-tight text-dark"
        />

        {showSlider ? (
          <Swiper
            modules={[Autoplay, A11y]}
            a11y={{ containerMessage: carouselLabel }}
            className="[--swiper-wrapper-transition-timing-function:linear]"
            loop
            speed={4000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
            slidesPerView={Math.min(2, skills.length - 1)}
            spaceBetween={16}
            breakpoints={{
              640: { slidesPerView: Math.min(4, skills.length - 1) },
              1024: { slidesPerView: Math.min(6, skills.length - 1) },
            }}
          >
            {skills.map((skill, index) => (
              <SwiperSlide key={skill.id} className="h-auto!">
                {cards[index]}
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <ul role="list" className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {skills.map((skill, index) => (
              <li key={skill.id}>{cards[index]}</li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
