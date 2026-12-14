import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const BASE =
  "inline-flex items-center justify-center whitespace-nowrap rounded-sm transition-colors duration-150 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand " +
  "disabled:pointer-events-none disabled:opacity-60";

const VARIANTS = {
  primary: "bg-brand font-semibold text-white hover:bg-brand-press active:bg-brand-press",
  outline: "border border-fg/22 font-semibold text-fg hover:border-fg/32 hover:bg-surface-3",
  ghost: "font-normal text-fg-muted hover:bg-fg/6 hover:text-fg-secondary",
} as const;

const SIZES = {
  sm: "h-9 px-3.5 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-sm",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = keyof typeof SIZES;

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export type ButtonProps = StyleProps & ButtonHTMLAttributes<HTMLButtonElement>;
export type ButtonLinkProps = StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>;

function buttonClass({ variant = "primary", size = "sm" }: StyleProps, className?: string) {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClass({ variant, size }, className)} {...props} />;
}

/** The same look, for actions that navigate. */
export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <a className={buttonClass({ variant, size }, className)} {...props} />;
}
