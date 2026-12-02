import type { ReactNode } from "react";

type SectionHeaderProps = {
  id: string;
  title: ReactNode;
  subtitle?: string;
  description?: string;
  heading?: "h1" | "h2";
  align?: "start" | "center";
  accent?: "line" | "framed" | "none";
  className?: string;
  itemClassName?: string;
  subtitleClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export default function SectionHeader({
  id,
  title,
  subtitle,
  description,
  heading: Heading = "h2",
  align = "start",
  accent = "line",
  className,
  itemClassName = "",
  subtitleClassName = "mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary",
  titleClassName = "font-heading  font-semibold leading-[1.15] tracking-[-0.04em] text-dark",
  descriptionClassName = "mt-5 max-w-md text-sm leading-7 text-dark/65 md:text-base",
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div className={`${className ?? ""} ${centered ? "text-center" : ""}`.trim()}>
      <div>
        {subtitle && (
          <p className={`${itemClassName} ${subtitleClassName} ${centered ? "justify-center" : ""}`.trim()}>
            {accent !== "none" && (
              <span aria-hidden="true" className={`h-px w-8 ${accent === "framed" ? "bg-secondary" : "bg-current"}`} />
            )}
            {subtitle}
            {accent === "framed" && (
              <span aria-hidden="true" className="h-px w-8 bg-secondary" />
            )}
          </p>
        )}
        <Heading id={id} className={`text-[clamp(1.5rem,2.8vw,3rem)] ${itemClassName} ${titleClassName}`.trim()}>
          {title}
        </Heading>
      </div>
      {description && (
        <p className={`${itemClassName} ${descriptionClassName} ${centered ? "mx-auto" : ""}`.trim()}>
          {description}
        </p>
      )}
    </div>
  );
}
