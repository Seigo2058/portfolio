import clsx from "clsx";
import arrowRight from "../../assets/icons/arrow-right.svg";
import buttonChevron from "../../assets/icons/button-chevron.svg";
import chevron from "../../assets/icons/chevron.svg";
import githubIcon from "../../assets/icons/github.svg";
import siteArrow from "../../assets/icons/site-arrow.svg";
import Icon from "./Icon";
import Link, { type LinkProps } from "./Link";

const base =
  "inline-flex h-11 shrink-0 items-center justify-center rounded-full border text-sm leading-5 font-bold tracking-[0.4px] whitespace-nowrap transition-colors duration-200";

type ButtonProps = Omit<LinkProps, "variant">;

/** Filled green button. */
export function PrimaryButton({ className, children, ...rest }: ButtonProps) {
  return (
    <Link
      {...rest}
      className={clsx(
        base,
        "group gap-2 border-transparent bg-accent px-[23px] text-on-accent hover:bg-accent-strong",
        className,
      )}
    >
      {children}
      <Icon
        src={arrowRight}
        className="size-3.5 transition-transform duration-300 ease-calm group-hover:translate-x-0.5"
      />
    </Link>
  );
}

const viewWork =
  "gap-3 border-(--main,var(--color-accent)) bg-surface pl-6 pr-[22px] text-(--main,var(--color-accent))";

/**
 * "作品を見る" in the work's `--main` colour, or green outside a work. Without
 * an `href` it is only the look, for use inside a card that is itself a link
 * (the card needs the `group` class).
 */
export function ViewWorkButton({ href }: { href?: string }) {
  const content = (
    <>
      作品を見る
      <Icon src={buttonChevron} className="h-5 w-1.5" />
    </>
  );
  if (href === undefined)
    return (
      <span
        className={clsx(
          base,
          viewWork,
          "group-hover:bg-(--main) group-hover:text-on-accent",
        )}
      >
        {content}
      </span>
    );
  return (
    <Link
      href={href}
      className={clsx(
        base,
        viewWork,
        "hover:bg-(--main,var(--color-accent)) hover:text-on-accent",
      )}
    >
      {content}
    </Link>
  );
}

export function SiteButton({ href }: { href: string }) {
  return (
    <Link
      href={href}
      external
      className={clsx(
        base,
        "w-[142px] gap-2 border-(--main) text-(--main) hover:bg-(--main) hover:text-on-accent",
      )}
    >
      サイトを見る
      <Icon src={siteArrow} className="size-4" />
    </Link>
  );
}

export function GithubButton({ href }: { href: string }) {
  return (
    <Link
      href={href}
      external
      className={clsx(
        base,
        "w-28 gap-2 border-ink text-ink hover:bg-ink hover:text-on-accent",
      )}
    >
      <Icon src={githubIcon} className="size-[18px]" />
      GitHub
    </Link>
  );
}

export function BackButton({
  href,
  className,
}: {
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        base,
        "w-[150px] gap-2 border-(--border) bg-surface pr-2 text-ink hover:bg-(--border) hover:text-on-accent",
        className,
      )}
    >
      <Icon src={chevron} className="size-5 rotate-180" />
      一覧に戻る
    </Link>
  );
}
