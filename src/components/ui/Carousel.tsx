import {
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import clsx from "clsx";
import chevron from "../../assets/icons/chevron.svg";
import Icon from "./Icon";

/**
 * Cards shown one at a time, moved with the side buttons or by swiping. On
 * phones the buttons sit on top of the card's left and right edges.
 *
 * - `pc="slide"`: still one card at a time. The buttons grow from 1344px, where
 *   there is room for them outside the card.
 * - `pc="grid"`: the cards are laid out side by side (`gridClass`), no buttons.
 */
export default function Carousel({
  label,
  items,
  pc,
  gridClass,
  buttonArea,
  buttonAreaStyle,
}: {
  label: string;
  items: { key: string; content: ReactNode }[];
  pc: "slide" | "grid";
  gridClass?: string;
  /** Position of the box whose vertical centre and sides hold the buttons. */
  buttonArea: string;
  buttonAreaStyle?: CSSProperties;
}) {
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
      if (!node) return;
      const step = node.scrollWidth / items.length;
      setIndex(Math.round(node.scrollLeft / step));
    }, 120);
  };

  const button = (name: string, next: number, className: string | false) => (
    <button
      type="button"
      aria-label={name}
      disabled={next < 0 || next >= items.length}
      onClick={() => show(next)}
      className={clsx(
        "pointer-events-auto flex size-8 items-center justify-center rounded-full border border-transparent bg-(--main) text-on-accent transition-colors enabled:hover:brightness-95 disabled:border-(--disabled-line) disabled:bg-(--disabled-bg)",
        className,
      )}
    >
      <Icon
        src={chevron}
        className={clsx(
          "size-6",
          pc === "slide" && "min-[1344px]:size-8",
          next < index && "rotate-180",
        )}
      />
    </button>
  );

  return (
    <div className="relative" role="group" aria-label={label}>
      <ol
        ref={track}
        onScroll={handleScroll}
        className={clsx(
          "relative flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto",
          pc === "grid" && "md:grid md:gap-6 md:overflow-visible",
          gridClass,
        )}
      >
        {items.map((item) => (
          <li
            key={item.key}
            className={clsx(
              "flex w-full shrink-0 snap-start",
              pc === "grid" && "md:w-auto",
            )}
          >
            {item.content}
          </li>
        ))}
      </ol>
      <div
        style={buttonAreaStyle}
        className={clsx(
          "pointer-events-none absolute flex items-center justify-between",
          buttonArea,
          pc === "grid" && "md:hidden",
        )}
      >
        {button("前のカード", index - 1, pc === "slide" && "min-[1344px]:size-11")}
        {button("次のカード", index + 1, pc === "slide" && "min-[1344px]:size-11")}
      </div>
    </div>
  );
}
