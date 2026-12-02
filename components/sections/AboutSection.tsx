"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";

import { useRef } from "react";
import Image from "next/image";

import {
  ArrowUpRight,
  UserRound,
  Layers,
  UsersRound,
  Award,
  type LucideIcon,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { AboutData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const icons: Record<string, LucideIcon> = {
  UserRound,
  Layers,
  UsersRound,
  Award,
};

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const {
    subtitle,
    title1,
    title2,
    description,
    image,
    imageAlt,
    detailImage,
    detailImageAlt,
    button,
    stats,
  } = AboutData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
            defaults: {
              ease: "power3.out",
            },
          });

          // Image reveal
          timeline.from(".about-image", {
            clipPath: "inset(0 4% 0 0 round 32px)",
            immediateRender: false,
            opacity: 0.8,
            duration: 1.2,
          });

          // Content reveal
          timeline.from(
            ".about-content-item",
            {
              immediateRender: false,
              opacity: 0.8,
              y: 30,
              duration: 0.8,
              stagger: 0.12,
            },
            "-=0.8"
          );

          // Statistics reveal
          timeline.from(
            ".about-stat",
            {
              immediateRender: false,
              opacity: 0.8,
              x: 30,
              duration: 0.7,
              stagger: 0.15,
            },
            "-=0.7"
          );

          // Animated statistics counter
          gsap.utils
            .toArray<HTMLElement>(".stat-counter")
            .forEach((element) => {
              const value = Number(element.dataset.value);

              gsap.fromTo(
                element,
                {
                  textContent: 0,
                },
                {
                  immediateRender: false,
                  textContent: value,
                  duration: 2,
                  snap: {
                    textContent: 1,
                  },
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: element,
                    start: "top 90%",
                    once: true,
                  },
                }
              );
            });

          // Image parallax
          gsap.fromTo(
            ".about-portrait",
            {
              yPercent: -5,
            },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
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
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-cream"
    >
      <Container>

        <div className="grid items-center gap-[var(--section-gap)] md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.55fr] lg:gap-8 xl:gap-12">

          {/* Left Image */}
          <div className="about-image group relative h-[380px] overflow-hidden rounded-[32px] bg-peach sm:h-[440px] lg:h-[460px] xl:h-[500px]">

            <div className="about-portrait absolute -inset-y-[8%] inset-x-0">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(min-width: 1366px) 565px, (min-width: 1024px) 48vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="absolute bottom-4 right-4 size-24 overflow-hidden rounded-2xl border-4 border-cream shadow-lg sm:size-28">
              <Image
                src={detailImage}
                alt={detailImageAlt}
                fill
                sizes="(min-width: 640px) 112px, 96px"
                className="object-cover"
              />
            </div>

          </div>

          {/* Center Content */}
          <div className="relative">

            <SectionHeader
              id="about-title"
              subtitle={subtitle}
              title={<>{title1}<span className="block">{title2}</span></>}
              accent="none"
              itemClassName="about-content-item"
              subtitleClassName="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent-ink"
              titleClassName="font-heading font-semibold leading-[1.15] tracking-[-0.035em] text-dark"
            />

            <div className="mt-6 space-y-4">
              {description.map((item, index) => (
                <p
                  key={index}
                  className="about-content-item text-sm leading-[1.9] text-dark/65 md:text-[15px]"
                >
                  {item}
                </p>
              ))}
            </div>

            <div className="about-content-item mt-8">
              <a
                href={button.url}
                className="group inline-flex items-center gap-3 border-b border-primary/30 pb-2 text-sm font-semibold text-primary transition-colors hover:border-primary"
              >
                {button.text}

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>

          </div>

          {/* Right Statistics */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 md:col-span-2 md:grid-cols-4 lg:col-span-1 lg:grid-cols-1 lg:gap-y-6">

            {stats.map((stat) => {
              const Icon = icons[stat.icon] || Award;

              return (
                <div
                  key={stat.id}
                  className="about-stat group flex items-center gap-4"
                >

                  {/* Icon */}
                  <div className="grid size-12 shrink-0 place-items-center rounded-full border border-primary/15 text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                    <Icon
                      size={21}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Statistics Content */}
                  <div>
                    <p
                      aria-label={`${stat.value}${stat.suffix}`}
                      className="text-2xl font-semibold leading-none text-primary lg:text-[28px]"
                    >
                      <span
                        aria-hidden="true"
                        className="stat-counter"
                        data-value={stat.value}
                      >
                        {stat.value}
                      </span>

                      <span aria-hidden="true">
                        {stat.suffix}
                      </span>
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-dark/60">
                      {stat.label}
                    </p>
                  </div>

                </div>
              );
            })}

          </div>

        </div>
      </Container>
    </section>
  );
}
