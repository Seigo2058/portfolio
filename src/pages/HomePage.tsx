import arrowRight from "../assets/icons/arrow-right.svg";
import arrowRightInk from "../assets/icons/arrow-right-ink.svg";
import contactArrow from "../assets/icons/contact-arrow.svg";
import contactGithub from "../assets/icons/contact-github.svg";
import contactMail from "../assets/icons/contact-mail.svg";
import Button from "../components/ui/Button";
import { WorkThumbnail } from "../components/ui/DeviceMockup";
import Link from "../components/ui/Link";
import Reveal from "../components/ui/Reveal";
import Slideshow from "../components/ui/Slideshow";
import { TagList } from "../components/ui/Tag";
import { Heading } from "../components/ui/Typography";
import { Container } from "../components/ui/Layout";
import { heroPhotos, profile } from "../data/profile";
import { works, type Work } from "../data/works";
import { paths } from "../lib/router";

function Hero() {
  return (
    <section
      aria-labelledby="hero-name"
      className="relative flex min-h-[calc(100svh-4rem)] overflow-hidden flex-col justify-center gap-12 py-20 lg:flex-row lg:items-center"
    >
      <Container>
        <div className="lg:w-1/2 lg:pr-12">
          <Reveal>
            <Heading level={1} size="display" id="hero-name">
              {profile.siteName.split(" ").map((word) => (
                <span key={word} className="block">
                  {word}
                </span>
              ))}
            </Heading>
            <p className="mt-6 text-base leading-[1.42] text-ink-muted">
              {profile.affiliation}
              <br />
              {profile.laboratory}
            </p>
          </Reveal>
        </div>
      </Container>
      {/* Phones: below the name. lg+: fills the right half of the first view. */}
      <Slideshow
        slides={heroPhotos}
        label={`${profile.nameJa}の写真`}
        className="mx-6 aspect-[4/3] rounded-3xl sm:mx-10 lg:absolute lg:inset-y-0 lg:right-0 lg:m-0 lg:aspect-auto lg:w-[calc(50%+3rem)] lg:rounded-none"
      />
      <Link
        href={paths.works}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:left-[28.7%] flex-col items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-ink-muted hover:text-ink sm:flex"
      >
        Scroll
        <span
          aria-hidden="true"
          className="relative h-10 w-px overflow-hidden bg-line-strong"
        >
          <span className="absolute inset-0 animate-scroll-line bg-accent motion-reduce:hidden" />
        </span>
      </Link>
    </section>
  );
}

function Profile() {
  const rows = [
    { term: "Name", value: profile.nameJa },
    { term: "Belong to", value: profile.affiliation },
    { term: "Job Hunting", value: profile.role },
    { term: "Skills", value: <TagList items={profile.skills} /> },
    { term: "Strength", value: profile.catchcopy },
  ];
  return (
    <section
      aria-labelledby="profile-title"
      className="border-t border-line bg-surface py-20 lg:py-28"
    >
      <Container>
        <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4 lg:pt-4">
            <Heading level={2} size="xl" id="profile-title">
              自己紹介
            </Heading>
          </Reveal>
          <Reveal delay={1} className="lg:col-span-8">
            <dl>
              {rows.map((row) => (
                <div key={row.term} className="pt-8 first:pt-0">
                  <dt className="text-sm font-semibold uppercase tracking-[0.17em] text-ink-muted">
                    {row.term}
                  </dt>
                  <dd className="pt-4 text-base leading-9 text-ink text-ja">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <Button
              href={paths.aboutMe}
              size="lg"
              trailingIcon={arrowRight}
              className="mt-12"
            >
              About me
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function WorkFeature({ work, index }: { work: Work; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const total = String(works.length).padStart(2, "0");
  return (
    <li className="flex items-center border-t border-line py-14 lg:min-h-[40rem] lg:py-20">
      <Reveal className="w-full">
        <Link
          href={paths.work(work.slug)}
          className="group grid gap-6 lg:grid-cols-2 lg:items-center"
        >
          <div className="overflow-hidden">
            <div className="transition-transform duration-700 ease-calm group-hover:scale-[1.015]">
              <WorkThumbnail work={work} />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.1em] text-accent">
              {number}
              <span className="text-ink-muted"> / {total}</span>
            </p>
            <h3 className="pt-4 text-2xl font-bold leading-[1.29] text-ink transition-colors text-ja group-hover:text-accent sm:text-[2rem]">
              {work.title}
            </h3>
            <p className="pt-4 text-base leading-8 text-ink-muted text-ja lg:min-h-20">
              {work.summary}
            </p>
            <TagList items={work.tags} tone="accent" className="pt-6" />
            <span className="flex items-center gap-4 pt-10 text-sm font-medium text-accent">
              <span className="border-b border-transparent group-hover:border-current">
                作品を見る
              </span>
              <span className="flex size-10 items-center justify-center rounded-full border border-accent/30 transition-colors duration-300 group-hover:bg-accent">
                <img
                  src={arrowRightInk}
                  alt=""
                  className="group-hover:brightness-0 group-hover:invert"
                />
              </span>
            </span>
          </div>
        </Link>
      </Reveal>
    </li>
  );
}

function Works() {
  return (
    <section id="works" aria-labelledby="works-title" className="pt-20 lg:pt-28">
      <Container>
        <Reveal className="flex items-end justify-between gap-6">
          <Heading level={2} size="xl" id="works-title">
            作品一覧
          </Heading>
          <p className="text-sm font-medium text-ink-muted">
            {works.length} projects
          </p>
        </Reveal>
        <ol className="pt-10">
          {works.map((work, index) => (
            <WorkFeature key={work.slug} work={work} index={index} />
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Contact() {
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
    },
  ];
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line bg-surface py-20 lg:py-28"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Heading level={2} size="xl" id="contact-title">
              連絡先
            </Heading>
          </Reveal>
          <Reveal delay={1} className="lg:col-span-8">
            <ul className="divide-y divide-line border-y border-line">
              {items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    external={item.external}
                    className="group flex items-center gap-5 py-7 sm:gap-8"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent">
                      <img
                        src={item.icon}
                        alt=""
                        className="group-hover:brightness-0 group-hover:invert"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold uppercase tracking-[0.17em] text-ink-muted">
                        {item.label}
                      </span>
                      <span className="mt-1 block break-all text-base font-medium leading-7 text-ink transition-colors group-hover:text-accent">
                        {item.value}
                      </span>
                    </span>
                    <img
                      src={contactArrow}
                      alt=""
                      className="shrink-0 transition-transform duration-300 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Profile />
      <Works />
      <Contact />
    </>
  );
}
