import { ArrowLeft, ArrowRight, CalendarDays, Clock, ListTree } from 'lucide-react';
import Link from 'next/link';
import path from 'node:path';
import { Chip, DifficultyChip, FormatBadge } from '@/components/ui/chip';
import { routes, type Chapter, type Course } from '@/lib/content';
import { readingMinutes, renderMarkdown, type RenderOptions } from '@/lib/content/markdown/render';
import { renderCaseStudy, renderProblem } from '@/lib/content/markdown/sections';
import { formatDate } from '@/lib/format';
import { trackClass } from '@/lib/nav';
import type { Track } from '@/lib/schema';
import { versionedArtifactUrl } from '@/lib/content/artifact-url';
import { ArtifactFrame } from './artifact-frame';
import { Breadcrumb } from './breadcrumb';
import { CaseStudySteps } from './case-study-steps';
import { CodeCopy } from './code-copy';
import { chapterTypeLabel } from './labels';
import { ReadingProgress } from './reading-progress';
import { Reveal } from './reveal';
import { SearchFilters, searchBody } from './section-page';
import { Toc, type TocEntry } from './toc';

const BODY_ID = 'chapter-body';

/** Images next to a course live under /content/<course folder>/ (copied by scripts/copy-assets.ts). */
function assetResolver(folder: string): RenderOptions['resolveAsset'] {
  return (src) => `/${path.posix.normalize(`content/${folder}/${src}`)}`;
}

function Html({ html, className = 'prose-content' }: { html: string; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="mb-4 scroll-mt-24 text-2xl">
      {children}
    </h2>
  );
}

async function noteBody({ chapter, options }: { chapter: Chapter; options: RenderOptions }) {
  const { html, headings } = await renderMarkdown(chapter.body, options);
  return { body: <Html html={html} />, toc: headings };
}

async function problemBody({ chapter, options }: { chapter: Chapter; options: RenderOptions }) {
  const p = await renderProblem(chapter.body, options);
  const toc: TocEntry[] = [];
  if (p.problem) toc.push({ id: 'problem', text: 'Problem', depth: 2 });
  if (p.approach || p.solution || p.complexity)
    toc.push({ id: 'solution', text: 'Solution', depth: 2 });
  for (const s of p.other) toc.push({ id: s.id, text: s.title, depth: 2 });

  const body = (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {chapter.difficulty && <DifficultyChip difficulty={chapter.difficulty} />}
        {chapter.topic && <Chip>{chapter.topic}</Chip>}
        {chapter.companies.length > 0 && (
          <span className="flex flex-wrap items-center gap-2">
            <span className="ml-2 text-sm text-muted">Asked by</span>
            {chapter.companies.map((c) => (
              <Chip key={c}>{c}</Chip>
            ))}
          </span>
        )}
      </div>
      {p.intro && <Html html={p.intro.html} />}
      {p.problem && (
        <section aria-labelledby="problem" className="mt-10 first:mt-0">
          <SectionHeading id="problem">Problem</SectionHeading>
          <Html html={p.problem.html} />
        </section>
      )}
      {(p.approach || p.solution || p.complexity) && (
        <div className="mt-10">
          <Reveal id="solution" showLabel="Show solution" hideLabel="Hide solution">
            {p.approach && (
              <section aria-labelledby="approach" className="mt-10 first:mt-0">
                <SectionHeading id="approach">Approach</SectionHeading>
                <Html html={p.approach.html} />
              </section>
            )}
            {p.solution && (
              <section aria-labelledby="solution-code" className="mt-10 first:mt-0">
                <SectionHeading id="solution-code">Solution</SectionHeading>
                <Html html={p.solution.html} />
              </section>
            )}
            {p.complexity && (
              <section aria-labelledby="complexity" className="mt-10 first:mt-0">
                <SectionHeading id="complexity">Complexity</SectionHeading>
                {p.complexity.time || p.complexity.space ? (
                  <div className="flex flex-wrap gap-2">
                    {p.complexity.time && (
                      <Chip className="font-mono">Time: {p.complexity.time}</Chip>
                    )}
                    {p.complexity.space && (
                      <Chip className="font-mono">Space: {p.complexity.space}</Chip>
                    )}
                  </div>
                ) : (
                  <Html html={p.complexity.html} />
                )}
              </section>
            )}
          </Reveal>
        </div>
      )}
      {p.other.map((s) => (
        <section key={s.id} aria-labelledby={s.id} className="mt-10 first:mt-0">
          <SectionHeading id={s.id}>{s.title}</SectionHeading>
          <Html html={s.html} />
        </section>
      ))}
    </>
  );
  return { body, toc };
}

