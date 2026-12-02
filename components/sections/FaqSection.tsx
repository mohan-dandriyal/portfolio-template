
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";

import { Plus } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { FaqData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [activeId, setActiveId] = useState<string | null>(
    FaqData.faqs[0]?.id ?? null
  );

  const {
    subtitle,
    title1,
    title2,
    description,
    image,
    faqs,
  } = FaqData;

  const toggleFaq = (id: string) => {
    setActiveId((previous) =>
      previous === id ? null : id
    );
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Content reveal
          gsap.fromTo(
            ".faq-content-item",
            {
              opacity: 0,
              y: 30,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".faq-content",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Image reveal animation
          gsap.fromTo(
            ".faq-image",
            {
              clipPath: "inset(0 100% 0 0)",
            },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.3,
              ease: "power3.inOut",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: ".faq-image",
                start: "top 90%",
                once: true,
              },
            }
          );

          // FAQ accordion stagger
          gsap.fromTo(
            ".faq-item",
            {
              opacity: 0,
              x: 35,
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".faq-list",
                start: "top 85%",
                once: true,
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
      id="faq"
      ref={sectionRef}
      aria-labelledby="faq-title"
      className="overflow-hidden relative bg-light py-16 text-primary lg:py-24"
    >

    <div className="faq-image group absolute top-0 left-0 h-full w-5/12 overflow-hidden">

            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 45vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
            />


          </div>

      <Container>

        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:gap-20">
            <div />
          {/* Travel Image */}
          {/* <div className="faq-image group relative h-[300px] overflow-hidden rounded-[24px] sm:h-[420px] lg:h-[640px]">

            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 45vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
            />


          </div> */}

          {/* Right Side Content */}
          <div className="faq-content">

            <SectionHeader
              id="faq-title"
              subtitle={subtitle}
              title={
                <>
                  <span className="block">{title1}</span>
                  <span className="block text-accent-ink">{title2}</span>
                </>
              }
              description={description}
              itemClassName="faq-content-item"
              subtitleClassName="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink"
              titleClassName="font-heading text-[40px] font-bold leading-[1.08] tracking-[-0.035em] sm:text-[48px] xl:text-[60px]"
              descriptionClassName="mt-5 max-w-[450px] text-sm leading-relaxed text-primary/65 sm:text-base"
            />

            <div className="faq-list mt-8 flex flex-col gap-4">

              {faqs.map((faq, index) => {
                const isOpen = activeId === faq.id;

                const buttonId = `faq-button-${faq.id}`;
                const panelId = `faq-panel-${faq.id}`;

                return (
                  <article
                    key={faq.id}
                    className={`faq-item overflow-hidden rounded-[18px] border transition-colors duration-500 ${
                      isOpen
                        ? "border-primary bg-primary text-white"
                        : "border-primary/10 bg-white text-primary hover:border-secondary/40"
                    }`}
                  >

                    {/* FAQ Question */}
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(faq.id)}
                        className="flex w-full items-center gap-4 px-5 py-6 text-left sm:gap-5 sm:px-7"
                      >

                        {/* FAQ Number */}
                        <span
                          className={`shrink-0 font-body text-xs font-semibold transition-colors duration-300 ${
                            isOpen
                              ? "text-secondary"
                              : "text-accent-ink"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* Question */}
                        <span className="flex-1 font-body text-sm font-semibold leading-relaxed sm:text-base">
                          {faq.question}
                        </span>

                        {/* Plus / Minus Icon */}
                        <span
                          className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                            isOpen
                              ? "border-white/20 bg-white text-primary"
                              : "border-primary/10 bg-light text-primary"
                          }`}
                        >
                          <Plus
                            size={18}
                            strokeWidth={1.8}
                            className={`transition-transform duration-500 motion-reduce:transition-none ${
                              isOpen ? "rotate-45" : "rotate-0"
                            }`}
                          />
                        </span>

                      </button>
                    </h3>

                    {/* Animated Answer */}
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out motion-reduce:transition-none ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">

                        <div className="px-5 pb-6 sm:px-7">

                          <div className="border-t border-white/15 pt-5">

                            <p className="font-body text-sm leading-[1.9] text-white/70">
                              {faq.answer}
                            </p>

                          </div>

                        </div>

                      </div>
                    </div>

                  </article>
                );
              })}
            </div>

         

          </div>
        </div>
      </Container>
    </section>
  );
}
