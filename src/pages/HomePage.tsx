import ContactList from "../components/ContactList";
import Affiliation from "../components/ui/Affiliation";
import { PrimaryButton, ViewWorkButton } from "../components/ui/Button";
import { WorkThumbnail } from "../components/ui/DeviceMockup";
import { Container, SplitGrid } from "../components/ui/Layout";
import Link from "../components/ui/Link";
import Reveal from "../components/ui/Reveal";
import Slideshow from "../components/ui/Slideshow";
import { TagList } from "../components/ui/Tag";
import { Heading, labelStyle } from "../components/ui/Typography";
import { heroPhotos, profile } from "../data/profile";
import { themeStyle, works, type Work } from "../data/works";
import { paths } from "../lib/router";

function Hero() {
  return (
    <section
      aria-labelledby="hero-name"
      className="relative flex flex-col gap-6 overflow-hidden pb-12 pt-16 lg:min-h-[calc(100svh-4rem)] lg:flex-row lg:items-center lg:py-20"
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
            <p className="pt-6 text-base leading-6 text-ink-muted">
              <Affiliation name={profile.affiliation} />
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
        className="mx-6 h-[350px] rounded-2xl sm:mx-10 sm:h-[480px] lg:absolute lg:inset-y-0 lg:right-0 lg:m-0 lg:h-auto lg:w-1/2 lg:rounded-none"
      />
      <Link
        href={paths.works}
        className="absolute bottom-6 left-[28.9%] hidden -translate-x-1/2 flex-col items-center gap-2 text-sm leading-5 tracking-[2.4px] text-ink-muted uppercase hover:text-ink lg:flex"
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
    { term: "Name", value: profile.nameJa, large: true },
    {
      term: "Belong to",
      value: <Affiliation name={profile.affiliation} />,
      large: true,
    },
    { term: "Job Hunting", value: profile.role, large: true },
    { term: "Skills", value: <TagList items={profile.skills} /> },
    { term: "Strength", value: profile.strengths },
  ];
  return (
    <section
      aria-labelledby="profile-title"
      className="border-t border-line bg-surface py-20 lg:py-28"
    >
      <Container>
        <SplitGrid
          className="gap-y-10"
          heading={
            <Reveal>
              <Heading level={2} size="top" id="profile-title" className="pt-4">
                自己紹介
              </Heading>
            </Reveal>
          }
        >
          <Reveal delay={1}>
            <dl>
              {rows.map((row) => (
                <div key={row.term} className="pt-8 first:pt-0 lg:pt-4">
                  <dt className={labelStyle}>{row.term}</dt>
                  <dd
                    className={`pt-4 text-base leading-9 text-ink text-ja lg:pt-2 ${row.large ? "lg:text-xl lg:leading-9" : ""}`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <PrimaryButton href={paths.aboutMe} className="mt-12">
              詳しく見る
            </PrimaryButton>
          </Reveal>
        </SplitGrid>
      </Container>
    </section>
  );
}

function WorkFeature({ work, index }: { work: Work; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const total = String(works.length).padStart(2, "0");
  return (
    <li
      style={themeStyle(work.theme)}
      className="flex items-center border-t border-line py-14 lg:py-20"
    >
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
            <p className="text-sm leading-5 font-bold tracking-[1.2px] text-(--main)">
              {number}
              <span className="text-ink-muted"> / {total}</span>
            </p>
            <Heading level={3} className="pt-4 tracking-[-0.75px]">
              {work.title}
            </Heading>
            <p className="pt-4 text-base leading-8 text-ink-muted text-ja lg:min-h-20">
              {work.summary}
            </p>
            <TagList items={work.tags} tone="theme" className="pt-6" />
            <div className="pt-7 lg:pt-[46px]">
              <ViewWorkButton />
            </div>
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
        <Reveal className="flex items-end justify-between gap-6 pb-4">
          <Heading level={2} size="top" id="works-title" className="pt-4">
            作品一覧
          </Heading>
          <p className="text-sm leading-5 tracking-[0.3px] text-ink-muted">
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
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line bg-surface py-20 lg:py-28"
    >
      <Container>
        <SplitGrid
          className="gap-y-10"
          heading={
            <Reveal>
              <Heading level={2} size="top" id="contact-title" className="pt-4">
                連絡先
              </Heading>
            </Reveal>
          }
        >
          <Reveal delay={1}>
            <ContactList />
          </Reveal>
        </SplitGrid>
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
