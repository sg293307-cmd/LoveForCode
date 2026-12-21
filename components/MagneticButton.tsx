"use client";

import Link from "next/link";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "ghost" | "outline-dark" | "gold";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "sm";
  arrow?: boolean;
  className?: string;
  "data-primary-cta"?: string;
  "data-cursor"?: string;
  magnetic?: boolean;
};

type ButtonProps = CommonProps & {
  as?: "button";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
};

type LinkProps = CommonProps & {
  as: "link";
  href: string;
  onClick?: () => void;
};

type AnchorProps = CommonProps & {
  as: "a";
  href: string;
  onClick?: () => void;
};

export function MagneticButton(props: ButtonProps | LinkProps | AnchorProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    arrow = true,
    className = "",
    magnetic = true,
  } = props;

  const ref = useRef<HTMLElement | null>(null);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--bx", `${x}px`);
    el.style.setProperty("--by", `${y}px`);

    if (magnetic && window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const dx = (x - rect.width / 2) * 0.14;
      const dy = (y - rect.height / 2) * 0.2;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
  };

  const classes = `btn btn-${variant} ${size === "sm" ? "btn--sm" : ""} ${className}`.trim();

  const inner = (
    <>
      <span>{children}</span>
      {arrow ? (
        <span className="btn-arrow" aria-hidden="true">
          <ArrowRight size={size === "sm" ? 15 : 17} strokeWidth={2.2} />
        </span>
      ) : null}
    </>
  );

  const shared = {
    className: classes,
    onPointerMove,
    onPointerLeave,
    "data-primary-cta": props["data-primary-cta"],
    "data-cursor": props["data-cursor"],
  };

  if (props.as === "link") {
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={props.href}
        onClick={props.onClick}
        {...shared}
      >
        {inner}
      </Link>
    );
  }

  if (props.as === "a") {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={props.href}
        onClick={props.onClick}
        {...shared}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      {...shared}
    >
      {inner}
    </button>
  );
}
