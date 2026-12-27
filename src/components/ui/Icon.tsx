import clsx from "clsx";

/**
 * An SVG file drawn in the current text colour, so one file serves every
 * work's colour and the hover states. Give it a size with `className`.
 */
export default function Icon({
  src,
  className,
}: {
  src: string;
  className: string;
}) {
  const mask = `url("${src}") center / 100% 100% no-repeat`;
  return (
    <span
      aria-hidden="true"
      style={{ mask, WebkitMask: mask }}
      className={clsx("inline-block shrink-0 bg-current", className)}
    />
  );
}
