import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";
import chevron from "../assets/icons/chevron.svg";
import {
  BackButton,
  GithubButton,
  SiteButton,
} from "../components/ui/Button";
import Carousel from "../components/ui/Carousel";
import { WorkBand } from "../components/ui/DeviceMockup";
import Icon from "../components/ui/Icon";
import { Container, SplitGrid } from "../components/ui/Layout";
import Link from "../components/ui/Link";
import Reveal from "../components/ui/Reveal";
import { TagList } from "../components/ui/Tag";
import { Heading, Text } from "../components/ui/Typography";
import DesignThinking from "../components/work/DesignThinking";
import FeatureVideo from "../components/work/FeatureVideo";
import {
  getAdjacentWorks,
  themeStyle,
  type Work,
  type WorkFeature,
} from "../data/works";
import { paths } from "../lib/router";

/** Two-column content block: heading on the left (PC), body on the right. */
function DetailSection({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-(--line) py-20">
      <SplitGrid
        heading={
          <Reveal>
            <Heading level={2} id={id} className="pt-3">
              {title}
            </Heading>
            {subtitle && (
              <p className="pt-2 text-sm leading-6 text-ink-muted">
                {subtitle}
              </p>
            )}
          </Reveal>
        }
      >
        <Reveal delay={1}>{children}</Reveal>
      </SplitGrid>
    </section>
  );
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
              "font-bold text-ink text-ja-heading",
              small
                ? "text-sm leading-7"
                : "text-xl leading-8 lg:text-2xl lg:leading-8",
            )}
          >
            {item.title}
          </p>
          <p className="pt-1.5 text-base leading-7 text-ink-muted">
            {item.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** "View the site" and GitHub. */
function SiteButtons({ work, className }: { work: Work; className?: string }) {
  return (
    <div className={clsx("flex gap-3", className)}>
      <SiteButton href={work.detail.siteUrl} />
      <GithubButton href={work.detail.githubUrl} />
    </div>
  );
}

function Overview({ work }: { work: Work }) {
  const { overview } = work.detail;
  return (
    <Reveal className="max-sm:-mx-6 max-lg:sm:-mx-10">
      <section
        aria-label="概要"
        className="border-(--border) pb-14 text-base leading-7 max-lg:rounded-lg max-lg:border-t lg:pb-0"
      >
        <div className="flex flex-col gap-10 rounded-lg border-b border-(--border) px-6 pb-10 pt-8 sm:px-10 lg:flex-row lg:gap-[148px] lg:border-t lg:px-0 lg:pb-8">
          <dl className="grid shrink-0 grid-cols-[auto_1fr] content-start gap-x-9 gap-y-5 lg:max-w-[420px]">
            <dt className="text-ink-muted">制作期間</dt>
            <dd>{overview.period}</dd>
            <dt className="text-ink-muted">私の担当</dt>
            <dd>{overview.role}</dd>
            <dt className="text-ink-muted">開発人数</dt>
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
          </dl>
          <div className="min-w-0 flex-1">
            <h2 className="text-ink-muted">使用技術</h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-4 pt-4">
              {overview.tech.map((group) => (
                <div key={group.label} className="contents">
                  <dt className="text-sm leading-7 text-ink-muted">
                    {group.label}
                  </dt>
                  <dd>
                    <TagList items={group.items} tone="theme" />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <SiteButtons work={work} className="justify-center pt-10 lg:hidden" />
      </section>
    </Reveal>
  );
}

/** Technology diagram, with its own arrangement for phones. */
function StackDiagram({ stack }: { stack: Work["detail"]["stack"] }) {
  const { pc, sp, alt } = stack;
  return (
    <picture>
      <source
        media="(min-width: 40rem)"
        srcSet={pc.src}
        width={pc.width}
        height={pc.height}
      />
      <img
        src={sp.src}
        width={sp.width}
        height={sp.height}
        alt={alt}
        loading="lazy"
        className="mx-auto mt-10 h-auto w-full max-w-[400px] sm:max-w-none"
      />
    </picture>
  );
}

/**
 * On phones, narrows a tall screen so the whole card fits below the header:
 * 20rem covers the header, the card's text and the space around the card.
 */
const fitScreen =
  "mx-auto w-full max-md:w-[min(100%,max(15rem,100svh-20rem)*var(--ratio))]";

/** The screen at the top of a feature card: a recording or a screenshot. */
function FeatureMedia({
  feature,
  ratio,
}: {
  feature: WorkFeature;
  ratio: string;
}) {
  if (feature.video) {
    return (
      <FeatureVideo
        video={feature.video}
        title={`${feature.title}の操作動画`}
        className={fitScreen}
      />
    );
  }

  const { src, alt, crop } = feature.image;
  return (
    <div
      className={clsx("relative overflow-hidden rounded-lg", fitScreen)}
      style={{ aspectRatio: ratio, "--ratio": ratio } as CSSProperties}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={clsx(
          "absolute left-0 w-full object-cover",
          !crop && "top-0 h-full",
        )}
        style={
          crop && { height: `${crop.height}%`, top: `${crop.top}%` }
        }
      />
    </div>
  );
}

function FeatureCard({
  feature,
  index,
  ratio,
}: {
  feature: WorkFeature;
  index: number;
  ratio: string;
}) {
  return (
    <article className="flex w-full flex-col rounded-lg border border-(--line) bg-surface p-4">
      <FeatureMedia feature={feature} ratio={ratio} />
      <div className="px-3 pb-3 pt-6">
        <p className="text-sm leading-5 font-bold tracking-[1.2px] text-(--tag-text)">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="pt-2 text-2xl leading-8 font-bold text-ink text-ja-heading">
          {feature.title}
        </h3>
        <p className="pt-2 text-base leading-6 text-ink-muted">
          {feature.description}
        </p>
      </div>
    </article>
  );
}

/** Feature cards: side by side on PC, one at a time on phones. */
function Features({ work }: { work: Work }) {
  const { features } = work.detail;
  return (
    <section
      aria-labelledby="features-title"
      className="border-t border-(--line) py-20"
    >
      <Reveal>
        <Heading level={2} id="features-title" className="pt-3">
          主な機能
        </Heading>
      </Reveal>
      <Reveal delay={1} className="pt-10">
        <Carousel
          label="主な機能"
          pc="grid"
          gridClass={
            features.length === 4
              ? "md:auto-rows-fr md:grid-cols-2"
              : "md:grid-cols-3"
          }
          items={features.map((feature, index) => ({
            key: feature.title,
            content: (
              <FeatureCard
                feature={feature}
                index={index}
                ratio={work.featureRatio}
              />
            ),
          }))}
        />
      </Reveal>
    </section>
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
      className="border-t border-(--line) py-20"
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
                  "flex h-full items-center gap-5 rounded-xl border border-(--border) bg-surface p-[23px] text-ink-muted transition-colors hover:border-(--main)",
                  dir === "next" && "flex-row-reverse text-right",
                )}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-(--border)">
                  <Icon
                    src={chevron}
                    className={clsx("size-5", dir === "prev" && "rotate-180")}
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm leading-5 font-bold tracking-[1.2px]">
                    {label}
                  </span>
                  <span className="block pt-1 text-base leading-7 font-bold text-ink text-ja-heading">
                    {target.title}
                  </span>
                </span>
              </Link>
            </li>
          ) : null,
        )}
      </ul>
      <div className="flex flex-col items-center gap-6 pt-12 sm:flex-row sm:justify-between">
        <BackButton href={paths.works} className="max-sm:order-last" />
        <SiteButtons work={work} />
      </div>
    </nav>
  );
}

