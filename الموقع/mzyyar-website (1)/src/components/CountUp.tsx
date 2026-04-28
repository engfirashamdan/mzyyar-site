import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/useReveal";

interface CountUpProps {
  /** Numeric portion (e.g. 350, 6, 99.5) */
  end: number;
  /** Optional prefix like "$" */
  prefix?: string;
  /** Optional suffix like "+", "%", " years" */
  suffix?: string;
  /** Animation duration in ms (default 1700) */
  duration?: number;
  /** Decimals (default 0) */
  decimals?: number;
  className?: string;
}

/**
 * Animated number counter starting when in viewport.
 * Honors prefers-reduced-motion.
 */
const CountUp = ({
  end,
  prefix = "",
  suffix = "",
  duration = 1700,
  decimals = 0,
  className,
}: CountUpProps) => {
  const { ref, visible } = useReveal<HTMLSpanElement>({
    threshold: 0.4,
    rootMargin: "0px 0px -40px 0px",
  });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(end);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(end * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setValue(end);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, end, duration]);

  const display = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return (
    <span ref={ref}  className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

export default CountUp;

/**
 * Helper: parse strings like "350+", "99.5%", "6", "10 years" into props.
 */
export function parseStat(value: string): { end: number; prefix: string; suffix: string; decimals: number } {
  const match = value.match(/^([^\d.-]*)([\d.,]+)(.*)$/);
  if (!match) return { end: 0, prefix: "", suffix: value, decimals: 0 };
  const prefix = match[1] ?? "";
  const numStr = (match[2] ?? "").replace(/,/g, "");
  const suffix = match[3] ?? "";
  const end = parseFloat(numStr) || 0;
  const decimals = numStr.includes(".") ? (numStr.split(".")[1]?.length ?? 0) : 0;
  return { end, prefix, suffix, decimals };
}