import type { HTMLAttributes } from "react";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  narrow?: boolean;
}

function Container({
  narrow = false,
  className = "",
  ...props
}: ContainerProps) {
  return (
    <div
      className={`container${narrow ? " container--narrow" : ""}${className ? ` ${className}` : ""}`}
      {...props}
    />
  );
}

export default Container;
