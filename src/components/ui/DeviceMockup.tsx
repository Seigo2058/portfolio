import clsx from "clsx";
import type { Box, Work } from "../../data/works";

/*
 * A thumbnail is two pictures exported from Figma: a background and the
 * devices in front of it (transparent, shadows included). Boxes are in the px
 * of the design canvas and turned into percentages so they scale together.
 */
function Devices({
  src,
  alt,
  box,
  canvas,
}: {
  src: string;
  alt: string;
  box: Box;
  canvas: { width: number; height: number };
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="absolute max-w-none"
      style={{
        left: `${(box.x / canvas.width) * 100}%`,
        top: `${(box.y / canvas.height) * 100}%`,
        width: `${(box.width / canvas.width) * 100}%`,
        height: `${(box.height / canvas.height) * 100}%`,
      }}
    />
  );
}

function Background({ src, className }: { src: string; className: string }) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      className={clsx("absolute inset-0 size-full", className)}
    />
  );
}

/** Home list thumbnail (588 × 369). */
export function WorkThumbnail({ work }: { work: Work }) {
  const { thumbnail } = work;
  return (
    <div className="relative aspect-[588/369] overflow-hidden">
      <Background src={thumbnail.background} className="object-fill" />
      <Devices
        src={thumbnail.card.src}
        alt={thumbnail.alt}
        box={thumbnail.card.box}
        canvas={{ width: 588, height: 369 }}
      />
    </div>
  );
}

/** Full-width band under the overview on a work page. */
export function WorkBand({ work }: { work: Work }) {
  const { thumbnail } = work;
  return (
    <div className="relative overflow-hidden px-6 py-10 sm:py-14">
      <Background src={thumbnail.background} className="object-fill" />
      <div className="relative mx-auto aspect-[840/520] max-w-[840px]">
        <Devices
          src={thumbnail.band.src}
          alt={thumbnail.alt}
          box={thumbnail.band.box}
          canvas={{ width: 840, height: 520 }}
        />
      </div>
    </div>
  );
}
