import type { IconType } from "react-icons";
import { FaDribbble, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

export const socialIcons: Record<string, { icon: IconType; label: string }> = {
  Linkedin: { icon: FaLinkedinIn, label: "LinkedIn" },
  Instagram: { icon: FaInstagram, label: "Instagram" },
  Github: { icon: FaGithub, label: "GitHub" },
  Dribbble: { icon: FaDribbble, label: "Dribbble" },
};