async function caseStudyBody({ chapter, options }: { chapter: Chapter; options: RenderOptions }) {
  const c = await renderCaseStudy(chapter.body, options);
  const body = (
    <>
      {c.intro && <Html html={c.intro.html} className="prose-content mb-8" />}
      {c.steps.length > 0 && (
        <CaseStudySteps titles={c.steps.map((s) => s.title)}>
          {c.steps.map((s) => (
            <Html key={s.id} html={s.html} />
          ))}
        </CaseStudySteps>
      )}
    </>
  );
  return { body, toc: [] as TocEntry[] };
}

function htmlBody({ chapter }: { chapter: Chapter }) {
  return {
    body: (
      <>
        {chapter.description && <p className="mb-4 text-lg text-soft">{chapter.description}</p>}
        {chapter.tags.length > 0 && (
          <ul aria-label="Tags" className="mb-6 flex flex-wrap gap-2">
            {chapter.tags.map((t) => (
              <li key={t}>
                <Chip>{t}</Chip>
              </li>
            ))}
          </ul>
        )}
        <ArtifactFrame src={versionedArtifactUrl(chapter.file)} title={chapter.title} />
      </>
    ),
    toc: [] as TocEntry[],
  };
}

function ChapterList({ course, current }: { course: Course; current: string }) {
  return (
    <ol className="space-y-0.5">
      {course.chapters.map((ch) => (
        <li key={ch.slug}>
          <Link
            href={ch.href}
            aria-current={ch.slug === current ? 'page' : undefined}
            className={`flex min-h-11 items-start gap-2.5 rounded-md border-l-2 py-2 pr-2 pl-2 text-sm leading-snug ${
              ch.slug === current
                ? 'border-(--tc) bg-nav-active font-semibold text-text'
                : 'border-transparent text-soft hover:bg-nav-active hover:text-text'
            }`}
          >
            <FormatBadge format={ch.format} />
            <span className="min-w-0 pt-px">{ch.title}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** "note", "problem", "case study" or "HTML chapter". */
function neighbourLabel(chapter: Chapter): string {
  const label = chapterTypeLabel(chapter);
  return label === 'HTML' ? 'HTML chapter' : label.toLowerCase();
}

function PrevNext({ prev, next }: { prev?: Chapter; next?: Chapter }) {
  if (!prev && !next) return null;
  const card =
    'group flex min-h-11 flex-col rounded-xl border border-border bg-surface p-4 transition-colors hover:border-(--tc) hover:bg-nav-active';
  return (
    <nav
      aria-label="Previous and next chapter"
      className="mt-16 grid gap-3 border-t border-border pt-8 sm:grid-cols-2 print:hidden"
    >
      {prev ? (
        <Link href={prev.href} rel="prev" className={card}>
          <span className="flex items-center gap-1 font-mono text-xs font-semibold text-muted">
            <ArrowLeft
              aria-hidden
              className="size-3.5 transition-transform group-hover:-translate-x-0.5"
            />
            Previous {neighbourLabel(prev)}
          </span>
          <span className="mt-1 font-semibold text-text">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} rel="next" className={`${card} sm:items-end sm:text-right`}>
          <span className="flex items-center gap-1 font-mono text-xs font-semibold text-muted sm:justify-end">
            Next {neighbourLabel(next)}
            <ArrowRight
              aria-hidden
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </span>
          <span className="mt-1 font-semibold text-text">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}

export async function ChapterView({
  chapter,
  course,
  track,
}: {
  chapter: Chapter;
  course: Course;
  track: Track;
}) {
  const options: RenderOptions = {
    resolveAsset: assetResolver(course.folder),
    eagerFirstImage: true,
  };
  const { body, toc } =
    chapter.format === 'html'
      ? htmlBody({ chapter })
      : chapter.type === 'problem'
        ? await problemBody({ chapter, options })
        : chapter.type === 'case-study'
          ? await caseStudyBody({ chapter, options })
          : await noteBody({ chapter, options });

  const index = course.chapters.findIndex((c) => c.slug === chapter.slug);
  return (
    <div className={`reader-grid mx-auto w-full max-w-368 px-4 sm:px-6 ${trackClass(track.slug)}`}>
      <ReadingProgress targetId={BODY_ID} />
      <div className="pt-4 sm:pt-6">
        <Breadcrumb
          items={[
            { label: 'Learning Notes', href: '/learning-notes' },
            { label: track.name, href: routes.track(track.slug) },
            { label: course.title, href: course.href },
          ]}
        />
      </div>

      {/* The right column only when there is a table of contents (HTML chapters have none). */}
      <div
        className={`mt-2 grid gap-6 lg:mt-4 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8 ${
          toc.length > 0 ? 'xl:grid-cols-[14rem_minmax(0,1fr)_13rem]' : ''
        }`}
      >
        <aside className="print:hidden">
          <details className="rounded-xl border border-border bg-surface p-2 lg:hidden">
            <summary className="flex min-h-11 cursor-pointer items-center px-2 font-mono text-sm font-semibold">
              Chapters ({course.chapters.length})
            </summary>
            <nav aria-label="Course chapters" className="mt-2">
              <ChapterList course={course} current={chapter.slug} />
            </nav>
          </details>
          <nav
            aria-label="Course chapters"
            className="sticky top-24 hidden max-h-[calc(100vh-8rem)] overflow-y-auto lg:block"
          >
            <p className="mb-3 px-2 font-mono text-xs font-semibold tracking-wider text-muted uppercase">
              {course.title}
            </p>
            <ChapterList course={course} current={chapter.slug} />
          </nav>
        </aside>

        <article
          id={BODY_ID}
          className="mx-auto w-full min-w-0 max-w-224"
          {...searchBody(`${chapter.title} · ${course.title}`)}
        >
          <SearchFilters section="learning-notes" track={track.slug} />
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-xs text-muted">
            <span className="rounded-full border border-(--tc) bg-(--tt) px-2.5 py-1 font-semibold text-text">
              {chapterTypeLabel(chapter)}
            </span>
            {chapter.updated && (
              <>
                {' '}
                <span aria-hidden>·</span>{' '}
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays aria-hidden className="size-3.5" />
                  Last updated {formatDate(chapter.updated)}
                </span>
              </>
            )}
            {chapter.format === 'md' && (
              <>
                {' '}
                <span aria-hidden>·</span>{' '}
                <span className="inline-flex items-center gap-1.5">
                  <Clock aria-hidden className="size-3.5" />~{readingMinutes(chapter.body)} min read
                </span>
              </>
            )}
          </p>
          <h1 className="reader-title mt-3 mb-8 text-2xl leading-[1.2] font-bold sm:mb-10 sm:text-3xl lg:text-4xl">
            {chapter.title}
          </h1>
          {toc.length > 0 && (
            <details className="mb-8 rounded-xl border border-border bg-surface p-2 xl:hidden print:hidden">
              <summary className="flex min-h-11 cursor-pointer items-center gap-2 px-2 font-mono text-sm font-semibold">
                <ListTree aria-hidden className="size-4 text-(--tc)" />
                On this page ({toc.length})
              </summary>
              <nav aria-label="Page sections" className="mt-1">
                <ul className="space-y-0.5 text-sm">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className={`flex min-h-11 items-center rounded-md px-2 text-soft hover:bg-nav-active hover:text-text ${h.depth === 3 ? 'pl-6' : ''}`}
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>
          )}
          {body}
          <PrevNext prev={course.chapters[index - 1]} next={course.chapters[index + 1]} />
        </article>

        {toc.length > 0 && (
          <aside className="hidden xl:block print:hidden">
            <div className="sticky top-24">
              <Toc entries={toc.map((h) => ({ id: h.id, text: h.text, depth: h.depth }))} />
            </div>
          </aside>
        )}
      </div>
      <CodeCopy targetId={BODY_ID} />
    </div>
  );
}
