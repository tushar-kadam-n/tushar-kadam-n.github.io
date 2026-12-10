import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

function Button({
  children,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={`button ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}

export function PrimaryButton(props: ButtonProps) {
  return (
    <Button {...props} className={`button--primary ${props.className ?? ""}`} />
  );
}

export function SecondaryButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={`button--secondary ${props.className ?? ""}`}
    />
  );
}
