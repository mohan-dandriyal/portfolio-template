"use client";

import Container from "./Container";

import { useRef } from "react";
import Image from "next/image";

import { ArrowUp, ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { FooterData, SiteData } from "@/types/template.type";
import { socialIcons } from "./socialIcons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  const {
    logo,
    logoAlt,
    description,
    quickLinks,
    navigationLabel,
    socialLinks,
    copyrightText,
    copyrightCredit,
    backToTop,
  } = FooterData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".footer-item", {
            immediateRender: false,
            opacity: 0.8,
            y: 25,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 95%",
              once: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative isolate overflow-hidden bg-primary text-white"
    >
      {/* Decorative Shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 -z-10 size-64 rounded-full border-[30px] border-white/5"
      />

      <Container>

        {/* Main Footer */}
        <div className="flex flex-col items-center justify-between gap-[var(--section-gap)] py-8 text-center lg:flex-row lg:py-10 lg:text-left">

          {/* Logo & Description */}
          <div className="footer-item">

            <a
              href={SiteData.homeUrl}
              className="mx-auto block w-fit rounded-sm transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary lg:mx-0"
            >
              <Image
                src={logo}
                alt={logoAlt}
                width={165}
                height={48}
                sizes="240px"
                className="md:h-20 h-16 w-auto"
              />
            </a>

            <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">
              {description}
            </p>

          </div>

          {/* Quick Links */}
          <nav
            aria-label={navigationLabel}
            className="footer-item flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {quickLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                className="group relative rounded-sm py-1 text-sm font-medium text-white/80 transition-colors duration-300 hover:text-[#033834] focus-visible:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
              >
                {link.label}

                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-0 bg-secondary group-hover:w-full group-focus-visible:w-full motion-safe:transition-[width] motion-safe:duration-300"
                />
              </a>
            ))}
          </nav>

          {/* Social Media */}
          <div className="footer-item flex flex-wrap justify-center gap-3">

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
                  className="grid size-10 place-items-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-secondary hover:bg-secondary hover:text-dark focus-visible:border-secondary focus-visible:bg-secondary focus-visible:text-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              );
            })}

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 py-5 sm:flex-row">

          <p className="footer-item text-center text-xs leading-6 text-white/60 sm:text-left sm:text-sm">
            {copyrightText}{" "}
            <a
              href={copyrightCredit.url}
              className="rounded-sm underline underline-offset-2 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              {copyrightCredit.label}
            </a>.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="footer-item group cursor-pointer flex items-center gap-3 rounded-full text-sm text-white/80 transition-colors hover:text-white focus-visible:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
          >
            {backToTop}

            <span className="grid size-9 place-items-center rounded-full border border-white/25 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-dark group-focus-visible:border-secondary group-focus-visible:bg-secondary group-focus-visible:text-dark">
              <ArrowUp
                size={17}
                className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5"
              />
            </span>
          </button>

        </div>

      </Container>
    </footer>
  );
}
