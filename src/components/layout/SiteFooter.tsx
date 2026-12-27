import facebookIcon from "../../assets/icons/footer-facebook.svg";
import githubIcon from "../../assets/icons/footer-github.svg";
import { profile } from "../../data/profile";
import Icon from "../ui/Icon";
import { Container } from "../ui/Layout";
import Link from "../ui/Link";

const links = [
  { label: "GitHub", href: profile.github, icon: githubIcon },
  { label: "Facebook", href: profile.facebook, icon: facebookIcon },
];

export default function SiteFooter() {
  return (
    <footer
      id="site-footer"
      className="border-t border-line bg-canvas text-sm leading-5 tracking-[0.3px] text-ink-muted"
    >
      <Container className="flex h-[99px] items-center justify-between gap-2">
        <p className="min-[390px]:whitespace-nowrap">@{profile.nameEn}</p>
        <ul className="flex items-center gap-5 min-[390px]:gap-6">
          {links.map((link) => (
            <li key={link.label} className="flex">
              <Link
                href={link.href}
                external
                variant="nav"
                className="inline-flex items-center gap-1.5"
              >
                <Icon src={link.icon} className="size-4" />
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
