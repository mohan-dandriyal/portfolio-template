"use client";

import Container from "./Container";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { HeaderData, SiteData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(SiteData.homeUrl);
  const [scrolled, setScrolled] = useState(false);

  const { logo, logoAlt, navLinks, contactButton, navigationLabel, mobileNavigationLabel, openMenuLabel, closeMenuLabel } =
    HeaderData;

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches
      ) return;

      gsap.from(".header-brand", {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".header-link", {
        opacity: 0,
        y: -15,
        stagger: 0.07,
        duration: 0.7,
        delay: 0.15,
        ease: "power3.out",
      });

      gsap.from(".header-cta", {
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        delay: 0.4,
      });
    },
    { scope: headerRef }
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      let current = SiteData.homeUrl;

      navLinks.forEach(({ url }) => {
        const section = document.getElementById(
          url.replace("#", "")
        );

        if (
          section &&
          section.getBoundingClientRect().top <= 150
        ) {
          current = url;
        }
      });

      setActive(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, [navLinks]);

  return (
    <header
      ref={headerRef}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/95 shadow-sm backdrop-blur-xl"
          : "bg-cream"
      }`}
    >
      <Container className="flex h-[var(--header-height)] items-center justify-between">

        {/* Logo */}
        <a
          href={SiteData.homeUrl}
          className="header-brand shrink-0"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src={logo}
            alt={logoAlt}
            width={165}
            height={48}
            priority
            className="md:h-20 h-16 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label={navigationLabel}
          className="hidden items-center gap-6 xl:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={item.url}
              aria-current={
                active === item.url ? "location" : undefined
              }
              className={`header-link group relative py-2 text-sm font-medium transition-colors ${
                active === item.url
                  ? "text-primary"
                  : "text-dark/70 hover:text-primary"
              }`}
            >
              {item.label}

              <span
                className={`absolute bottom-0 left-0 h-px bg-primary transition-all duration-300 ${
                  active === item.url
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Contact Button */}
        <a
          href={contactButton.url}
          className="header-cta hidden items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-dark xl:flex"
        >
          {contactButton.text}
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile Toggle */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? closeMenuLabel : openMenuLabel}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid size-11 place-items-center rounded-full border border-primary/20 text-primary xl:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {/* Mobile Navigation */}
      <div
        inert={!menuOpen}
        className={`absolute inset-x-0 top-full grid bg-cream shadow-lg motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 motion-safe:ease-in-out xl:hidden ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav
            id="mobile-navigation"
            aria-label={mobileNavigationLabel}
            className="max-h-[calc(100dvh_-_var(--header-height))] overflow-y-auto overscroll-contain border-t border-primary/10 px-[var(--page-gutter)] py-6"
          >
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.url}
                onClick={() => {
                  setActive(item.url);
                  setMenuOpen(false);
                }}
                aria-current={active === item.url ? "location" : undefined}
                className={`block border-b border-dark/10 py-3 text-sm ${
                  active === item.url
                    ? "text-primary font-semibold"
                    : "text-dark"
                }`}
              >
                {item.label}
              </a>
            ))}

            <a
              href={contactButton.url}
              onClick={() => setMenuOpen(false)}
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-white"
            >
              {contactButton.text}
              <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
