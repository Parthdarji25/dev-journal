import path from 'node:path';
import { EmptyState } from '@/components/ui/empty-state';
import { containerClass } from '@/components/ui/styles';
import { getContent } from '@/lib/content';
import { renderMarkdown } from '@/lib/content/markdown/render';
import { entryId, letterOf } from '@/lib/directory';
import { CodeCopy } from './code-copy';
import { DirectoryBrowser } from './directory-browser';
import { searchBody } from './section-page';

/** The Learning Directory page: every track's topics in one A to Z list. */
export async function DirectoryView() {
  const content = getContent();
  const meta = content.sections.find((s) => s.slug === 'learning-directory');
  const entries = content.directory;
  const trackName = new Map(content.tracks.map((t) => [t.slug, t]));

  const explanations = await Promise.all(
    entries.map((e) =>
      renderMarkdown(e.body, {
        resolveAsset: (src) =>
          `/${path.posix.normalize(`content/learning-directory/${e.track}/${src}`)}`,
      }),
    ),
  );
  const presentTracks = [...new Set(entries.map((e) => e.track))];

  return (
    <div className={containerClass}>
      <header className="pt-10 pb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">{meta?.name ?? 'Learning Directory'}</h1>
        {meta && <p className="mt-2 text-lg text-soft">{meta.description}</p>}
      </header>

      {entries.length === 0 ? (
        <EmptyState>The directory is coming soon.</EmptyState>
      ) : (
        <div id="directory-list" {...searchBody('Learning Directory')}>
          <span hidden data-pagefind-filter="section:learning-directory" />
          {presentTracks.map((t) => (
            <span key={t} hidden data-pagefind-filter={`track:${t}`} />
          ))}
          <DirectoryBrowser
            tracks={content.tracks.map((t) => ({ slug: t.slug, name: t.shortName }))}
            items={entries.map((e) => ({
              id: entryId(e.track, e.slug),
              track: e.track,
              trackName: trackName.get(e.track)?.name ?? e.track,
              title: e.title,
              letter: letterOf(e.title),
              summary: e.summary,
              resources: e.resources,
              updated: e.updated,
            }))}
            explanations={explanations.map((x, i) => (
              <div
                key={entries[i]?.slug}
                className="prose-content"
                dangerouslySetInnerHTML={{ __html: x.html }}
              />
            ))}
          />
          <CodeCopy targetId="directory-list" />
        </div>
      )}
    </div>
  );
}
