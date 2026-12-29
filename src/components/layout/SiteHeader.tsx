import { useEffect, useState } from "react";
import closeIcon from "../../assets/icons/close.svg";
import githubIcon from "../../assets/icons/footer-github.svg";
import menuFacebook from "../../assets/icons/menu-facebook.svg";
import menuIcon from "../../assets/icons/menu.svg";
import { profile } from "../../data/profile";
import { paths } from "../../lib/router";
import Icon from "../ui/Icon";
import { Container } from "../ui/Layout";
import Link from "../ui/Link";

const pages = [
  { label: "Works", href: paths.works },
  { label: "About me", href: paths.aboutMe },
];

const menuPages = [{ label: "Home", href: paths.home }, ...pages];

const socials = [
  { label: "Facebook", href: profile.facebook, icon: menuFacebook, size: "size-4" },
  {
    label: "GitHub",
    href: profile.github,
    icon: githubIcon,
    size: "size-[18px]",
    tracking: "tracking-[0.4px]",
  },
];

/** Start of each menu row's entrance, while the panel is still dropping. */
const rowDelay = (row: number) => ({ animationDelay: `${120 + row * 80}ms` });

/**
 * Menu panel under the header, on phones only. The rest of the screen is a
 * light veil over the page; tapping it closes the menu.
 */
function MobileMenu({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    // Keep scrolling and focus out of the page behind the menu.
    const behind = ["main", "site-footer"].map((id) =>
      document.getElementById(id),
    );
    const root = document.documentElement;
    behind.forEach((node) => node?.setAttribute("inert", ""));
    root.style.overflow = "hidden";

    const wide = window.matchMedia("(min-width: 48rem)");
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    window.addEventListener("hashchange", onClose);
    wide.addEventListener("change", onClose);
    return () => {
      behind.forEach((node) => node?.removeAttribute("inert"));
      root.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("hashchange", onClose);
      wide.removeEventListener("change", onClose);
    };
  }, [onClose]);

  return (
    <div
      id="mobile-menu"
      className="fixed inset-0 z-30 flex flex-col overflow-y-auto pt-16 md:hidden"
    >
      <div className="shrink-0 animate-menu-down border-b border-line bg-canvas motion-reduce:animate-none">
        <nav aria-label="メイン" className="px-6">
          <ul>
            {menuPages.map((page, row) => (
              <li
                key={page.label}
                className="animate-menu-item motion-reduce:animate-none"
                style={rowDelay(row)}
              >
                <Link
                  href={page.href}
                  onClick={onClose}
                  className="flex justify-end py-2 text-[32px] leading-10 font-bold tracking-[-1px] text-ink transition-colors hover:text-accent"
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul
          className="flex animate-menu-item justify-end gap-3.5 px-6 pt-4 pb-6 motion-reduce:animate-none"
          style={rowDelay(menuPages.length)}
        >
          {socials.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                external
                className={`flex items-center gap-2 text-sm leading-6 font-bold text-ink-muted transition-colors hover:text-ink ${item.tracking ?? ""}`}
              >
                <Icon src={item.icon} className={item.size} />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="flex-1 bg-surface/50 backdrop-blur-[2px]"
      />
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [close] = useState(() => () => setOpen(false));

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b ${open ? "border-transparent bg-canvas" : "border-line bg-canvas/85 backdrop-blur-md"}`}
      >
        <Container className="flex h-[63px] items-center justify-between max-md:pr-3">
          <Link
            href={paths.home}
            onClick={close}
            aria-label={`${profile.siteName} トップページ`}
            className="text-base leading-6 font-bold tracking-[0.4px] text-ink"
          >
            {profile.siteName}
          </Link>
          <nav aria-label="メイン" className="hidden md:block">
            <ul className="flex items-center gap-8 text-base leading-5">
              {pages.map((page) => (
                <li key={page.label}>
                  <Link
                    href={page.href}
                    className="text-ink transition-colors hover:text-accent"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="flex size-11 items-center justify-center text-ink md:hidden"
          >
            <Icon src={open ? closeIcon : menuIcon} className="size-6" />
          </button>
        </Container>
      </header>
      {open && <MobileMenu onClose={close} />}
    </>
  );
}
