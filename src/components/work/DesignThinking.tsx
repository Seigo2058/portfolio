import type { ProcessStep } from "../../data/works";
import Carousel from "../ui/Carousel";

/** The design-thinking steps, one card at a time. */
export default function DesignThinking({ steps }: { steps: ProcessStep[] }) {
  return (
    <Carousel
      label="デザインシンキングの流れ"
      pc="slide"
      buttonArea="inset-x-1 top-[54.5%] -translate-y-1/2 min-[1344px]:-inset-x-14 min-[1344px]:top-1/2"
      items={steps.map((step, i) => ({
        key: step.title,
        content: (
          <article className="flex w-full flex-col gap-6 rounded-lg border border-(--line) bg-surface p-[19px] sm:min-h-[576px] sm:gap-2.5 sm:p-[31px]">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-(--main) text-sm leading-5 font-bold text-on-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl leading-8 font-bold text-ink text-ja sm:text-2xl sm:leading-8">
                  {step.title}
                </h3>
              </div>
              <p className="pt-2 text-base leading-7 text-ink-muted text-ja">
                {step.text}
              </p>
            </div>
            <div className="relative mx-auto aspect-[550/348] w-full max-w-[550px] overflow-hidden rounded-[4px] sm:mt-auto sm:rounded-lg">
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
        ),
      }))}
    />
  );
}
