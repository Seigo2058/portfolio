import contactArrow from "../assets/icons/contact-arrow.svg";
import contactFacebook from "../assets/icons/contact-facebook.svg";
import contactGithub from "../assets/icons/contact-github.svg";
import contactMail from "../assets/icons/contact-mail.svg";
import { profile } from "../data/profile";
import Icon from "./ui/Icon";
import Link from "./ui/Link";
import { labelStyle } from "./ui/Typography";

const items = [
  {
    label: "GitHub",
    value: profile.github.replace("https://", ""),
    href: profile.github,
    icon: contactGithub,
    external: true,
  },
  {
    label: "Gmail",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: contactMail,
    external: false,
    tight: true,
  },
  {
    label: "Facebook",
    value: profile.nameEn,
    href: profile.facebook,
    icon: contactFacebook,
    external: true,
  },
];

/** Contact links, shared by the home and About pages. */
export default function ContactList() {
  return (
    <ul className="border-t border-line">
      {items.map((item) => (
        <li key={item.label} className="border-b border-line">
          <Link
            href={item.href}
            external={item.external}
            className="group flex min-h-[107px] items-center gap-5 py-6 sm:gap-8"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent">
              <Icon src={item.icon} className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className={`block ${labelStyle}`}>{item.label}</span>
              <span
                className={`block break-all pt-1 text-base leading-7 text-ink transition-colors group-hover:text-accent ${item.tight ? "max-sm:tracking-[-0.03em]" : ""}`}
              >
                {item.value}
              </span>
            </span>
            <Icon
              src={contactArrow}
              className="size-5 text-ink-muted transition-transform duration-300 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
