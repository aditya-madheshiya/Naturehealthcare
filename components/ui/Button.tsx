import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "whatsapp" | "call";
type ButtonSize = "sm" | "md" | "lg";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type AsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type AsAnchor = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = AsButton | AsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-green-medical text-surface-white border border-green-medical hover:bg-green-medical-hover",
  secondary:
    "bg-green-soft text-ink-dark border border-line-subtle hover:border-green-medical/40",
  outline:
    "bg-surface-white text-green-medical border border-green-medical hover:bg-green-soft/60",
  whatsapp:
    "bg-wa text-ink-dark border border-wa hover:bg-wa-hover hover:text-surface-white",
  call:
    "bg-surface-white text-ink-dark border border-line-subtle hover:border-green-medical hover:text-green-medical",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-sm rounded-[0.625rem]",
  md: "min-h-11 px-5 text-sm sm:text-base rounded-[0.625rem]",
  lg: "min-h-12 px-6 text-base rounded-[0.625rem]",
};

export function Button({
  variant = "primary",
  size = "md",
  leadingIcon,
  className,
  children,
  ...props
}: ButtonProps) {
  const defaultIcon =
    variant === "whatsapp" ? (
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
    ) : variant === "call" ? (
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
    ) : null;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-150 whitespace-nowrap select-none disabled:opacity-50 disabled:pointer-events-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if (typeof props.href === "string") {
    const { href, ...anchorProps } = props as AsAnchor;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {leadingIcon ?? defaultIcon}
        <span>{children}</span>
      </a>
    );
  }

  const buttonProps = props as AsButton;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      {...buttonProps}
    >
      {leadingIcon ?? defaultIcon}
      <span>{children}</span>
    </button>
  );
}