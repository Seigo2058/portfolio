import { useState, type ReactNode } from "react";
import clsx from "clsx";
import ContactList from "../components/ContactList";
import { ViewWorkButton } from "../components/ui/Button";
import { Container, SplitGrid } from "../components/ui/Layout";
import Reveal from "../components/ui/Reveal";
import { TagList } from "../components/ui/Tag";
import { Heading, Text } from "../components/ui/Typography";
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
      className="border-t border-line py-20"
    >
      <SplitGrid
        heading={
          <Reveal>
            <Heading level={2} id={id} className="pt-3">
              {title}
            </Heading>
          </Reveal>
        }
      >
        <Reveal delay={1}>{children}</Reveal>
      </SplitGrid>
    </section>
  );
}

function Timeline() {
  const [order, setOrder] = useState<"desc" | "asc">("asc");
  const items = order === "asc" ? timeline : [...timeline].reverse();

  const pill = (active: boolean) =>
    clsx(
      "h-8 rounded-full px-4 text-sm leading-5 tracking-[0.3px] transition-colors",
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
          aria-pressed={order === "asc"}
          onClick={() => setOrder("asc")}
          className={pill(order === "asc")}
        >
          古い順
        </button>
        <button
          type="button"
          aria-pressed={order === "desc"}
          onClick={() => setOrder("desc")}
          className={pill(order === "desc")}
        >
          新しい順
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
                  "absolute -left-[5.5px] top-2 size-2.5 rounded-full",
                  dot,
                )}
              />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <time className="text-sm leading-5 font-bold tracking-[0.35px] text-accent">
                  {item.date}
                </time>
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className={clsx(
                      "rounded-full px-3 py-0.5 text-sm leading-5 tracking-[0.3px]",
                      tagStyles[tag].chip,
                    )}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="pt-1 text-base leading-8 tracking-[-0.02em] text-ink text-ja">
                {item.text}
              </p>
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
        <header className="pt-16 lg:pt-[104px]">
          <Reveal>
            <div className="grid items-center gap-x-6 gap-y-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <Heading level={1} size="name">
                  {profile.nameJa}
                </Heading>
                <p className="pt-4 text-base leading-7 font-bold text-accent text-ja lg:pt-8">
                  {aboutProfile.title}
                </p>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 pt-6 lg:pt-5">
                  {aboutProfile.belong.map((row) => (
                    <div key={row.term} className="contents">
                      <dt className="min-w-16 text-sm leading-7 font-bold tracking-[1.8px] text-ink-muted">
                        {row.term}
                      </dt>
                      <dd className="text-base leading-7 text-ink text-ja">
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
                className="aspect-[3/4] w-full max-w-80 bg-accent-soft object-cover lg:col-span-4 lg:max-w-none"
              />
            </div>
          </Reveal>
        </header>

        <div className="mt-20">
          <Block id="strength-title" title="強み">
            <Text>{aboutProfile.strength}</Text>
          </Block>

          <Block id="skills-title" title="スキル">
            <ul className="grid gap-4 sm:grid-cols-3 lg:gap-6">
              {aboutProfile.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="rounded-lg border border-line bg-surface p-6"
                >
                  <p className="text-2xl leading-8 font-bold text-ink">
                    {skill.name}
                  </p>
                  <p className="pt-3 text-[32px] leading-9 font-bold tracking-[-0.75px] text-accent">
                    {skill.duration}
                  </p>
                  {skill.learning && (
                    <span className="mt-1 inline-block rounded-full bg-accent-soft px-2 py-1 text-sm leading-5 tracking-[0.3px] text-accent-strong">
                      学習中
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="pt-8 text-2xl leading-8 font-bold tracking-[1.8px] text-ink-muted">
              ライブラリ
            </p>
            <TagList
              items={aboutProfile.libraries}
              tone="accent"
              className="mt-3"
            />
          </Block>

          <Block id="goal-title" title="将来の目標">
            <Text>{aboutProfile.goal}</Text>
          </Block>

          <Block
            id="awards-title"
            title="受賞・インターン"
          >
            <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
              {aboutProfile.awards.map((award) => (
                <li
                  key={award.text}
                  className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:gap-0"
                >
                  <span className="shrink-0 text-sm leading-5 font-bold tracking-[0.35px] text-accent sm:w-36">
                    {award.date}
                  </span>
                  <span className="text-base leading-7 text-ink text-ja">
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
            <Text>{aboutProfile.hobby}</Text>
          </Block>

          <Block id="contact-title" title="連絡先">
            <ContactList />
          </Block>

          <div className="flex justify-center border-t border-line py-20">
            <ViewWorkButton href={paths.works} />
          </div>
        </div>
      </Container>
    </article>
  );
}
