"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { HeroData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const {
    subtitle,
    title1,
    title2,
    description,
    supportingText,
    image1,
    imageAlt,
    resumeUrl,
    resumeLabel,
    availabilityLines,
    button,
  } = HeroData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
          });

          timeline
            .from(".hero-subtitle", {
              opacity: 0,
              y: 25,
              duration: 0.7,
            })
            .from(
              ".hero-title span",
              {
                yPercent: 110,
                opacity: 0,
                duration: 1,
                stagger: 0.12,
              },
              "-=0.4"
            )
            .from(
              ".hero-description",
              {
                opacity: 0,
                y: 25,
                duration: 0.8,
              },
              "-=0.6"
            )
            .from(
              ".hero-actions",
              {
                opacity: 0,
                y: 25,
                duration: 0.8,
              },
              "-=0.6"
            )
            .from(
              ".hero-image",
              {
                opacity: 0,
                y: 80,
                scale: 0.95,
                duration: 1.4,
              },
              0.2
            )
            .from(
              ".hero-shape",
              {
                opacity: 0,
                scale: 0.5,
                duration: 0.9,
                stagger: 0.12,
              },
              0.5
            );

          // Scroll-based parallax
          gsap.to(".hero-image", {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
            },
          });

          gsap.to(".hero-content", {
            y: -50,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });

          // Floating accent circle
          gsap.to(".floating-circle", {
            y: -15,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });

          // Rotating availability decoration
          gsap.to(".badge-ring", {
            rotation: 360,
            duration: 20,
            repeat: -1,
            ease: "none",
          });

          // Decorative arc scroll animation
          gsap.to(".hero-arc", {
            rotation: -30,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-cream"
    >
      <Container className="grid items-center gap-[var(--section-gap)] lg:min-h-[650px] lg:grid-cols-[0.9fr_1.1fr]">

        {/* Left Content */}
        <div className="hero-content relative z-10">

          <SectionHeader
            id="hero-title"
            heading="h1"
            subtitle={subtitle}
            title={
              <>
                <span className="inline-block">{title1}</span>{" "}
                <span className="inline-block">{title2}</span>
              </>
            }
            accent="none"
            subtitleClassName="hero-subtitle mb-3 font-heading text-2xl text-accent-ink lg:text-3xl"
            titleClassName="hero-title overflow-hidden font-heading text-[clamp(3rem,6.5vw,6.5rem)] font-bold leading-[1.1] tracking-[-0.055em] text-dark"
          />

          <div className="hero-description mt-6 max-w-[460px]">
            <h2 className="text-lg font-medium leading-relaxed text-dark md:text-2xl">
              {description}
            </h2>

            <p className="mt-5 max-w-sm text-[15px] leading-7 text-dark/60 md:text-base">
              {supportingText}
            </p>
          </div>

          {/* Hero Buttons */}
          <div className="hero-actions mt-8 flex flex-wrap items-center gap-5">
            <a
              href={button.url}
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-dark"
            >
              {button.text}

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            {resumeUrl && (
              <a
                href={resumeUrl}
                download
                className="group inline-flex items-center gap-2 border-b border-dark/30 py-2 text-sm font-medium text-dark transition-colors hover:border-primary hover:text-primary"
              >
                {resumeLabel}

                <Download
                  size={16}
                  className="transition-transform group-hover:translate-y-1"
                />
              </a>
            )}
          </div>
        </div>

        {/* Right Portrait */}
        <div className="relative isolate flex min-h-[440px] items-end justify-center self-end sm:min-h-[550px] lg:min-h-[650px]">

          {/* Peach Arch Background */}
          <div
            aria-hidden="true"
            className="hero-shape absolute bottom-0 left-1/2 h-[88%] w-[86%] -translate-x-1/2 rounded-t-[48%] bg-peach"
          />

          {/* Accent Circle */}
          <div
            aria-hidden="true"
            className="hero-shape floating-circle absolute right-[3%] top-[8%] size-12 rounded-full bg-secondary lg:size-16"
          />

          {/* Decorative Arc */}
          <div
            aria-hidden="true"
            className="hero-shape hero-arc absolute bottom-[15%] left-0 size-24 rounded-tl-full border-l-[14px] border-t-[14px] border-primary lg:size-28"
          />

          {/* Dotted Pattern */}
          <div
            aria-hidden="true"
            className="hero-shape absolute right-0 top-[32%] h-28 w-32 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(var(--color-primary) 1px, transparent 1px)",
              backgroundSize: "12px 12px",
            }}
          />

          {/* Portrait Image */}
          <div className="hero-image relative z-10 h-[440px] w-full sm:h-[550px] lg:h-[650px]">
            <Image
              src={image1}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-contain object-bottom"
            />
          </div>

          {/* Availability Badge */}
          <div className="hero-shape absolute bottom-[12%] right-[1%] z-20 grid size-28 place-items-center rounded-full bg-primary text-center text-white shadow-xl lg:size-36">

            <div
              aria-hidden="true"
              className="badge-ring absolute inset-2 rounded-full border border-dashed border-white/40"
            />

            <div className="relative px-4">
              <span className="mx-auto mb-2 block size-2 rounded-full bg-green-300" />

              <p className="text-xs font-medium leading-relaxed lg:text-sm">
                {availabilityLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
