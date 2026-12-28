import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import type { ScreenVideo } from "../../data/works";

/**
 * A screen recording that plays by itself, muted and looping, with no player
 * controls. A click stops it and another click starts it again.
 */
export default function FeatureVideo({
  video,
  title,
  className,
}: {
  video: ScreenVideo;
  title: string;
  className?: string;
}) {
  const player = useRef<HTMLVideoElement>(null);
  const flash = useRef<number>(undefined);
  const [playing, setPlaying] = useState(true);
  /** Show the pause mark for a moment after starting again. */
  const [resumed, setResumed] = useState(false);

  useEffect(() => {
    const node = player.current;
    // Show the play mark if the browser doesn't allow autoplay.
    node?.play().catch(() => setPlaying(!node.paused));
    return () => window.clearTimeout(flash.current);
  }, []);

  const toggle = () => {
    const node = player.current;
    if (!node) return;
    window.clearTimeout(flash.current);
    if (node.paused) {
      void node.play();
      setResumed(true);
      flash.current = window.setTimeout(() => setResumed(false), 900);
    } else {
      node.pause();
      setResumed(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${title}を${playing ? "停止" : "再生"}`}
      className={clsx(
        "relative block aspect-[720/1566] w-full cursor-pointer overflow-hidden rounded-lg [--ratio:720/1566]",
        className,
      )}
    >
      <video
        ref={player}
        src={video.src}
        poster={video.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      {/* Stays while stopped; fades out shortly after starting again. */}
      <span
        aria-hidden="true"
        className={clsx(
          "absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-white transition-opacity duration-300",
          playing && !resumed ? "opacity-0" : "opacity-100",
        )}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-7">
          {playing ? (
            <path d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z" />
          ) : (
            <path d="M8 5v14l11-7z" />
          )}
        </svg>
      </span>
    </button>
  );
}
