import { useState, type ReactNode } from "react";
import clsx from "clsx";
import arrowRight from "../assets/icons/arrow-right.svg";
import githubIcon from "../assets/icons/about-github.svg";
import mailIcon from "../assets/icons/about-mail.svg";
import Button from "../components/ui/Button";
import Link from "../components/ui/Link";
import Reveal from "../components/ui/Reveal";
import { TagList } from "../components/ui/Tag";
import { Heading, Text } from "../components/ui/Typography";
import { Container } from "../components/ui/Layout";
import {
  aboutPhoto,
  aboutProfile,
  profile,
  timeline,
  type TimelineTag,
} from "../data/profile";
import { paths } from "../lib/router";

/** Calm tones built around the deep-green accent. */
const tagStyles: Record<TimelineTag, { chip: string; dot: string }> = {
  大学: { chip: "bg-[#e6eee9] text-[#153d2e]", dot: "bg-[#1f5641]" },
  学外: { chip: "bg-[#e9efe0] text-[#3f5220]", dot: "bg-[#5f7a34]" },
  プロジェクト: { chip: "bg-[#e0eeee] text-[#1d4d4f]", dot: "bg-[#2f7478]" },
  イベント: { chip: "bg-[#f1ecdc] text-[#625019]", dot: "bg-[#a08a3a]" },
  海外: { chip: "bg-[#e3ebf0] text-[#2c4a5f]", dot: "bg-[#4a7189]" },
  インターン: { chip: "bg-[#ece8e2] text-[#5a4a38]", dot: "bg-[#8a755b]" },
};

function Block({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="border-t border-line py-16 lg:py-20"
    >
      <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Heading level={2} size="lg" id={id} className="lg:pt-3">
            {title}
          </Heading>
        </Reveal>
        <Reveal delay={1} className="lg:col-span-8">
          {children}
        </Reveal>
      </div>
    </section>
  );
}

function Timeline() {
  const [order, setOrder] = useState<"desc" | "asc">("desc");
  const items = order === "asc" ? timeline : [...timeline].reverse();

  const pill = (active: boolean) =>
    clsx(
      "h-8 rounded-full px-4 text-sm font-medium transition-colors",
      active ? "bg-accent text-on-accent" : "text-ink-muted hover:text-ink",
    );

  return (
    <div>
      <div
        role="group"
        aria-label="並び順"
        className="ml-auto flex w-fit gap-1 rounded-full border border-line-strong bg-surface p-1"
      >
        <button
          type="button"
          aria-pressed={order === "desc"}
          onClick={() => setOrder("desc")}
          className={pill(order === "desc")}
        >
          新しい順
        </button>
        <button
          type="button"
          aria-pressed={order === "asc"}
          onClick={() => setOrder("asc")}
          className={pill(order === "asc")}
        >
          古い順
        </button>
      </div>

      <ol className="relative mt-10 border-l border-line-strong">
        {items.map((item) => {
          // The dot takes the colour of the item's first tag.
          const dot = tagStyles[item.tags[0]].dot;
          return (
            <li
              key={`${item.date}-${item.text}`}
              className="relative pb-9 pl-8 last:pb-0"
            >
              <span
                aria-hidden="true"
                className={clsx(
                  "absolute -left-[5.5px] top-2 size-2.5 rounded-[3px] ring-4 ring-canvas",
                  dot,
                )}
              />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <time className="text-sm font-semibold tracking-wide text-accent">
                  {item.date}
                </time>
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className={clsx(
                      "rounded-full px-3 py-0.5 text-sm font-medium",
                      tagStyles[tag].chip,
                    )}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Text className="pt-1 !leading-8">{item.text}</Text>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function AboutPage() {
  return (
    <article>
      <Container>
        <header className="pt-12 lg:pt-[6.5rem]">
          <Reveal>
            <div className="grid items-center gap-x-6 gap-y-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <Heading level={1} size="display" className="break-words">
                  {profile.nameEn}
                  <span className="block pt-3 text-2xl font-medium leading-10 tracking-normal text-ink-muted sm:text-[2rem]">
                    {profile.nameJa}
                  </span>
                </Heading>
                <p className="pt-8 text-base font-bold leading-7 text-accent text-ja">
                  {aboutProfile.title}
                </p>
                <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-2 pt-5">
                  {aboutProfile.belong.map((row) => (
                    <div key={row.term} className="contents">
                      <dt className="min-w-[4rem] text-sm font-semibold tracking-[0.13em] text-ink-muted">
                        {row.term}
                      </dt>
                      <dd className="leading-[1.8] text-ink text-ja">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <img
                src={aboutPhoto.src}
                alt={aboutPhoto.alt}
                style={{ objectPosition: aboutPhoto.position }}
                className="aspect-[3/4] w-full max-w-xs bg-accent-soft object-cover lg:col-span-4 lg:max-w-none"
              />
            </div>
          </Reveal>
        </header>

        <div className="mt-16 lg:mt-20">
          <Block id="strength-title" title="強み">
            <Text className="!leading-9">{aboutProfile.strength}</Text>
          </Block>

          <Block id="skills-title" title="スキル">
            <ul className="grid gap-4 sm:grid-cols-3">
              {aboutProfile.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="rounded-lg border border-line bg-surface p-6"
                >
                  <p className="text-2xl font-bold text-ink">{skill.name}</p>
                  <p className="mt-2 text-[2rem] font-bold tracking-tight text-accent">
                    {skill.duration}
                  </p>
                  {skill.learning && (
                    <span className="mt-3 inline-block rounded-full bg-accent-soft px-3 py-0.5 text-sm font-medium text-accent-strong">
                      学習中
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="pt-8 text-2xl font-semibold tracking-[0.07em] text-ink-muted">
              ライブラリ
            </p>
            <TagList
              items={aboutProfile.libraries}
              tone="accent"
              className="mt-3"
            />
          </Block>

          <Block id="goal-title" title="将来の目標">
            <Text className="!leading-9">{aboutProfile.goal}</Text>
          </Block>

          <Block
            id="awards-title"
            title="受賞・インターン"
          >
            <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
              {aboutProfile.awards.map((award) => (
                <li
                  key={award.text}
                  className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <span className="shrink-0 text-sm font-semibold tracking-wide text-accent sm:w-28">
                    {award.date}
                  </span>
                  <span className="font-medium text-ink text-ja">
                    {award.text}
                  </span>
                </li>
              ))}
            </ul>
          </Block>

          <Block
            id="timeline-title"
            title="経歴タイムライン"
          >
            <Timeline />
          </Block>

          <Block id="hobby-title" title="趣味">
            <Text className="!leading-9">{aboutProfile.hobby}</Text>
          </Block>

          <Block id="contact-title" title="連絡先">
            <ul className="space-y-3 text-base">
              <li>
                <Link
                  href={profile.github}
                  external
                  variant="inline"
                  className="inline-flex items-center gap-2"
                >
                  <img src={githubIcon} alt="" />
                  GitHub: {profile.github}
                </Link>
              </li>
              <li>
                <Link
                  href={`mailto:${profile.email}`}
                  variant="inline"
                  className="inline-flex items-center gap-2"
                >
                  <img src={mailIcon} alt="" />
                  Gmail: {profile.email}
                </Link>
              </li>
            </ul>
          </Block>

          <div className="flex justify-center border-t border-line py-16 lg:py-20">
            <Button href={paths.works} size="lg" trailingIcon={arrowRight}>
              作品を見る
            </Button>
          </div>
        </div>
      </Container>
    </article>
  );
}
