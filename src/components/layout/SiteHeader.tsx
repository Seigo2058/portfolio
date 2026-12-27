import { useEffect, useState } from "react";
import closeIcon from "../../assets/icons/close.svg";
import githubIcon from "../../assets/icons/footer-github.svg";
import menuChevron from "../../assets/icons/menu-chevron.svg";
import menuFacebook from "../../assets/icons/menu-facebook.svg";
import menuIcon from "../../assets/icons/menu.svg";
import { profile } from "../../data/profile";
import { paths } from "../../lib/router";
import Icon from "../ui/Icon";
import { Container } from "../ui/Layout";
import Link from "../ui/Link";

const pages = [
  { label: "Works", caption: "作品一覧", href: paths.works },
  { label: "About me", caption: "自己紹介・経歴", href: paths.aboutMe },
];

const socials = [
  { label: "GitHub", href: profile.github, icon: githubIcon, tone: "text-ink-muted" },
  { label: "Facebook", href: profile.facebook, icon: menuFacebook, tone: "text-ink" },
];

/** Full-screen menu under the header, on phones only. */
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
      className="fixed inset-0 z-30 flex animate-menu-in flex-col overflow-y-auto bg-canvas pt-16 md:hidden"
    >
      <nav aria-label="メイン" className="px-6 pt-4">
        <ul>
          {pages.map((page) => (
            <li key={page.label} className="border-b border-[#e6e8e6]">
              <Link
                href={page.href}
                onClick={onClose}
                className="flex min-h-[107px] items-center justify-between py-5"
              >
                <span>
                  <span className="block text-[32px] leading-10 font-bold text-ink">
                    {page.label}
                  </span>
                  <span className="block pt-2 text-[13px] leading-5 text-ink-muted">
                    {page.caption}
                  </span>
                </span>
                <Icon src={menuChevron} className="size-6 text-accent" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="mt-auto grid grid-cols-2 gap-3.5 px-6 pb-10 pt-10">
        {socials.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              external
              className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#d9ddd9] bg-surface text-sm leading-5 font-bold text-ink transition-colors hover:border-ink"
            >
              <Icon src={item.icon} className={`size-4 ${item.tone}`} />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [close] = useState(() => () => setOpen(false));

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-(--header-line) bg-canvas/85 backdrop-blur-md">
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
