import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";
import backIcon from "../assets/icons/back.svg";
import chevron from "../assets/icons/chevron-muted.svg";
import listChevron from "../assets/icons/chevron-list.svg";
import githubIcon from "../assets/icons/github.svg";
import DesignThinking from "../components/work/DesignThinking";
import { WorkBand } from "../components/ui/DeviceMockup";
import Link from "../components/ui/Link";
import Reveal from "../components/ui/Reveal";
import { TagList } from "../components/ui/Tag";
import { Heading } from "../components/ui/Typography";
import { Container } from "../components/ui/Layout";
import { getAdjacentWorks, type Work } from "../data/works";
import { paths } from "../lib/router";

/** Two-column content block: heading on the left (PC), body on the right. */
function DetailSection({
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
      className="border-t border-(--line) py-16 lg:py-20"
    >
      <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Heading level={2} size="lg" id={id} className="lg:pt-3">
            {title}
          </Heading>
        </Reveal>
        <Reveal delay={1} className="min-w-0 lg:col-span-8">
          {children}
        </Reveal>
      </div>
    </section>
  );
}

function Body({ children }: { children: ReactNode }) {
  return <p className="text-base leading-9 text-ink text-ja">{children}</p>;
}

function Blocks({
  items,
  small,
}: {
  items: { title: string; text: string }[];
  /** Dates sit above the text in a small size. */
  small?: boolean;
}) {
  return (
    <ol className="space-y-7">
      {items.map((item) => (
        <li key={item.title}>
          <p
            className={clsx(
              "font-bold text-[#1a1c1c] text-ja",
              small ? "text-sm leading-7" : "text-2xl leading-8",
            )}
          >
            {item.title}
          </p>
          <p className="pt-1.5 text-base leading-[1.875] text-[#545954] text-ja">
            {item.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

function Overview({ work }: { work: Work }) {
  const { overview } = work.detail;
  return (
    <Reveal>
      <section
        aria-label="概要"
        className="flex flex-col gap-10 rounded-lg border-t border-(--overview-line) pb-14 pt-8 leading-[1.625] lg:flex-row lg:justify-end lg:gap-[148px] lg:pb-[62px]"
      >
        <dl className="grid shrink-0 grid-cols-[auto_1fr] content-start gap-x-9 gap-y-5 font-medium">
          <dt className="text-ink-muted">制作期間</dt>
          <dd className="whitespace-pre-line">{overview.period}</dd>
          <dt className="text-ink-muted">開発形態</dt>
          <dd>
            <ul className="space-y-2">
              {overview.team.map((member) => (
                <li key={member.role} className="flex gap-4">
                  <span>{member.role}</span>
                  <span>{member.count}</span>
                </li>
              ))}
            </ul>
          </dd>
          <dt className="text-ink-muted">担当範囲</dt>
          <dd className="text-ja">{overview.role}</dd>
        </dl>
        <div className="min-w-0 flex-1">
          <h2 className="font-medium text-ink-muted">使用技術</h2>
          <dl className="space-y-4 pt-4">
            {overview.tech.map((group) => (
              <div key={group.label} className="flex items-start gap-3">
                <dt className="shrink-0 text-sm font-medium leading-7 text-ink-muted">
                  {group.label}
                </dt>
                <dd>
                  <TagList items={group.items} tone="theme" />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </Reveal>
  );
}

function Features({ work }: { work: Work }) {
  const { features } = work.detail;
  const two = features.length === 4;
  return (
    <section
      aria-labelledby="features-title"
      className="border-t border-(--line) py-16 lg:py-20"
    >
      <Reveal>
        <Heading level={2} size="lg" id="features-title" className="lg:pt-3">
          主な機能
        </Heading>
      </Reveal>
      <ul
        className={clsx(
          "grid gap-6 pt-10",
          two ? "md:grid-cols-2" : "md:grid-cols-3",
        )}
      >
        {features.map((feature, index) => {
          const { crop } = feature.image;
          return (
            <li key={feature.title}>
              <Reveal
                delay={((index % 3) + 1) as 1 | 2 | 3}
                className="h-full"
              >
                <article className="flex h-full flex-col rounded-lg border border-(--line) bg-surface p-4">
                  <div
                    className="relative overflow-hidden rounded-lg bg-(--placeholder)"
                    style={{ aspectRatio: work.featureRatio }}
                  >
                    <img
                      src={feature.image.src}
                      alt={feature.image.alt}
                      loading="lazy"
                      className={clsx(
                        "absolute left-0 w-full object-cover",
                        !crop && "top-0 h-full",
                      )}
                      style={
                        crop && {
                          height: `${crop.height}%`,
                          top: `${crop.top}%`,
                        }
                      }
                    />
                  </div>
                  <div className="px-3 pb-3 pt-6">
                    <p className="text-sm font-semibold leading-[18px] tracking-[0.09em] text-(--strong)">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="pt-2 text-2xl font-bold leading-8 text-ink text-ja">
                      {feature.title}
                    </h3>
                    <p className="pt-2 text-base leading-[1.42] text-ink-muted text-ja">
                      {feature.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** "View the site" and GitHub, shown beside the title and again at the end. */
function SiteButtons({ work, className }: { work: Work; className?: string }) {
  const action =
    "flex h-11 items-center justify-center gap-2 rounded-full border px-7 text-sm font-medium tracking-[0.03em] transition-colors";
  return (
    <div className={clsx("flex flex-wrap gap-3", className)}>
      <Link
        href={work.detail.siteUrl}
        external
        className={clsx(
          action,
          "border-(--main) text-(--accent-text) hover:bg-(--placeholder)",
        )}
      >
        サイトを見る
        <img src={work.siteIcon} alt="" />
      </Link>
      <Link
        href={work.detail.githubUrl}
        external
        className={clsx(action, "border-ink text-ink hover:bg-subtle")}
      >
        <img src={githubIcon} alt="" />
        GitHub
      </Link>
    </div>
  );
}

function WorkPager({ work }: { work: Work }) {
  const { prev, next } = getAdjacentWorks(work.slug);
  const cards = [
    { dir: "prev" as const, label: "前の作品", target: prev },
    { dir: "next" as const, label: "次の作品", target: next },
  ];
  return (
    <nav
      aria-label="作品ナビゲーション"
      className="border-t border-(--line) py-16 lg:py-20"
    >
      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-x-6">
        {cards.map(({ dir, label, target }) =>
          target ? (
            <li
              key={dir}
              className={dir === "next" ? "sm:col-start-2" : undefined}
            >
              <Link
                href={paths.work(target.slug)}
                className={clsx(
                  "group flex h-full items-center gap-5 rounded-xl border border-(--line) bg-surface p-6 transition-colors hover:border-(--main)",
                  dir === "next" && "flex-row-reverse text-right",
                )}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-(--icon-line)">
                  <img
                    src={chevron}
                    alt=""
                    className={dir === "prev" ? "rotate-180" : undefined}
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-[18px] tracking-[0.13em] text-ink-muted">
                    {label}
                  </span>
                  <span className="block pt-1 text-base font-bold leading-[1.8] text-ink text-ja">
                    {target.title}
                  </span>
                </span>
              </Link>
            </li>
          ) : null,
        )}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-12">
        <Link
          href={paths.works}
          className="flex h-11 items-center gap-2 rounded-full border border-(--icon-line) bg-surface px-5 text-sm font-medium tracking-[0.025em] text-ink transition-colors hover:border-(--main)"
        >
          <img src={listChevron} alt="" className="rotate-180" />
          一覧に戻る
        </Link>
        <SiteButtons work={work} />
      </div>
    </nav>
  );
}

/** Work page template, coloured by the work's theme. */
export default function WorkPage({ work }: { work: Work }) {
  const { detail, theme } = work;
  const colors = {
    "--main": theme.main,
    "--accent-text": theme.accentText,
    "--strong": theme.strong,
    "--tag-bg": theme.tagBg,
    "--tag-text": theme.tagText,
    "--placeholder": theme.placeholder,
    "--line": theme.line,
    "--overview-line": theme.overviewLine,
    "--icon-line": theme.iconLine,
  } as CSSProperties;

  return (
    <article style={colors}>
      <Container>
        <header className="pt-12 lg:pt-20">
          <Reveal>
            <Link
              href={paths.works}
              className="inline-flex h-11 items-center gap-2.5 rounded-full border border-(--main) bg-surface px-5 text-sm font-medium tracking-[0.025em] text-ink transition-colors hover:bg-(--placeholder)"
            >
              <img src={backIcon} alt="" />
              一覧に戻る
            </Link>
          </Reveal>
          <Reveal delay={1} className="pt-10">
            <div className="grid gap-x-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <Heading
                level={1}
                size="display"
                className={clsx(
                  "min-w-0 break-words",
                  work.compactTitle && "lg:!text-6xl lg:!leading-[1.5]",
                )}
              >
                {work.title}
              </Heading>
              <SiteButtons
                work={work}
                className="order-last pb-8 lg:order-none lg:pb-0"
              />
            <p className="pb-6 pt-4 text-base leading-[1.625] text-ink-muted text-ja lg:col-span-2 lg:pb-8">
              {detail.lead}
            </p>
            </div>
          </Reveal>
        </header>

        <Overview work={work} />
      </Container>

      <Reveal className="pt-10 lg:pt-[72px]">
        <WorkBand work={work} />
      </Reveal>

      <Container className="pt-16 lg:pt-[164px]">
        <DetailSection id="background-title" title="制作背景・課題">
          <Body>{detail.background}</Body>
        </DetailSection>
        {detail.origin && (
          <DetailSection id="origin-title" title="原体験">
            <Body>{detail.origin}</Body>
          </DetailSection>
        )}
        {detail.designThinking && (
          <DetailSection id="design-thinking-title" title="デザインシンキング">
            <DesignThinking steps={detail.designThinking} />
          </DetailSection>
        )}
        <DetailSection id="tech-reasons-title" title="技術選定の理由">
          <Body>{detail.techReasons}</Body>
        </DetailSection>
        <Features work={work} />
        <DetailSection id="highlights-title" title="工夫した点・こだわり">
          <Body>{detail.highlights}</Body>
        </DetailSection>
        {detail.challenges && (
          <DetailSection id="challenges-title" title="課題と解決方法">
            <Blocks items={detail.challenges} />
          </DetailSection>
        )}
        {detail.results && (
          <DetailSection id="results-title" title="成果・反応">
            <Body>{detail.results}</Body>
          </DetailSection>
        )}
        {detail.retrospective && (
          <DetailSection
            id="retrospective-title"
            title={detail.retrospective.title}
          >
            <Body>{detail.retrospective.text}</Body>
          </DetailSection>
        )}
        <DetailSection id="history-title" title="制作時期・更新履歴">
          <Blocks
            small
            items={detail.history.map(({ date, text }) => ({
              title: date,
              text,
            }))}
          />
        </DetailSection>
        <WorkPager work={work} />
      </Container>
    </article>
  );
}
