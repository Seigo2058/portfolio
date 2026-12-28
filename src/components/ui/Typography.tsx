import type { ReactNode } from "react";
import clsx from "clsx";

type HeadingProps = {
  level: 1 | 2 | 3;
  size?: "display" | "displayCompact" | "name" | "top" | "section";
  className?: string;
  id?: string;
  children: ReactNode;
};

/** Phone size first, PC size from `lg`. Line heights are multiples of 4px. */
const headingSizes = {
  display:
    "text-[48px] leading-[60px] tracking-[-1.8px] lg:text-[72px] lg:leading-[88px]",
  /** Work titles too long for one line at full size. */
  displayCompact:
    "text-[48px] leading-[60px] tracking-[-1.8px] lg:text-[60px] lg:leading-[88px]",
  name: "text-[36px] leading-[48px] tracking-[-1.8px] lg:text-[48px] lg:leading-[56px] lg:tracking-[0.6px]",
  top: "text-[30px] leading-[40px] tracking-[-1.2px] lg:text-[48px] lg:leading-[64px]",
  section: "text-[24px] leading-[32px] lg:text-[32px] lg:leading-[40px]",
};

export function Heading({
  level,
  size = "section",
  className,
  id,
  children,
}: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      id={id}
      className={clsx(
        "font-bold text-ink text-ja-heading",
        headingSizes[size],
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Running text: 16px on 36px lines. */
export function Text({ children }: { children: ReactNode }) {
  return <p className="text-base leading-9 text-ink text-ja">{children}</p>;
}

/** Small bold label in spaced capitals. */
export const labelStyle =
  "text-sm leading-5 font-bold tracking-[1.2px] text-ink-muted uppercase";
