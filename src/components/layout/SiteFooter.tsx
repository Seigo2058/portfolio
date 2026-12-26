import Link from '../ui/Link'
import githubIcon from '../../assets/icons/footer-github.svg'
import mailIcon from '../../assets/icons/footer-mail.svg'
import { Container } from '../ui/Layout'
import { profile } from '../../data/profile'

export default function SiteFooter() {
  return (
    <footer className="border-t border-(--footer-line) bg-canvas">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-bold tracking-wide text-ink">
          {profile.nameJa}
          <span className="ml-3 font-medium tracking-wider text-ink-muted">{profile.nameEn}</span>
        </p>
        <ul className="flex items-center gap-6 text-sm">
          <li>
            <Link href={profile.github} external variant="nav" className="inline-flex items-center gap-2">
              <img src={githubIcon} alt="" />
              GitHub
            </Link>
          </li>
          <li>
            <Link href={`mailto:${profile.email}`} variant="nav" className="inline-flex items-center gap-2">
              <img src={mailIcon} alt="" />
              Mail
            </Link>
          </li>
        </ul>
      </Container>
      <Container className="pb-8">
        <p className="text-sm text-ink-muted">© {profile.nameEn}</p>
      </Container>
    </footer>
  )
}
