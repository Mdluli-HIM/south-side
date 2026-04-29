"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type CursorMode = "default" | "active" | "drag";

export default function SouthSideCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    const cursorElement = cursorRef.current;

    if (!cursorElement) return;

    const canUseCursor =
      window.matchMedia("(hover: hover)").matches &&
      window.matchMedia("(pointer: fine)").matches;

    if (!canUseCursor) return;

    const cursor = cursorElement;

    const moveX = gsap.quickTo(cursor, "x", {
      duration: 0.18,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(cursor, "y", {
      duration: 0.18,
      ease: "power3.out",
    });

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      opacity: 1,
    });

    function getCursorMode(target: EventTarget | null): CursorMode {
      if (!(target instanceof HTMLElement)) return "default";

      const interactive = target.closest(
        "a, button, [data-cursor], input, textarea, select",
      ) as HTMLElement | null;

      if (!interactive) return "default";

      const customCursor = interactive.getAttribute("data-cursor");

      if (customCursor?.toLowerCase() === "drag") {
        return "drag";
      }

      return "active";
    }

    function handleMouseMove(event: MouseEvent) {
      moveX(event.clientX);
      moveY(event.clientY);
      setMode(getCursorMode(event.target));
    }

    function handleMouseDown() {
      cursor.classList.add("is-pressed");
    }

    function handleMouseUp() {
      cursor.classList.remove("is-pressed");
    }

    function handleWindowLeave() {
      cursor.classList.add("is-hidden");
      cursor.classList.remove("is-pressed");
      setMode("default");
    }

    function handleWindowEnter() {
      cursor.classList.remove("is-hidden");
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleWindowLeave);
    document.addEventListener("mouseenter", handleWindowEnter);

    gsap.fromTo(
      cursor,
      {
        opacity: 0,
        scale: 0.72,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: "power3.out",
      },
    );

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleWindowLeave);
      document.removeEventListener("mouseenter", handleWindowEnter);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`south-cursor south-cursor-${mode}`}
      aria-hidden="true"
    >
      <svg
        className="south-cursor-mark"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* outer cross lines */}
        <path d="M60 3 L60 25" />
        <path d="M60 95 L60 117" />
        <path d="M3 60 L25 60" />
        <path d="M95 60 L117 60" />

        {/* outer ring */}
        <circle cx="60" cy="60" r="33" />

        {/* inner ring */}
        <circle cx="60" cy="60" r="16.5" />

        {/* inner cross spokes */}
        <path d="M60 27 L60 43" />
        <path d="M60 77 L60 93" />
        <path d="M27 60 L43 60" />
        <path d="M77 60 L93 60" />
      </svg>
    </div>
  );
}
