import { useRef, useState } from "react";
import clsx from "clsx";
import chevron from "../../assets/icons/chevron-white.svg";
import type { ProcessStep } from "../../data/works";

/** One card at a time, moved with the side buttons or by swiping. */
export default function DesignThinking({ steps }: { steps: ProcessStep[] }) {
  const track = useRef<HTMLOListElement>(null);
  const [index, setIndex] = useState(0);
  const settle = useRef<number>(undefined);

  const show = (next: number) => {
    const node = track.current;
    const card = node?.children[next] as HTMLElement | undefined;
    if (!node || !card) return;
    setIndex(next);
    node.scrollTo({ left: card.offsetLeft - node.offsetLeft });
  };

  // Read the position once a swipe or button scroll has come to rest, so a
  // quick second click isn't based on a half-finished scroll.
  const handleScroll = () => {
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      const node = track.current;
      if (node) setIndex(Math.round(node.scrollLeft / node.clientWidth));
    }, 120);
  };

  const button = (label: string, next: number, className: string) => {
    const disabled = next < 0 || next >= steps.length;
    return (
      <button
        type="button"
        aria-label={label}
        disabled={disabled}
        onClick={() => show(next)}
        className={clsx(
          "flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors",
          disabled
            ? "border-(--line) bg-[#f8ebdd]"
            : "border-transparent bg-(--main) hover:brightness-95",
          className,
        )}
      >
        <img
          src={chevron}
          alt=""
          className={next < index ? "rotate-180" : undefined}
        />
      </button>
    );
  };

  return (
    <div className="grid grid-cols-2 items-center gap-3 lg:-mx-14 lg:flex">
      {button("前のカード", index - 1, "order-2 justify-self-end lg:order-1")}
      <ol
        ref={track}
        onScroll={handleScroll}
        aria-label="デザインシンキングの流れ"
        className="order-1 col-span-2 flex min-w-0 flex-1 snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] lg:order-2 motion-reduce:scroll-auto"
      >
        {steps.map((step, i) => (
          <li key={step.title} className="flex w-full shrink-0 snap-start">
            <article className="flex sm:min-h-[36rem] w-full flex-col rounded-lg border border-(--line) bg-surface p-5 sm:p-8">
              <div className="flex items-center gap-2">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-(--main) text-sm font-bold text-on-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-bold leading-8 text-ink text-ja sm:text-2xl">
                  {step.title}
                </h3>
              </div>
              <p className="pb-6 pt-2 text-base leading-[1.875] text-[#545954] text-ja">
                {step.text}
              </p>
              <div className="relative mx-auto mt-auto aspect-[550/348] w-full max-w-[550px] overflow-hidden rounded-lg">
                <img
                  src={step.image.src}
                  alt={step.image.alt}
                  loading="lazy"
                  className="absolute max-w-none"
                  style={{
                    width: `${step.image.crop.width}%`,
                    height: `${step.image.crop.height}%`,
                    left: `${step.image.crop.left}%`,
                    top: `${step.image.crop.top}%`,
                  }}
                />
              </div>
            </article>
          </li>
        ))}
      </ol>
      {button("次のカード", index + 1, "order-3 justify-self-start")}
    </div>
  );
}
