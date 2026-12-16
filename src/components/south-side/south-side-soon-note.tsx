"use client";

import {
  type ReactNode,
  type SyntheticEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

const SOON_TITLE = "Ordering opens soon on Instagram.";

type SoonNoteProps = {
  detail?: string;
  onClose: () => void;
};

// Keeps events inside the note from reaching page handlers through the
// React tree (e.g. the product page's wheel and swipe navigation).
const stop = (event: SyntheticEvent) => event.stopPropagation();

/** Small "Ordering opens soon" dialog: focus moves in, Escape closes. */
function SoonNote({ detail, onClose }: SoonNoteProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const detailId = useId();
  // Latest onClose without re-running the effect (and refocusing) on every
  // parent render.
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });

    // Capture phase, so page-level shortcuts (product arrows, the About
    // sheet's Escape) never see keys while the note is open. Default
    // actions such as Enter on the Close button still happen.
    function handleKeyDown(event: KeyboardEvent) {
      event.stopPropagation();

      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      // Close is the only control, so Tab stays on it.
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, []);

  return createPortal(
    <div
      className="south-soon-note"
      onPointerDown={stop}
      onPointerUp={stop}
      onWheel={stop}
      onKeyDown={stop}
      onClick={stop}
    >
      <div
        className="south-soon-note-scrim"
        aria-hidden="true"
        onClick={onClose}
      />

      <section
        className="south-soon-note-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={detail ? detailId : undefined}
      >
        <div className="south-soon-note-top">
          <p className="south-soon-note-kicker">Xibelani / Orders</p>

          <button
            ref={closeRef}
            type="button"
            className="south-soon-note-close"
            aria-label="Close"
            data-cursor="CLOSE"
            onClick={onClose}
          >
            <span className="south-soon-note-close-glyph" aria-hidden="true">
              <span className="south-soon-note-close-line south-soon-note-close-line-one" />
              <span className="south-soon-note-close-line south-soon-note-close-line-two" />
            </span>
          </button>
        </div>

        <p id={titleId} className="south-soon-note-title">
          {SOON_TITLE}
        </p>

        {detail && (
          <p id={detailId} className="south-soon-note-detail">
            {detail}
          </p>
        )}
      </section>
    </div>,
    document.body,
  );
}

type OrderActionProps = {
  /** Real destination, or null while ordering is closed (see config). */
  href: string | null;
  /** Second line of the note, e.g. which piece this is. */
  note?: string;
  /** Open href in a new tab (Instagram). Leave off for email links. */
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  cursor?: string;
  children: ReactNode;
};

/**
 * An order or contact control. With a real href it is a normal link; while
 * ordering is closed it is a button that opens the "opens soon" note and
 * hands focus back to itself when the note closes.
 */
export function OrderAction({
  href,
  note,
  external = false,
  className,
  ariaLabel,
  cursor,
  children,
}: OrderActionProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  if (href) {
    return (
      <a
        href={href}
        className={className}
        aria-label={ariaLabel}
        data-cursor={cursor}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={className}
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        data-cursor={cursor}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>

      {open && (
        <SoonNote
          detail={note}
          onClose={() => {
            setOpen(false);
            triggerRef.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </>
  );
}
