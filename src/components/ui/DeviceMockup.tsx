import clsx from "clsx";
import iphoneFrame from "../../assets/device/iphone-frame.webp";
import iphoneLens from "../../assets/device/iphone-lens.svg";
import macbookBottom from "../../assets/device/macbook-bottom.svg";
import macbookShadow from "../../assets/device/macbook-shadow.svg";
import type { ImageSlot, Thumbnail, Work } from "../../data/works";

/*
 * All geometry is written in the px of the design canvas and converted to
 * container units, so a mockup scales with whatever width it is given.
 */
type PhoneSpec = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type PhoneLayout = {
  canvas: { width: number; height: number };
  phones: PhoneSpec[];
  radius: number;
  screenRadius: number;
  shadow: [number, number];
  island: { width: number; height: number; top: number };
};

/** Three-phone arrangements: the home list thumbnail and the work page band. */
const phoneLayouts: Record<string, PhoneLayout> = {
  "allerqual-card": {
    canvas: { width: 588, height: 369 },
    phones: [
      { x: 97, y: 68.33, width: 114, height: 233.34 },
      { x: 235.59, y: 58.1, width: 124, height: 253.81 },
      { x: 384.17, y: 76.5, width: 106, height: 217 },
    ],
    radius: 35,
    screenRadius: 10.5,
    shadow: [14, 14],
    island: { width: 56, height: 16.8, top: 14 },
  },
  "patto-tsugaku-card": {
    canvas: { width: 588, height: 369 },
    phones: [
      { x: 97.5, y: 66.33, width: 115.46, height: 236.34 },
      { x: 229.22, y: 49.13, width: 132.27, height: 270.73 },
      { x: 377.75, y: 69.1, width: 112.75, height: 230.79 },
    ],
    radius: 27.1,
    screenRadius: 8.13,
    shadow: [10.84, 10.84],
    island: { width: 43.37, height: 13.01, top: 10.84 },
  },
  band: {
    canvas: { width: 840, height: 520 },
    phones: [
      { x: 0, y: 42, width: 213, height: 436 },
      { x: 300.5, y: 10, width: 244, height: 500 },
      { x: 632, y: 47, width: 208, height: 426 },
    ],
    radius: 50,
    screenRadius: 15,
    shadow: [20, 20],
    island: { width: 80, height: 24, top: 20 },
  },
};

function Phones({
  screens,
  layout,
}: {
  screens: ImageSlot[];
  layout: PhoneLayout;
}) {
  const { canvas, island } = layout;
  const unit = (px: number) => `${(px / canvas.width) * 100}cqw`;
  return (
    <>
      {screens.map((screen, i) => {
        const phone = layout.phones[i];
        return (
          <div
            key={screen.src}
            className="absolute"
            style={{
              left: unit(phone.x),
              top: unit(phone.y),
              width: unit(phone.width),
              height: unit(phone.height),
            }}
          >
            <div
              className="absolute inset-x-[1%] inset-y-0 bg-black"
              style={{
                borderRadius: unit(layout.radius),
                boxShadow: `0 ${unit(layout.shadow[0])} ${unit(layout.shadow[1])} rgb(0 0 0 / 0.15)`,
              }}
            />
            <div className="absolute inset-[1.94%_4.49%_1.65%_4.34%]">
              <img
                src={screen.src}
                alt={screen.alt}
                loading="lazy"
                className="absolute inset-0 size-full object-cover"
                style={{ borderRadius: unit(layout.screenRadius) }}
              />
            </div>
            <img
              src={iphoneFrame}
              alt=""
              className="pointer-events-none absolute inset-0 size-full object-cover"
            />
            <div
              className="absolute left-1/2 -translate-x-1/2"
              style={{
                top: unit(island.top),
                width: unit(island.width),
                height: unit(island.height),
              }}
            >
              <div className="absolute inset-0 rounded-full bg-black" />
              <div className="absolute inset-[23.53%_6.96%_26.47%_78.26%]">
                <div className="absolute inset-[0_-25.37%_-25%_-25.37%]">
                  <img
                    src={iphoneLens}
                    alt=""
                    className="block size-full max-w-none"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

/** MacBook Air frame (840 × 482.5) holding one screenshot. */
function MacBook({
  screen,
  background,
  className,
}: {
  screen: ImageSlot;
  background?: string;
  className?: string;
}) {
  return (
    <div className={clsx("@container absolute aspect-[840/482.5]", className)}>
      <div className="absolute inset-[98.27%_5.06%_0_5.16%]">
        <div className="absolute inset-[-440%_-4.86%]">
          <img src={macbookShadow} alt="" className="block size-full max-w-none" />
        </div>
      </div>
      <div className="absolute inset-[0_9.33%_4.32%_9.72%] rounded-[2.78cqw_2.78cqw_0.4cqw_0.4cqw] border-[0.2cqw] border-[#4a5568] bg-[#1a202c]" />
      <div className="absolute inset-[0.86%_9.82%_7.94%_10.22%] rounded-t-[2.18cqw] bg-black" />
      <div className="absolute inset-[5.7%_12.2%_11.74%_12.3%]">
        <img
          src={screen.src}
          alt={screen.alt}
          loading="lazy"
          className={clsx(
            "absolute inset-0 size-full",
            background ? "object-contain" : "object-cover",
          )}
          style={{ background }}
        />
      </div>
      <p
        aria-hidden="true"
        className="absolute inset-[92.23%_45.99%_5.7%_46.03%] whitespace-nowrap text-center text-[1.29cqw] font-semibold leading-[0.9] text-[#a0aec0]"
      >
        Macbook Air
      </p>
      <div className="absolute inset-[94.99%_0_1.9%_0]">
        <img src={macbookBottom} alt="" className="absolute inset-0 block size-full max-w-none" />
      </div>
    </div>
  );
}

const gradient = (work: Work) =>
  `linear-gradient(${work.theme.light}, ${work.theme.main})`;

/** Home list thumbnail (588 × 369). */
export function WorkThumbnail({ work }: { work: Work }) {
  const thumbnail: Thumbnail = work.thumbnail;
  return (
    <div
      className="@container relative aspect-[588/369] overflow-hidden"
      style={{ background: gradient(work) }}
    >
      {thumbnail.kind === "phones" ? (
        <Phones
          screens={thumbnail.screens}
          layout={phoneLayouts[`${work.slug}-card`]}
        />
      ) : (
        <MacBook {...thumbnail} className="left-[13.04%] top-[16.14%] w-[74%]" />
      )}
    </div>
  );
}

/** Full-width band under the overview on a work page. */
export function WorkBand({ work }: { work: Work }) {
  const thumbnail: Thumbnail = work.thumbnail;
  return (
    <div
      className="overflow-hidden px-6 py-10 sm:py-14"
      style={{ background: gradient(work) }}
    >
      <div className="@container relative mx-auto aspect-[840/520] max-w-[840px]">
        {thumbnail.kind === "phones" ? (
          <Phones screens={thumbnail.screens} layout={phoneLayouts.band} />
        ) : (
          <MacBook {...thumbnail} className="left-0 top-[3.6%] w-full" />
        )}
      </div>
    </div>
  );
}