/** Work page template, coloured by the work's theme. */
export default function WorkPage({ work }: { work: Work }) {
  const { detail } = work;

  return (
    <article style={themeStyle(work.theme)}>
      <Container>
        <header className="pt-12 lg:pt-[104px]">
          <Reveal>
            <div className="flex items-center justify-between gap-6">
              <Heading
                level={1}
                size={work.compactTitle ? "displayCompact" : "display"}
                className="min-w-0 break-words"
              >
                {work.title}
              </Heading>
              <SiteButtons work={work} className="max-lg:hidden" />
            </div>
            <p className="pb-14 pt-4 text-base leading-7 whitespace-pre-line text-ink-muted lg:pb-12">
              {detail.lead}
            </p>
          </Reveal>
        </header>

        <Overview work={work} />
      </Container>

      <Reveal className="pt-10 lg:pt-[72px]">
        <WorkBand work={work} />
      </Reveal>

      <Container className="pt-[72px]">
        <DetailSection id="background-title" title="制作背景・課題">
          <Text>{detail.background}</Text>
        </DetailSection>
        {detail.origin && (
          <DetailSection id="origin-title" title="原体験">
            <Text>{detail.origin}</Text>
          </DetailSection>
        )}
        {detail.designThinking && (
          <DetailSection
            id="design-thinking-title"
            title="制作の過程"
            subtitle="デザインシンキングのフレームワークを使って"
          >
            <DesignThinking steps={detail.designThinking} />
          </DetailSection>
        )}
        <DetailSection id="tech-reasons-title" title="技術選定の理由">
          <div className="space-y-2">
            {detail.techReasons.split("\n").map((paragraph) => (
              <Text key={paragraph}>{paragraph}</Text>
            ))}
          </div>
          <StackDiagram stack={detail.stack} />
        </DetailSection>
        <Features work={work} />
        <DetailSection id="highlights-title" title="工夫した点・こだわり">
          <Text>{detail.highlights}</Text>
        </DetailSection>
        {detail.challenges && (
          <DetailSection id="challenges-title" title="課題と解決方法">
            <Blocks items={detail.challenges} />
          </DetailSection>
        )}
        {detail.presentation && (
          <DetailSection id="presentation-title" title="最終プレゼン">
            <iframe
              src={detail.presentation.src}
              title={detail.presentation.title}
              loading="lazy"
              allowFullScreen
              className="block aspect-video w-full rounded-lg border-0 bg-surface"
            />
          </DetailSection>
        )}
        {detail.results && (
          <DetailSection id="results-title" title="成果・反応">
            <Text>{detail.results}</Text>
          </DetailSection>
        )}
        {detail.retrospective && (
          <DetailSection
            id="retrospective-title"
            title={detail.retrospective.title}
          >
            <Text>{detail.retrospective.text}</Text>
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
