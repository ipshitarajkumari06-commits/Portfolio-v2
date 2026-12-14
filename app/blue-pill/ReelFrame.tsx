"use client";

import { useRef } from "react";

const INK = "#0F1B33";

// One photo in the UN reel. Every frame is the same size. Screenshots fit inside the frame
// without being cropped. Click the frame, or the magnifier, to see the full picture.
export default function ReelFrame({
  src,
  alt,
  href,
  contain = false,
  dup = false,
}: {
  src: string;
  alt: string;
  href?: string;
  contain?: boolean;
  dup?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        tabIndex={dup ? -1 : undefined}
        aria-label={dup ? undefined : `Enlarge: ${alt}`}
        aria-hidden={dup || undefined}
        className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-[#0F1B33]/5"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={dup ? "" : alt}
          className={`absolute inset-0 h-full w-full ${contain ? "object-contain p-2" : "object-cover"}`}
        />
        <span
          aria-hidden
          className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#FBF6EA]/90 opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{ color: INK }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
          </svg>
        </span>
      </button>

      {(
        <dialog
          ref={dialog}
          aria-label={alt}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current?.close();
          }}
          className="m-auto max-h-[92vh] max-w-[92vw] bg-transparent p-0 backdrop:bg-black/80"
        >
          <div className="grid justify-items-center gap-4 p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} className="max-h-[78vh] max-w-[88vw] rounded-sm bg-[#FBF6EA] object-contain" />
            <div className="flex items-center gap-6 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FBF6EA]">
              {href && (
                <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  View the post
                </a>
              )}
              <button type="button" onClick={() => dialog.current?.close()} className="border border-[#FBF6EA]/70 px-3 py-2">
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
