"use client";

import { useRef, type ReactNode } from "react";

// Wraps a picture in a button that opens it at full size in a native dialog.
// The picture keeps its place in the grid; the dialog shows the whole image, uncropped.
// Escape or a click outside the picture closes it.
export default function ZoomPicture({ src, alt, fit, children }: { src: string; alt: string; fit?: "contain"; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label={`Enlarge: ${alt}`}
        onClick={() => dialog.current?.showModal()}
        className="block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto max-h-[92vh] max-w-[94vw] bg-black p-0 backdrop:bg-black/90"
      >
        <img
          src={src}
          alt={alt}
          style={{ width: "min(94vw, 1400px)", height: "auto", maxHeight: "88vh" }}
          className={`block ${fit === "contain" ? "object-contain" : "object-cover"}`}
        />
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="absolute right-3 top-3 rounded-full bg-black/70 px-4 py-2 font-sans text-[13px] text-white"
        >
          Close
        </button>
      </dialog>
    </>
  );
}
