import { ReactNode, CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  delay?: number; // ms
  as?: "div" | "section" | "article" | "li" | "ul" | "header";
  className?: string;
  style?: CSSProperties;
}

/**
 * Fade-up reveal triggered by Intersection Observer.
 * Uses opacity + transform only. Respects prefers-reduced-motion via the hook.
 */
const Reveal = ({ children, delay = 0, as: Tag = "div", className, style }: RevealProps) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <Tag
      ref={ref as never}
      className={cn(
        "transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none motion-reduce:transform-none",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        className
      )}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms", ...style }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;