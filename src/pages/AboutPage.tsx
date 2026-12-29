import { useId, useState, type ReactNode } from "react";
import clsx from "clsx";
import ContactList from "../components/ContactList";
import Affiliation from "../components/ui/Affiliation";
import { ViewWorkButton } from "../components/ui/Button";
import { Container, SplitGrid } from "../components/ui/Layout";
import Link from "../components/ui/Link";
import Reveal from "../components/ui/Reveal";
import { TagList } from "../components/ui/Tag";
import { Heading, Text } from "../components/ui/Typography";
import {
  aboutPhoto,
  aboutProfile,
  profile,
  skillLevels,
  timeline,
  type TimelineItem,
} from "../data/profile";
import { paths } from "../lib/router";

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

/** Bar colour of each level, lowest first. */
const levelColors = ["bg-skill-1", "bg-skill-2", "bg-skill-3", "bg-accent"];

/**
 * One bar per skill, filled up to its level in the colour of that level. The
 * levels are named above the bars, or in a list below them on phones.
 */
function SkillChart() {
  return (
    <div>
      <div
        aria-hidden="true"
        className="hidden grid-cols-4 gap-0.5 pb-4 pl-28 text-sm leading-5 text-ink-muted sm:grid"
      >
        {skillLevels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <ul className="space-y-4">
        {aboutProfile.skills.map((skill) => (
          <li key={skill.name} className="flex items-center gap-4">
            <span className="w-24 shrink-0 text-sm leading-6 font-bold text-ink">
              {skill.name}
            </span>
            <span className="sr-only">{skillLevels[skill.level - 1]}</span>
            <span
              aria-hidden="true"
              className="grid h-3 flex-1 grid-cols-4 gap-0.5 overflow-hidden rounded-full"
            >
              {skillLevels.map((label, i) => (
                <span
                  key={label}
                  className={
                    i < skill.level
                      ? levelColors[skill.level - 1]
                      : "bg-accent-soft"
                  }
                />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <ul
        aria-hidden="true"
        className="space-y-1.5 pt-4 text-sm leading-5 text-ink-muted sm:hidden"
      >
        {skillLevels
          .map((label, i) => (
            <li key={label} className="flex items-center gap-1.5">
              <span className={clsx("size-2 rounded-full", levelColors[i])} />
              {label}
            </li>
          ))
          .reverse()}
      </ul>
    </div>
  );
}

/** Text with its URLs turned into links. */
function LinkedText({ children }: { children: string }) {
  return children.split(/(https?:\/\/\S+)/).map((part, i) =>
    i % 2 ? (
      <Link
        key={part}
        href={part}
        external
        className="break-all underline underline-offset-4 hover:text-accent"
      >
        {part}
      </Link>
    ) : (
      part
    ),
  );
}

function TimelineEntry({ item }: { item: TimelineItem }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className="relative pb-9 pl-8 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute -left-[5.5px] top-2 size-2.5 rounded-full bg-line-strong ring-4 ring-canvas"
      />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <time className="text-sm leading-5 font-bold tracking-[0.35px] text-accent">
          {item.date}
        </time>
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-accent px-[11px] py-px text-sm leading-5 tracking-[0.3px] text-accent"
          >
            {tag}
          </span>
        ))}
      </div>
      <p
        id={`${id}-title`}
        className="pt-1 text-base leading-8 tracking-[-0.02em] text-ink"
      >
        {item.text}
      </p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-detail`}
        aria-describedby={`${id}-title`}
        onClick={() => setOpen(!open)}
        className="py-1 text-sm leading-6 font-bold text-accent hover:text-accent-strong"
      >
        {open ? "説明を閉じる −" : "説明を読む ＋"}
      </button>
      <p
        id={`${id}-detail`}
        hidden={!open}
        className="whitespace-pre-line text-sm leading-6 text-ink-muted"
      >
        <LinkedText>{item.detail}</LinkedText>
      </p>
      {item.photos && (
        <div className="flex gap-2 pt-2">
          {item.photos.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="aspect-[240/150] w-full min-w-0 max-w-60 flex-1 object-cover"
            />
          ))}
        </div>
      )}
      {item.slides && (
        <div className="pt-2">
          <iframe
            src={item.slides.src}
            title={item.slides.title}
            loading="lazy"
            allowFullScreen
            className="block aspect-video w-full max-w-[488px] border-0 bg-accent-soft"
          />
        </div>
      )}
    </li>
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
                <p className="pt-4 text-base leading-7 font-bold text-accent lg:pt-8">
                  {aboutProfile.title}
                </p>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 pt-6 lg:pt-5">
                  {aboutProfile.belong.map((row) => (
                    <div key={row.term} className="contents">
                      <dt className="min-w-16 text-sm leading-7 font-bold tracking-[1.2px] text-ink-muted">
                        {row.term}
                      </dt>
                      <dd className="text-base leading-7 text-ink">
                        {row.term === "大学" ? (
                          <Affiliation name={row.value} />
                        ) : (
                          row.value
                        )}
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
            <div className="space-y-2">
              {aboutProfile.strength.map((text) => (
                <Text key={text}>{text}</Text>
              ))}
            </div>
          </Block>

          <Block id="skills-title" title="スキル">
            <SkillChart />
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
                  <span className="text-base leading-7 text-ink">
                    {award.text}
                  </span>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="timeline-title" title="経歴">
            <ol className="mt-10 border-l border-line-strong">
              {timeline.map((item) => (
                <TimelineEntry key={item.text} item={item} />
              ))}
            </ol>
          </Block>

          <Block id="hobby-title" title="趣味">
            <Text>{aboutProfile.hobby}</Text>
            <div className="grid max-w-[656px] grid-cols-2 gap-2 pt-4 sm:gap-4 sm:pt-6">
              {aboutProfile.hobbyPhotos.map((photo) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              ))}
            </div>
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
