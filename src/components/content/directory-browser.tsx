'use client';

import { ExternalLink } from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { buttonClass } from '@/components/ui/styles';
import { LETTERS } from '@/lib/directory';
import { trackClass } from '@/lib/nav';

export interface DirectoryItem {
  /** "<track>--<slug>": the card's DOM id and page anchor. */
  id: string;
  track: string;
  trackName: string;
  title: string;
  letter: string;
  summary: string;
  resources: { title: string; url: string }[];
  updated?: string;
}

const pill = (active: boolean) =>
  `inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
    active
      ? 'border-(--tc) bg-(--tt) text-text'
      : 'border-border bg-surface text-soft hover:bg-nav-active hover:text-text'
  }`;

function domain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/**
 * A to Z bar, track filter and text filter over the topics. `explanations[i]` is
 * the server-rendered explanation of `items[i]`; items arrive sorted by title.
 */
export function DirectoryBrowser({
  items,
  explanations,
  tracks,
}: {
  items: DirectoryItem[];
  explanations: ReactNode[];
  tracks: { slug: string; name: string }[];
}) {
  const [track, setTrack] = useState('all');
  const [letter, setLetter] = useState('all');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<Set<string>>(() => new Set());

  // A link to "#<track>--<topic>" (track hub, search result) opens that topic.
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const item = items.find((i) => i.id === id);
      if (!item) return;
      setTrack('all');
      setLetter('all');
      setQuery('');
      setOpen((prev) => new Set(prev).add(id));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [items]);

  const needle = query.trim().toLowerCase();
  // Letters are enabled by what the track and text filters leave, so no letter leads to nothing.
  const inScope = useMemo(
    () =>
      items
        .map((item, index) => ({ item, index }))
        .filter(
          ({ item }) =>
            (track === 'all' || item.track === track) &&
            (!needle ||
              item.title.toLowerCase().includes(needle) ||
              item.summary.toLowerCase().includes(needle)),
        ),
    [items, track, needle],
  );
  const lettersWithItems = new Set(inScope.map(({ item }) => item.letter));
  const visible = inScope.filter(({ item }) => letter === 'all' || item.letter === letter);
  const groups = [...new Set(visible.map(({ item }) => item.letter))];
  const alphabet = lettersWithItems.has('#') ? [...LETTERS, '#'] : LETTERS;

  function toggle(id: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const trackCount = (slug: string) => items.filter((i) => i.track === slug).length;

  return (
    <div>
      <div role="group" aria-label="Filter by track" className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={track === 'all'}
          onClick={() => setTrack('all')}
          className={pill(track === 'all')}
        >
          All
          <span className="rounded-full bg-panel px-2 text-xs text-muted">{items.length}</span>
        </button>
        {tracks.map((t) => (
          <button
            key={t.slug}
            type="button"
            aria-pressed={track === t.slug}
            onClick={() => setTrack(t.slug)}
            className={`${trackClass(t.slug)} ${pill(track === t.slug)}`}
          >
            <span aria-hidden className="size-2.5 rounded-[3px] bg-(--tc)" />
            {t.name}
            <span className="rounded-full bg-panel px-2 text-xs text-muted">
              {trackCount(t.slug)}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="directory-filter">
          Filter topics
        </label>
        <input
          id="directory-filter"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter topics..."
          className="min-h-11 w-full max-w-xs rounded-md border border-border bg-surface px-3 text-text placeholder:text-muted"
        />
        <p className="text-sm text-muted" aria-live="polite">
          {visible.length} of {items.length}
        </p>
      </div>

      <div role="group" aria-label="Jump to letter" className="mt-4 flex flex-wrap gap-1">
        <button
          type="button"
          aria-pressed={letter === 'all'}
          onClick={() => setLetter('all')}
          className={`min-h-11 min-w-11 rounded-md border px-2 text-sm font-semibold ${
            letter === 'all'
              ? 'border-text bg-nav-active text-text'
              : 'border-border bg-surface text-soft hover:text-text'
          }`}
        >
          A–Z
        </button>
        {alphabet.map((l) => {
          const enabled = lettersWithItems.has(l);
          return (
            <button
              key={l}
              type="button"
              disabled={!enabled}
              aria-pressed={letter === l}
              aria-label={`Topics starting with ${l}`}
              onClick={() => setLetter(letter === l ? 'all' : l)}
              className={`min-h-11 min-w-11 rounded-md border text-sm font-semibold ${
                letter === l
                  ? 'border-text bg-nav-active text-text'
                  : enabled
                    ? 'border-border bg-surface text-text hover:bg-nav-active'
                    : 'cursor-not-allowed border-transparent text-muted/50'
              }`}
            >
              {l}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 rounded-lg border-2 border-dashed border-dash px-6 py-8 text-center text-muted">
          No topics match these filters.
        </p>
      ) : (
        <div className="mt-4 space-y-8">
          {groups.map((l) => (
            <section key={l} aria-labelledby={`letter-${l === '#' ? 'other' : l}`}>
              <h2
                id={`letter-${l === '#' ? 'other' : l}`}
                className="mb-3 border-b border-border pb-1 font-heading text-2xl text-text"
              >
                {l}
              </h2>
              <ul className="space-y-3">
                {visible
                  .filter(({ item }) => item.letter === l)
                  .map(({ item, index }) => {
                    const isOpen = open.has(item.id);
                    return (
                      <li
                        key={item.id}
                        className={`${trackClass(item.track)} rounded-lg border border-border border-l-4 border-l-(--tc) bg-surface p-4 sm:p-5`}
                      >
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h3 id={item.id} className="scroll-mt-24 text-lg">
                            {item.title}
                          </h3>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-(--tc) bg-(--tt) px-2.5 py-0.5 text-xs font-semibold text-text">
                            <span aria-hidden className="size-2 rounded-[2px] bg-(--tc)" />
                            {item.trackName}
                          </span>
                        </div>
                        <p className="mt-2 text-soft">{item.summary}</p>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`${item.id}-more`}
                          onClick={() => toggle(item.id)}
                          className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-text underline-offset-4 hover:underline print:hidden"
                        >
                          {isOpen ? 'Hide explanation' : 'Show explanation and links'}
                        </button>
                        <div
                          id={`${item.id}-more`}
                          className={isOpen ? 'mt-1' : 'hidden print:block'}
                        >
                          {explanations[index]}
                          {item.resources.length > 0 && (
                            <div className="mt-4">
                              <p className="text-sm font-semibold text-muted">Learn more</p>
                              <ul className="mt-1 space-y-1">
                                {item.resources.map((r) => (
                                  <li key={r.url}>
                                    <a
                                      href={r.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={`${buttonClass.secondary} !min-h-11 w-full justify-start sm:w-auto`}
                                    >
                                      <ExternalLink aria-hidden className="size-4 shrink-0" />
                                      <span>{r.title}</span>
                                      <span className="text-xs font-normal text-muted">
                                        {domain(r.url)}
                                      </span>
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {item.updated && (
                            <p className="mt-3 text-xs text-muted">Last updated {item.updated}</p>
                          )}
                        </div>
                      </li>
                    );
                  })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
