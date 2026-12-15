"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

// A YouTube link that plays over the page instead of leaving it. Closing returns the reader to the same spot.
// Any other link should keep opening in a new tab.
export function youtubeId(url: string): string | null {
  const m = url.match(/(?:v=|shorts\/|embed\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : null;
}

export default function VideoOverlay({
  url,
  title,
  className,
  children,
}: {
  url: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = youtubeId(url);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!id) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} aria-label={`Play ${title}`}>
        {children}
      </button>
      {open ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative h-[85vh] max-h-[900px] max-w-full overflow-hidden rounded-[18px] bg-black aspect-[9/16] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
              title={title}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/70 px-4 py-2 font-sans text-xs uppercase tracking-[0.2em] text-fg hover:bg-black"
            >
              Close
            </button>
          </div>
        </div>,
        document.body
      ) : null}
    </>
  );
}
