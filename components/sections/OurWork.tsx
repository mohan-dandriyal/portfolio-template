"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { WorkData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const {
    subtitle,
    title1,
    title2,
    description,
    projects,
    projectLinkLabel,
    button,
  } = WorkData;

  // Section heading animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".work-heading-item", {
            immediateRender: false,
            opacity: 0.8,
            y: 35,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".work-heading",
              start: "top 85%",
              once: true,
            },
          });

          gsap.to(".work-decoration", {
            rotation: 45,
            y: -60,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Project reveal animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.utils
            .toArray<HTMLElement>(".work-card")
            .forEach((card) => {
              gsap.from(card, {
                immediateRender: false,
                opacity: 0.8,
                y: 45,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 95%",
                  once: true,
                },
              });
            });
        }
      );

      return () => mm.revert();
    },
    {
      scope: gridRef,
    }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-title"
      className="relative isolate overflow-hidden bg-cream"
    >
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="work-decoration pointer-events-none absolute -right-24 top-10 -z-10 size-64 rounded-full border-[30px] border-primary/5"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[45%] -z-10 size-48 -translate-x-1/2 rounded-full bg-peach/50"
      />

      <Container>

        {/* Section Heading */}
        <div className="max-w-5xl mx-auto text-center">
        <SectionHeader
          id="work-title"
          subtitle={subtitle}
          title={<>{title1}{" "}<span className="text-primary">{title2}</span></>}
          description={description}
          align="center"
          accent="framed"
          className="work-heading mb-[var(--section-gap)]"
          itemClassName="work-heading-item"
          descriptionClassName="mt-4 max-w-2xl text-sm leading-7 text-dark/65 lg:text-base"
        />
        </div>

        {/* Projects Grid */}
        <div
          ref={gridRef}
          className="grid gap-x-7 gap-6 md:grid-cols-2 lg:gap-6"
        >
          {projects.map((project) => (
            <article
              key={project.id}
              tabIndex={project.url ? undefined : 0}
              className="work-card group relative aspect-[16/11] min-w-0 overflow-hidden rounded-xl bg-peach"
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
              />

              {/* Project Information */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/90 via-black/75 to-transparent px-5 pb-5 pt-12 text-white opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 motion-safe:transition-opacity motion-safe:duration-300 sm:px-6 sm:pb-6">

                <div className="min-w-0">
                  <h3 className="font-heading text-xl font-semibold sm:text-2xl lg:text-[28px]">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-white/90">
                    {project.description}
                  </p>
                </div>

                {project.url && (
                  <a
                    href={project.url}
                    aria-label={`${projectLinkLabel} ${project.title}`}
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-white/60 transition-colors hover:bg-white hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-12"
                  >
                    <ArrowUpRight
                      size={23}
                      strokeWidth={1.6}
                    />
                  </a>
                )}

              </div>

            </article>
          ))}
        </div>

        {/* Optional Bottom Button */}
        {button?.text && button?.url && (
          <div className="mt-[var(--section-gap)] flex justify-center">
            <a
              href={button.url}
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-dark"
            >
              {button.text}

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        )}

      </Container>
    </section>
  );
}
