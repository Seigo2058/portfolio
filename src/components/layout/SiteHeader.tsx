import Link from "../ui/Link";
import { Container } from "../ui/Layout";
import { paths } from "../../lib/router";
import { profile } from "../../data/profile";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-(--header-line) bg-canvas/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href={paths.home}
          className="flex items-baseline gap-3"
          aria-label={`${profile.siteName} トップページ`}
        >
          <span className="text-base font-bold tracking-wide text-ink">
            {profile.siteName}
          </span>
        </Link>
        <nav aria-label="メイン">
          <ul className="flex items-center gap-8 text-base font-medium">
            <li>
              <Link href={paths.works} variant="nav">
                Works
              </Link>
            </li>
            <li>
              <Link href={paths.aboutMe} variant="nav">
                About me
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}
