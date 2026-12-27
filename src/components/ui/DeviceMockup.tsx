import type { Box, Work } from "../../data/works";

/*
 * A thumbnail is two pictures exported from Figma: a background and the
 * devices in front of it (transparent, shadows included). Boxes are in the px
 * of the design canvas and turned into percentages so they scale together.
 */
function Devices({
  image,
  alt,
  canvas,
}: {
  image: { src: string; box: Box };
  alt: string;
  canvas: { width: number; height: number };
}) {
  const { src, box } = image;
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

function Background({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      className="absolute inset-0 size-full object-fill"
    />
  );
}

/** Home list thumbnail (588 × 368). */
export function WorkThumbnail({ work }: { work: Work }) {
  const { thumbnail } = work;
  return (
    <div className="relative aspect-[588/368] overflow-hidden">
      <Background src={thumbnail.background} />
      <Devices
        image={thumbnail.card}
        alt={thumbnail.alt}
        canvas={{ width: 588, height: 368 }}
      />
    </div>
  );
}

const bandCanvas = { width: 840, height: 520 };

/** Full-width band under the overview: 440px high on phones, 632px on PC. */
export function WorkBand({ work }: { work: Work }) {
  const { background, alt, band, bandSp } = work.thumbnail;
  return (
    <div className="relative flex h-[440px] items-center justify-center overflow-hidden px-6 sm:h-auto sm:py-14">
      <Background src={background} />
      {bandSp && (
        <div className="relative -mx-6 aspect-[368/264] w-[calc(100%+26px)] max-w-[368px] shrink-0 sm:hidden">
          <Devices
            image={bandSp}
            alt={alt}
            canvas={{ width: 368, height: 264 }}
          />
        </div>
      )}
      <div
        className={`relative aspect-[840/520] w-full max-w-[840px] ${bandSp ? "max-sm:hidden" : ""}`}
      >
        <Devices image={band} alt={alt} canvas={bandCanvas} />
      </div>
    </div>
  );
}
