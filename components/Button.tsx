import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type CommonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  showArrow?: boolean;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const base =
  "focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition duration-200 disabled:pointer-events-none disabled:opacity-60";

const variants = {
  primary:
    "luxury-button bg-[#2456f6] text-white shadow-[0_14px_30px_rgba(36,86,246,0.24)] hover:bg-[#183fc2]",
  secondary:
    "glass-button border border-slate-200 bg-white text-slate-950 shadow-sm hover:border-blue-200 hover:bg-slate-50",
  ghost: "text-slate-700 hover:bg-slate-100",
};

export function Button(props: ButtonProps | AnchorProps) {
  const {
    children,
    variant = "primary",
    className,
    showArrow = false,
    ...rest
  } = props;
  const content = (
    <>
      {children}
      {showArrow ? <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" /> : null}
    </>
  );

  if ("href" in props) {
    return (
      <a
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
        className={cn(base, variants[variant], className)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      className={cn(base, variants[variant], className)}
    >
      {content}
    </button>
  );
}
