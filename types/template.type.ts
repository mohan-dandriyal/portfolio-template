

import data from "@/data/template.json"

const portfolio = data.categories.WedBliss;
const templateData = portfolio.sections;

export const SiteData = data.common.site;
export const HomeSectionsData = portfolio.templateComponents.pages.home.components;

export const HeaderData = templateData.Header.variants.WedBlissHeader2;
export const FooterData = data.common.Footer;
export type FooterDataType = typeof FooterData;

export const HeroData = templateData.Hero.variants.WedBlissHero2;

export const AboutData = templateData.AboutUs.variants.WedBlissAboutUs2;
export const ServicesData = templateData.Services.variants.WedBlissServices2;
export const WorkData = templateData.Work.variants.WedBlissWork2;
export const SkillsData = templateData.Skills.variants.WedBlissSkills2;
export const EducationData = templateData.Education.variants.WedBlissEducation2;
export const TestimonialData = templateData.Testimonials.variants.WedBlissTestimonials2;
export const ContactData = templateData.Contact.variants.WedBlissContact2;
export const FaqData = templateData.Destinations.Faq.variants.WedBlissFaq2;

export type headerDataType = typeof HeaderData;
export type heroDataType = typeof HeroData;
export type aboutDataType = typeof AboutData;
export type ServicesDataType = typeof ServicesData;
export type workDataType = typeof WorkData;
export type SkillsDataType = typeof SkillsData;
export type EducationDataType = typeof EducationData;
export type TestimonialDataType = typeof TestimonialData;
export type ContactDataType = typeof ContactData;
