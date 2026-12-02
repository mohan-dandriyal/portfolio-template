"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";

import { useRef, useSyncExternalStore } from "react";
import {
  icons,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Layers,
  type LucideIcon,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { A11y, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { ServicesData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const iconMap = icons as Record<string, LucideIcon>;

const subscribeToHydration = () => () => {};
const navigationButtonClass = "grid size-11 place-items-center rounded-full border border-primary/25 text-primary transition-colors enabled:cursor-pointer enabled:hover:border-primary enabled:hover:bg-primary enabled:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-35";

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const {
    subtitle,
    title1,
    title2,
    description,
    services,
    carouselLabel,
    previousLabel,
    nextLabel,
    serviceLinkLabel,
  } = ServicesData;

  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const cards = services.map((service) => {
    const Icon = iconMap[service.icon] || Layers;

    return (
      <article key={service.id} className="service-card group relative isolate flex min-h-[260px] w-full flex-col overflow-hidden rounded-[24px] border border-primary/10 bg-white/60 p-7 transition-colors duration-500 hover:border-primary hover:bg-primary hover:text-white focus-within:bg-primary focus-within:text-white">
        {/* Animated Background */}
        <span
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 -z-10 size-56 rounded-full bg-current opacity-[0.04] transition-transform duration-700 group-hover:scale-150"
        />

        {/* Dynamic Icon */}
        <div className="mb-6 grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:rotate-6 group-hover:bg-white/15 group-hover:text-white group-focus-within:bg-white/15 group-focus-within:text-white">
          <Icon size={28} strokeWidth={1.5} />
        </div>

        {/* Dynamic Title */}
        <h3 className="font-heading text-2xl font-semibold leading-tight">
          {service.title}
        </h3>

        {/* Dynamic Description */}
        <p className="mb-7 mt-4 text-sm leading-7 opacity-75">
          {service.description}
        </p>

        {/* Service Link */}
        {service.url && (
          <div className="mt-auto flex items-center justify-end">

            <a
              href={service.url}
              aria-label={`${serviceLinkLabel} ${service.title}`}
              className="grid size-11 place-items-center rounded-full border border-current/30 transition-all duration-300 group-hover:border-white/40 hover:bg-white hover:text-primary"
            >
              <ArrowUpRight size={20} />
            </a>

          </div>
        )}
      </article>
    );
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".service-heading", {
            y: 30,
            immediateRender: false,
            opacity: 0.8,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          });

          gsap.from(".services-carousel", {
            immediateRender: false,
            opacity: 0.8,
            y: 45,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".services-carousel",
              start: "top 90%",
              once: true,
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
      id="services"
      ref={sectionRef}
      aria-labelledby="services-title"
      className="relative isolate overflow-hidden bg-cream"
    >
      {/* Background Decoration */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -bottom-32 -z-10 size-80 rounded-full bg-peach/50"
      /> */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-10 size-10 rounded-full bg-secondary/70"
      />

      <Container>

        {/* Section Heading */}
        <div className="max-w-5xl mx-auto text-center">
        <SectionHeader
          id="services-title"
          subtitle={subtitle}
          title={<>{title1}<span className=" text-primary">{" "}{title2}</span></>}
          description={description}
          accent="framed"
          align="center"
          className="mb-[var(--section-gap)]"
          itemClassName="service-heading"
          descriptionClassName="mt-4 max-w-2xl text-sm leading-7 text-dark/65 lg:text-base"
        />
        </div>

        <div className="services-carousel">
          {hydrated ? (
            <Swiper
              modules={[A11y, Navigation]}
              a11y={{ containerMessage: carouselLabel, prevSlideMessage: previousLabel, nextSlideMessage: nextLabel }}
              navigation={{ prevEl: "#services-previous", nextEl: "#services-next" }}
              slidesPerView={1}
              spaceBetween={20}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
            >
              {cards.map((card) => (
                <SwiperSlide key={card.key} className="flex! h-auto!">
                  {card}
                </SwiperSlide>
              ))}
              <div slot="container-end" className="mt-5 flex justify-center gap-3 has-[.swiper-button-lock]:hidden">
                <button id="services-previous" type="button" aria-label={previousLabel} className={navigationButtonClass}>
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <button id="services-next" type="button" aria-label={nextLabel} className={navigationButtonClass}>
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </div>
            </Swiper>
          ) : (
            <div className="grid auto-cols-[100%] grid-flow-col gap-5 overflow-x-auto sm:auto-cols-[calc((100%-1.25rem)/2)] lg:auto-cols-[calc((100%-2.5rem)/3)]">
              {cards}
            </div>
          )}
        </div>

        {/* Optional Button */}
        {/* {button?.text && button?.url && (
          <div className="mt-10 flex justify-center">
            <a
              href={button.url}
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-dark"
            >
              {button.text}

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        )} */}

      </Container>
    </section>
  );
}
