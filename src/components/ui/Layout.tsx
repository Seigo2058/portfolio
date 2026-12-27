import type { ReactNode } from "react";
import clsx from "clsx";

/** 1200px of content at most, with 24px sides on phones. */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx("mx-auto w-full max-w-7xl px-6 sm:px-10", className)}
    >
      {children}
    </div>
  );
}

/**
 * Heading on the left and body on the right from `lg` (384 + 24 + 792px),
 * stacked below that.
 */
export function SplitGrid({
  heading,
  children,
  className = "gap-y-8",
}: {
  heading: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("grid gap-x-6 lg:grid-cols-12", className)}>
      <div className="lg:col-span-4">{heading}</div>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </div>
  );
}
