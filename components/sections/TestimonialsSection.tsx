"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";

import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, A11y, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/effect-fade";

import { TestimonialData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const subscribeToHydration = () => () => { };
const slideDuration = 600;
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function TestimonialPortrait({ src }: { src: string }) {
  return (
    <div className="relative h-[380px] w-full overflow-hidden bg-peach sm:h-[450px] lg:h-[520px]">
      <Image
        src={src}
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 40vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent"
      />
    </div>
  );
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplayPaused, setAutoplayPaused] = useState(false);
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );

  const {
    subtitle,
    title1,
    title2,
    description,
    testimonials,
    autoplayDelay,
    pauseLabel,
    playLabel,
    reviewsLabel,
    previousLabel,
    nextLabel,
    reviewLinkLabel,
  } = TestimonialData;

  const total = testimonials.length;
  const shouldAutoplay = hydrated && !reducedMotion && !autoplayPaused && total > 1;

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;

    if (shouldAutoplay && !swiper.autoplay.running) swiper.autoplay.start();
    if (!shouldAutoplay && swiper.autoplay.running) swiper.autoplay.stop();
  }, [shouldAutoplay]);

  const activeTestimonial = testimonials[activeIndex];

  const previousIndex = total
    ? (activeIndex - 1 + total) % total
    : 0;

  const previousTestimonial = testimonials[previousIndex];

  const upcomingTestimonials = Array.from(
    { length: Math.min(3, Math.max(0, total - 2)) },
    (_, index) => {
      const slideIndex = (activeIndex + index + 1) % total;

      return {
        ...testimonials[slideIndex],
        slideIndex,
      };
    }
  );

  // Section scroll animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".testimonial-heading", {
            immediateRender: false,
            opacity: 0.8,
            y: 14,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          });

          gsap.from(".testimonial-layout", {
            immediateRender: false,
            opacity: 0.8,
            y: 20,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".testimonial-layout",
              start: "top 85%",
              once: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Active testimonial content animation
  useGSAP(
    () => {
      if (!contentRef.current) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.timeline({ defaults: { ease: "sine.out" } })
            .from(".review-content", {
              opacity: 0.75,
              y: 8,
              duration: 0.46,
              stagger: 0.045,
            })
            .from(".review-thumbnail", {
              opacity: 0.8,
              y: 6,
              duration: 0.38,
              stagger: 0.035,
            }, 0.08);
        }
      );

      return () => mm.revert();
    },
    {
      scope: contentRef,
      dependencies: [activeIndex],
      revertOnUpdate: true,
    }
  );

  const changeSlide = (index: number) => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;

    swiper.slideTo(index, reducedMotion ? 0 : slideDuration);
  };

  const handlePrevious = () => {
    changeSlide((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    changeSlide((activeIndex + 1) % total);
  };

  if (!total || !activeTestimonial) return null;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-title"
      className="relative isolate overflow-hidden bg-cream"
    >
      <Container>

        {/* Section Heading */}
        <SectionHeader
          id="testimonials-title"
          subtitle={subtitle}
          title={<>{title1}{" "}<span className="text-primary">{title2}</span></>}
          description={description}
          accent="framed"
          className="mx-auto mb-10 max-w-2xl text-center lg:mb-14"
          itemClassName="testimonial-heading"
          subtitleClassName="mb-4 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
          descriptionClassName="mt-4 text-sm leading-7 text-dark/65 md:text-base"
        />

        {/* Main Testimonial Layout */}
        <div className="testimonial-layout grid items-stretch gap-5 lg:grid-cols-[minmax(72px,0.35fr)_minmax(0,1fr)_minmax(0,1.2fr)]">

          {/* ================= LEFT SIDEBAR ================= */}

          <div className="hidden min-w-0 flex-col justify-between lg:flex">

            {/* Vertical Heading */}
            <div className="flex flex-1 items-center justify-center py-6">

              <span
                aria-hidden="true"
                className="rotate-180 font-heading text-[clamp(2rem,2vw,3rem)] font-semibold tracking-tight text-primary [writing-mode:vertical-rl]"
              >
                {reviewsLabel}
              </span>

            </div>

            {/* Previous Client Image */}
            {total > 1 && (
              <button
                type="button"
                onClick={handlePrevious}
                aria-label={`${reviewLinkLabel} ${previousTestimonial.name}`}
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-peach"
              >
                <Image
                  src={previousTestimonial.image}
                  alt=""
                  fill
                  sizes="100px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transform-none"
                />

                <span className="absolute inset-0 bg-primary/10 transition-colors group-hover:bg-transparent" />

              </button>
            )}

          </div>

          {/* ================= ACTIVE CLIENT IMAGE ================= */}

          <div className="relative min-w-0 self-end">

            {hydrated ? (
              <Swiper
                modules={[EffectFade, A11y, Autoplay]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                speed={reducedMotion ? 0 : slideDuration}
                autoplay={{
                  delay: autoplayDelay,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                slidesPerView={1}
                lazyPreloadPrevNext={1}
                allowTouchMove={total > 1}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                  if (!shouldAutoplay) swiper.autoplay.stop();
                }}
                onSlideChange={(swiper) => {
                  setActiveIndex(swiper.activeIndex);
                }}
                className="h-full w-full overflow-hidden rounded-sm [&_.swiper-slide]:ease-in-out"
              >

                {testimonials.map((item) => (
                  <SwiperSlide key={item.id}>

                    <TestimonialPortrait src={item.image} />

                  </SwiperSlide>
                ))}

              </Swiper>
            ) : (
              <div className="overflow-hidden rounded-sm">
                <TestimonialPortrait src={activeTestimonial.image} />
              </div>
            )}


          </div>

          {/* ================= RIGHT CONTENT ================= */}

          <div
            ref={contentRef}
            className="flex min-w-0 flex-col justify-between gap-6"
          >

            {/* Active Testimonial */}
            <div
              aria-live={shouldAutoplay ? "off" : "polite"}
              aria-atomic="true"
            >


              {/* Client Name */}
              <h3 className="review-content font-heading text-[clamp(1.6rem,2vw,3rem)] font-semibold leading-tight tracking-tight text-primary">
                {activeTestimonial.name}
              </h3>

              {/* Designation */}
              <p className="review-content mt-2 text-[13px] font-medium text-dark/50">
                {activeTestimonial.designation}
              </p>

              {/* Description */}
              <blockquote className="review-content mt-6 max-w-lg text-sm md:text-[15px] leading-8 text-dark/70">
                {activeTestimonial.description}
              </blockquote>

            </div>

            {/* Bottom Thumbnails & Navigation */}
            <div>

              {/* Slider Controls */}
              {total > 1 && (
                <div className="sm:mb-6 flex flex-wrap items-center gap-3">

                  <button
                    type="button"
                    onClick={handlePrevious}
                    aria-label={previousLabel}
                    className="group grid cursor-pointer size-11 place-items-center rounded-full border border-primary/25 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <ArrowLeft
                      size={20}
                      className="transition-transform group-hover:-translate-x-0.5"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={nextLabel}
                    className="group grid cursor-pointer size-11 place-items-center rounded-full border border-primary/25 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <ArrowRight
                      size={20}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              )}

              {/* Upcoming Client Images */}
              <div className="hidden sm:grid grid-cols-3 gap-3 lg:gap-4">

                {upcomingTestimonials.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => changeSlide(item.slideIndex)}
                    aria-label={`${reviewLinkLabel} ${item.name}`}
                    className="review-thumbnail group relative aspect-[3/4] min-w-0 overflow-hidden rounded-sm bg-peach"
                  >

                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 30vw, 180px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transform-none"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-dark/80 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">

                      <span className="text-center text-xs font-medium text-white">
                        {item.name}
                      </span>

                    </div>

                  </button>
                ))}

              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}
