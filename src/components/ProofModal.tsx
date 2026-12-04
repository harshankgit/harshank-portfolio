"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { etharaProof } from "@/data/profile";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, ImageIcon, ShieldIcon } from "./icons";

const LAST = etharaProof.length - 1;

/**
 * "View dashboard proof" button plus the lightbox it opens.
 *
 * Built on a native <dialog> opened with showModal(), which supplies the
 * focus trap, Esc-to-close and an inert background without a custom
 * implementation. Arrow keys and horizontal swipes move between shots.
 */
export default function ProofModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);

  const shot = etharaProof[index];

  const open = useCallback(() => {
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => {
    dialog.current?.close();
  }, []);

  const step = useCallback((delta: number) => {
    setIndex((current) => {
      const next = current + delta;
      if (next < 0) return LAST;
      if (next > LAST) return 0;
      return next;
    });
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="mt-6 inline-flex items-center gap-2 rounded-md border border-accent-soft bg-accent-soft/30 px-4 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent-soft/60"
      >
        <ImageIcon />
        View dashboard proof
        <span className="font-mono text-xs font-normal opacity-70">
          {etharaProof.length} screenshots
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label="Ethara AI dashboard screenshots"
        onClose={() => {
          document.body.style.overflow = "";
        }}
        onClick={(event) => {
          // Clicks that land on the dialog itself are backdrop clicks.
          if (event.target === dialog.current) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          }
        }}
        className="m-auto max-h-[94vh] w-[min(1120px,96vw)] overflow-y-auto rounded-xl border border-line bg-surface p-0 text-fg"
        style={{ boxShadow: "var(--shadow-modal)" }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line/70 px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-fg">{shot.title}</h2>
            <p className="mt-0.5 font-mono text-xs text-muted">
              Ethara AI · Orion · {index + 1} of {etharaProof.length}
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line bg-raised text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <CloseIcon />
          </button>
        </div>

        <div
          className="bg-ink/60 p-3 sm:p-5"
          onPointerDown={(event) => {
            swipeStart.current = event.clientX;
          }}
          onPointerUp={(event) => {
            const start = swipeStart.current;
            swipeStart.current = null;
            if (start === null) return;
            const travel = event.clientX - start;
            if (Math.abs(travel) > 50) step(travel < 0 ? 1 : -1);
          }}
        >
          <Image
            key={shot.src}
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.title}
            sizes="(min-width: 1120px) 1040px, 94vw"
            priority={index === 0}
            className="mx-auto h-auto w-full rounded-lg border border-line"
          />
        </div>

        <div className="px-5 py-4">
          <p className="text-sm leading-relaxed text-muted">{shot.caption}</p>

          <div className="mt-4 flex flex-col gap-3 border-t border-line/70 pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <p className="inline-flex max-w-md items-start gap-2 text-xs leading-snug text-muted">
              <ShieldIcon className="mt-px h-4 w-4 shrink-0 text-accent" />
              Colleague names, email addresses and internal task IDs are permanently
              blurred. Only my own figures are left readable.
            </p>

            <div className="flex items-center justify-center gap-2 sm:ml-auto">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous screenshot"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-raised text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronLeftIcon />
              </button>
              <span className="font-mono text-xs text-muted">
                {index + 1} / {etharaProof.length}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next screenshot"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-raised text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronRightIcon />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
