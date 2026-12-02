
"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";

import { useRef } from "react";
import Image from "next/image";

import {
  GraduationCap,
  BookOpen,
  Award,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { EducationData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const icons: Record<string, LucideIcon> = {
  GraduationCap,
  BookOpen,
  Award,
};

export default function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const {
    subtitle,
    title1,
    title2,
    description,
    image,
    imageAlt,
    educations,
  } = EducationData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Heading reveal
          gsap.from(".education-heading", {
            immediateRender: false,
            opacity: 0.8,
            y: 30,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          });

          // Image reveal
          gsap.from(".education-image", {
            immediateRender: false,
            clipPath: "inset(0 0 4% 0 round 12px)",
            duration: 1.3,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: ".education-image",
              start: "top 90%",
              once: true,
            },
          });

          // Timeline progress animation
          gsap.fromTo(
            ".education-line",
            {
              scaleY: 0,
            },
            {
              scaleY: 1,
              transformOrigin: "top center",
              ease: "none",
              scrollTrigger: {
                trigger: ".education-timeline",
                start: "top 80%",
                end: "bottom 75%",
                scrub: 1,
              },
            }
          );

          // Education card animations
          gsap.utils
            .toArray<HTMLElement>(".education-card")
            .forEach((card) => {
              gsap.from(card, {
                immediateRender: false,
                opacity: 0.8,
                x: 35,
                duration: 0.85,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 90%",
                  once: true,
                },
              });
            });

          // Image parallax
          gsap.fromTo(
            ".education-portrait",
            {
              yPercent: -5,
            },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: ".education-image",
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [educations],
      revertOnUpdate: true,
    }
  );

  if (!educations.length) return null;

  return (
    <section
      id="education"
      ref={sectionRef}
      aria-labelledby="education-title"
      className="relative isolate overflow-clip bg-cream"
    >
      {/* Background Decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 size-72 rounded-full border-[35px] border-primary/5"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-10 -z-10 size-24 rounded-full bg-peach/60 blur-xl"
      />

      <Container>

        <div className="grid items-start gap-[var(--section-gap)] lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* Left Content */}
          <div className="lg:sticky lg:top-[100px]">
            <SectionHeader
              id="education-title"
              subtitle={subtitle}
              title={<>{title1}<span className="block text-primary">{title2}</span></>}
              description={description}
              itemClassName="education-heading"
            />

            {/* Education Image */}
            {image && (
              <div className="education-image group relative mt-8 h-[280px] overflow-hidden rounded-xl bg-peach lg:h-[320px]">

                <div className="education-portrait absolute -inset-y-[8%] inset-x-0">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
                  />
                </div>

                <div className="absolute bottom-0 right-0 size-20 rounded-tl-full bg-primary" />

              </div>
            )}
          </div>

          {/* Right Education Timeline */}
          <div className="education-timeline relative">

            {/* Static Timeline */}
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-[25px] top-8 w-px bg-primary/15"
            />

            {/* Animated Timeline */}
            <div
              aria-hidden="true"
              className="education-line absolute bottom-8 left-[25px] top-8 w-px bg-primary"
            />

            <ol className="space-y-6">

              {educations.map((item) => {
                const Icon =
                  icons[item.icon] || GraduationCap;

                return (
                  <li
                    key={item.id}
                    className="education-card group relative flex items-start gap-4 sm:gap-6"
                  >

                    {/* Timeline Icon */}
                    <div className="relative z-10 grid size-[52px] shrink-0 place-items-center rounded-full border border-primary/20 bg-cream text-primary transition-colors duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                      <Icon
                        size={24}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Education Card */}
                    <article className="min-w-0 flex-1 rounded-xl border border-primary/10 bg-white/60 p-5 transition-[background-color,box-shadow,border-color] duration-500 group-hover:border-primary/25 group-hover:bg-white group-hover:shadow-lg sm:p-7">

                      {/* Duration */}
                      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
                        <CalendarDays
                          size={14}
                          aria-hidden="true"
                        />
                        {item.duration}
                      </div>

                      {/* Qualification */}
                      <h3 className="font-heading text-xl font-semibold leading-tight text-dark sm:text-2xl">
                        {item.title}
                      </h3>

                      {/* Institution */}
                      <p className="mt-2 text-sm font-medium text-primary">
                        {item.institution}
                      </p>

                      {/* Description */}
                      <p className="mt-3 text-sm leading-7 text-dark/60">
                        {item.description}
                      </p>

                    </article>
                  </li>
                );
              })}

            </ol>
          </div>

        </div>
      </Container>
    </section>
  );
}
