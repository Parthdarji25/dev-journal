'use client';

import { ExternalLink, X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { buttonClass } from '@/components/ui/styles';
import { trackClass } from '@/lib/nav';
import { CodeCopy } from './code-copy';

export interface DirectoryModalItem {
  id: string;
  track: string;
  trackName: string;
  title: string;
  summary: string;
  resources: { title: string; url: string }[];
  updated?: string;
}

function domain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** The explanation, the "Learn more" links and the last-updated line of one topic. */
export function DirectoryDetails({
  item,
  explanation,
}: {
  item: DirectoryModalItem;
  explanation: ReactNode;
}) {
  return (
    <>
      {explanation}
      {item.resources.length > 0 && (
        <div className="mt-5">
          <p className="text-sm font-semibold text-muted">Learn more</p>
          <ul className="mt-1 space-y-1">
            {item.resources.map((r) => (
              <li key={r.url}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonClass.secondary} !min-h-11 w-full justify-start py-2 text-left sm:w-auto`}
                >
                  <ExternalLink aria-hidden className="size-4 shrink-0" />
                  <span className="min-w-0 break-words">{r.title}</span>
                  <span className="shrink-0 text-xs font-normal text-muted">{domain(r.url)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {item.updated && <p className="mt-4 text-xs text-muted">Last updated {item.updated}</p>}
    </>
  );
}

/**
 * A modal with one topic's explanation and links. Mount it to open it, unmount it
 * to close it. It is a centred card on desktop and a full-width bottom sheet on
 * phones. Esc, the close button and a click on the backdrop all call `onClose`.
 */
export function DirectoryModal({
  item,
  explanation,
  onClose,
}: {
  item: DirectoryModalItem;
  explanation: ReactNode;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `${item.id}-modal-title`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    // The page behind must not scroll while the modal is open.
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // No dialog.close() here: React's dev-mode double effect would close the modal at once
    // (and fire onClose). Unmounting removes the dialog from the page by itself.
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`${trackClass(item.track)} m-auto max-h-[85dvh] w-[min(42rem,calc(100%-2rem))] max-w-none flex-col overflow-hidden rounded-xl border border-border border-t-4 border-t-(--tc) bg-surface p-0 text-text shadow-2xl backdrop:bg-black/50 open:flex max-sm:mb-0 max-sm:max-h-[92dvh] max-sm:w-full max-sm:rounded-b-none`}
    >
      <div className="flex items-start gap-3 border-b border-border px-4 py-3 sm:px-6 sm:py-4">
        <div className="min-w-0 flex-1">
          <h2 id={titleId} className="text-xl leading-snug font-bold break-words">
            {item.title}
          </h2>
          <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-(--tc) bg-(--tt) px-2.5 py-0.5 text-xs font-semibold text-text">
            <span aria-hidden className="size-2 rounded-[2px] bg-(--tc)" />
            {item.trackName}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className={`${buttonClass.ghost} shrink-0 !px-0 min-w-11`}
        >
          <X aria-hidden className="size-5" />
        </button>
      </div>
      <div
        id="directory-modal-body"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6"
      >
        <p className="text-soft">{item.summary}</p>
        <div className="mt-3">
          <DirectoryDetails item={item} explanation={explanation} />
        </div>
        <CodeCopy targetId="directory-modal-body" />
      </div>
    </dialog>
  );
}
