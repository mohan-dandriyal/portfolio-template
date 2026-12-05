"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";

import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  UserRound,
  MessageSquare,
  LoaderCircle,
  type LucideIcon,
} from "lucide-react";
import { socialIcons } from "@/components/common/socialIcons";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ContactData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const icons: Record<string, LucideIcon> = {
  Mail,
  Phone,
  MapPin,
};

const fieldIcons: Record<string, LucideIcon> = {
  text: UserRound,
  email: Mail,
  tel: Phone,
  textarea: MessageSquare,
};

const inputClass =
  "w-full rounded-lg border border-dark/15 bg-transparent py-3.5 pl-12 pr-4 text-sm text-dark outline-none transition-all duration-300 placeholder:text-dark/45 focus:border-primary focus:ring-4 focus:ring-primary/5";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const {
    subtitle,
    title1,
    title2,
    description,
    infoTitle,
    infoDescription,
    contactInfo,
    socialTitle,
    socialLinks,
    form,
    formImage,
    formEndpoint,
  } = ContactData;

  // GSAP Scroll Animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
            defaults: {
              ease: "power3.out",
            },
          });

          tl.from(".contact-sidebar", {
            immediateRender: false,
            opacity: 0.8,
            x: -40,
            duration: 0.9,
          })
            .from(
              ".contact-heading",
              {
                immediateRender: false,
                opacity: 0.8,
                y: 30,
                duration: 0.8,
                stagger: 0.12,
              },
              "-=0.6"
            )
            .from(
              ".contact-underline",
              {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 0.8,
              },
              "-=0.5"
            )
            .from(
              ".contact-info-card",
              {
                immediateRender: false,
                opacity: 0.8,
                x: -25,
                duration: 0.7,
                stagger: 0.12,
              },
              "-=0.5"
            )
            .from(
              ".contact-social",
              {
                immediateRender: false,
                opacity: 0.8,
                scale: 0.6,
                duration: 0.5,
                stagger: 0.08,
              },
              "-=0.7"
            );

          // Form reveal
          gsap.from(".contact-form-panel", {
            immediateRender: false,
            opacity: 0.8,
            x: 40,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".contact-form-panel",
              start: "top 90%",
              once: true,
            },
          });

          // Form fields
          gsap.from(".contact-field", {
            immediateRender: false,
            opacity: 0.8,
            y: 20,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".contact-form-panel",
              start: "top 80%",
              once: true,
            },
          });

          // Timeline line
          gsap.from(".contact-timeline", {
            scaleY: 0,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: ".contact-details",
              start: "top 85%",
              end: "bottom 65%",
              scrub: 1,
            },
          });

          // Decorative shape parallax
          gsap.to(".contact-shape", {
            y: -45,
            rotation: 20,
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

  // Form Submission
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (loading) return;

    const formElement = event.currentTarget;

    const payload = Object.fromEntries(
      new FormData(formElement).entries()
    );

    setLoading(true);
    setStatus("idle");

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      formElement.reset();
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-cream sm:pb-22 pb-18"
    >
      <Container className="grid gap-[var(--section-gap)] lg:grid-cols-[110px_minmax(0,1fr)]">

        {/* ================= SIDEBAR ================= */}

        <aside className="contact-sidebar relative isolate z-10 flex min-w-0 flex-col items-center justify-center gap-5 overflow-hidden rounded-xl bg-primary px-4 py-6 text-white lg:z-auto lg:justify-start lg:py-12">

          {/* Dotted Pattern */}
          <div
            aria-hidden="true"
            className="hidden h-12 w-16 opacity-60 lg:block"
            style={{
              backgroundImage:
                "radial-gradient(white 1.3px, transparent 1.3px)",
              backgroundSize: "14px 14px",
            }}
          />

          <span
            aria-hidden="true"
            className="hidden h-16 w-px bg-white/60 lg:block"
          />

          {/* Sidebar Title */}
          <p className="md:max-w-[100px] text-center text-lg font-semibold uppercase leading-tight">
            {subtitle}
          </p>

          {/* Social Media Links */}
          <nav
            aria-label={socialTitle}
            className="relative z-10 flex max-w-full flex-wrap justify-center gap-3 lg:flex-col lg:gap-4"
          >
            {socialLinks.map((social) => {
              const brand = socialIcons[social.icon];
              const Icon = brand?.icon ?? ArrowUpRight;

              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={brand?.label ?? social.icon}
                  className="contact-social grid size-11 shrink-0 place-items-center rounded-full border border-white/40 text-white transition-colors duration-300 hover:border-secondary hover:bg-secondary hover:text-dark"
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              );
            })}
          </nav>

          {/* Bottom Decorative Shapes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-0 hidden h-40 w-full lg:block"
          >
            <div className="absolute -left-20 bottom-16 size-40 rounded-full border-[28px] border-secondary" />

            <div className="absolute -bottom-14 left-0 size-28 rounded-full border border-white/60 bg-cream" />

            <div className="absolute -bottom-14 left-14 size-28 rounded-full bg-primary" />
          </div>

        </aside>

        {/* ================= MAIN CONTENT ================= */}

        <div className="relative isolate min-w-0">

          {/* Background Shapes */}
          <div
            aria-hidden="true"
            className="contact-shape pointer-events-none absolute -right-20 -top-24 -z-10 size-72 rounded-full bg-peach/70"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-[12%] -z-10 size-48 rounded-full bg-peach/60"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-5 -z-10 h-12 w-20 opacity-50"
            style={{
              backgroundImage:
                "radial-gradient(#075b5e 1.4px, transparent 1.4px)",
              backgroundSize: "13px 13px",
            }}
          />

          <div className="grid items-start gap-[var(--section-gap)] xl:grid-cols-[0.85fr_1.15fr]">

            {/* ================= LEFT CONTENT ================= */}

            <div className="min-w-0">

              <SectionHeader
                id="contact-title"
                title={
                  <>
                    {title1}
                    <span className="relative block w-fit pb-5">
                      {title2}

                      {/* Curved Underline */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 200 16"
                        preserveAspectRatio="none"
                        className="contact-underline absolute bottom-0 right-0 h-3 w-[85%] text-secondary"
                      >
                        <path
                          d="M5 12 Q100 -2 195 10"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="7"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </>
                }
                description={description}
                itemClassName="contact-heading"
                descriptionClassName="mt-5 max-w-md text-sm leading-7 text-dark/70 md:text-base"
              />

              {/* Contact Information Timeline */}
              <div className="contact-details relative mt-9">

                {contactInfo.length > 1 && (
                  <div
                    aria-hidden="true"
                    className="contact-timeline absolute bottom-10 left-[19px] top-10 border-l border-dashed border-primary/50"
                  />
                )}

                <div className="space-y-5 lg:space-y-6">

                  {contactInfo.map((item, index) => {
                    const Icon = icons[item.icon] || Mail;

                    return (
                      <div
                        key={item.id}
                        className="contact-info-card group relative flex items-center gap-4"
                      >
                        {/* Number */}
                        <span
                          aria-hidden="true"
                          className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-sm font-semibold text-dark ring-4 ring-cream"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* Contact Card */}
                        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-dark/5 bg-white/40 p-4 shadow-[0_5px_20px_rgba(0,0,0,0.025)] transition-all duration-300 group-hover:border-primary/20 group-hover:bg-white group-hover:shadow-md sm:gap-4">

                          <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                            <Icon
                              size={25}
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-semibold text-dark sm:text-base">
                              {item.label}
                            </h3>

                            {item.url ? (
                              <a
                                href={item.url}
                                className="mt-1 block break-words text-xs text-dark/65 hover:text-primary sm:text-sm"
                              >
                                {item.value}
                              </a>
                            ) : (
                              <p className="mt-1 break-words text-xs text-dark/65 sm:text-sm">
                                {item.value}
                              </p>
                            )}
                          </div>

                          {item.url && (
                            <a
                              href={item.url}
                              aria-label={item.label}
                              className="grid size-8 shrink-0 place-items-center rounded-full border border-dark/20 text-dark/60 transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white"
                            >
                              <ArrowRight size={16} />
                            </a>
                          )}

                        </div>
                      </div>
                    );
                  })}

                </div>
              </div>
            </div>

            {/* ================= RIGHT FORM ================= */}

            <div className="contact-form-panel relative isolate min-w-0 overflow-hidden rounded-xl border border-dark/5 bg-white/80 p-6 shadow-[0_15px_50px_rgba(0,0,0,0.06)] sm:p-8 lg:p-10">

              {/* Top Right Decorative Image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 -z-10 hidden h-32 w-40 overflow-hidden rounded-bl-xl bg-peach/60 sm:block"
              >
                <Image
                  src={formImage}
                  alt=""
                  fill
                  sizes="160px"
                  className="object-cover object-center"
                />
              </div>

              {/* Form Heading */}
              <div className="relative sm:pr-36 lg:pr-32">

                <h3 className="font-heading text-[clamp(1.8rem,3vw,2.7rem)] font-semibold leading-tight tracking-tight text-dark">
                  {infoTitle}
                </h3>

                <p className="mt-3 max-w-md text-sm leading-6 text-dark/65">
                  {infoDescription}
                </p>

              </div>

              {/* Dynamic Form */}
              <form
                onSubmit={handleSubmit}
                aria-label={form.title}
                aria-busy={loading}
                className="mt-9 grid gap-x-5 gap-y-5 sm:grid-cols-2"
              >

                {form.fields.map((field) => {
                  const Icon =
                    fieldIcons[field.type] || UserRound;

                  const isFullWidth =
                    field.type === "textarea" ||
                    field.type === "tel";

                  return (
                    <div
                      key={field.id}
                      className={`contact-field min-w-0 ${
                        isFullWidth ? "sm:col-span-2" : ""
                      }`}
                    >

                      {/* Label */}
                      <label
                        htmlFor={`contact-${field.id}`}
                        className="mb-2 block text-sm font-semibold text-dark"
                      >
                        {field.label}

                        {field.required && (
                          <span className="ml-1 text-secondary">
                            *
                          </span>
                        )}
                      </label>

                      <div className="group relative">

                        {/* Field Icon */}
                        <Icon
                          aria-hidden="true"
                          size={19}
                          strokeWidth={1.6}
                          className="pointer-events-none absolute left-4 top-3.5 text-dark/45 transition-colors group-focus-within:text-primary"
                        />

                        {field.type === "textarea" ? (
                          <textarea
                            id={`contact-${field.id}`}
                            name={field.id}
                            placeholder={field.placeholder}
                            required={field.required}
                            rows={4}
                            className={`${inputClass} min-h-28 resize-y`}
                          />
                        ) : (
                          <input
                            id={`contact-${field.id}`}
                            name={field.id}
                            type={field.type}
                            placeholder={field.placeholder}
                            required={field.required}
                            className={inputClass}
                          />
                        )}

                      </div>
                    </div>
                  );
                })}

                {/* Submit Button */}
                <div className="contact-field sm:col-span-2">

                  <button
                    type="submit"
                    disabled={loading}
                    className="group inline-flex w-full items-center justify-center gap-4 rounded-full bg-secondary px-8 py-4 text-sm font-semibold text-dark transition-all duration-300 hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {loading ? (
                      <>
                        {form.loadingText}

                        <LoaderCircle
                          size={18}
                          className="animate-spin"
                        />
                      </>
                    ) : (
                      <>
                        {form.buttonText}

                        <ArrowRight
                          size={20}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>

                </div>

                {/* Form Status */}
                {status !== "idle" && (
                  <p
                    role="status"
                    className={`rounded-xl px-4 py-3 text-sm sm:col-span-2 ${
                      status === "success"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {status === "success"
                      ? form.successMessage
                      : form.errorMessage}
                  </p>
                )}

              </form>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
