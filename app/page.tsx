import Header from "@/components/common/Header";
import HeroSection from "@/components/sections/HeroSections";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import WorkSection from "@/components/sections/OurWork";
import SkillsSection from "@/components/sections/OurSkils";
import EducationSection from "@/components/sections/EducationSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/common/Footer";

import { Suspense, type ComponentType } from "react";
import { HomeSectionsData } from "@/types/template.type";

const heroVariant = "WedBlissHero2";
const sectionComponents = new Map<string, ComponentType>([
  ["WedBlissAboutUs2", AboutSection],
  ["WedBlissServices2", ServicesSection],
  ["WedBlissWork2", WorkSection],
  ["WedBlissSkills2", SkillsSection],
  ["WedBlissEducation2", EducationSection],
  ["WedBlissTestimonials2", TestimonialsSection],
  ["WedBlissContact2", ContactSection],
]);

function HomePageSections() {
  const showHero = HomeSectionsData.some(({ component }) => component === heroVariant);

  return (
    <>
      <Header />

      {showHero && (
        <div className="pt-30 pb-18 lg:pt-22 sm:pb-22">
          <HeroSection />
        </div>
      )}
      <main className="flex flex-col sm:gap-22 gap-18">
        {HomeSectionsData.map(({ key, component }) => {
          const Section = sectionComponents.get(component);
          return Section ? <Section key={key} /> : null;
        })}
      </main>

      <Footer />
    </>
  );
}


export default function HomePage() {
  return <Suspense>
    <HomePageSections />
  </Suspense>;
}
