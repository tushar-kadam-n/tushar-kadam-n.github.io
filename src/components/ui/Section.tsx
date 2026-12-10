import type { HTMLAttributes } from "react";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  spacing?: "default" | "compact";
}

function Section({
  spacing = "default",
  className = "",
  ...props
}: SectionProps) {
  return (
    <section
      className={`section section--${spacing}${className ? ` ${className}` : ""}`}
      {...props}
    />
  );
}

export default Section;
