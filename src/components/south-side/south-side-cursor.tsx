"use client";

import { useEffect, useRef } from "react";

export default function SouthSideCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const isPointer = useRef(false);
  const isPressed = useRef(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    if (!isFinePointer) {
      cursor.style.display = "none";
      return;
    }

    document.documentElement.classList.add("south-cursor-ready");

    const clickableSelector =
      'a, button, input, textarea, select, summary, [role="button"], [data-cursor], .cross-nav-button, .about-contact-cta, .south-contact-service-item, .south-contact-link';

    const setCursorState = (eventTarget: EventTarget | null) => {
      if (!(eventTarget instanceof HTMLElement)) {
        isPointer.current = false;
        cursor.dataset.pointer = "false";
        return;
      }

      const clickable = eventTarget.closest(clickableSelector);
      isPointer.current = Boolean(clickable);
      cursor.dataset.pointer = clickable ? "true" : "false";
    };

    const handlePointerMove = (event: PointerEvent) => {
      target.current.x = event.clientX;
      target.current.y = event.clientY;

      cursor.dataset.visible = "true";
      setCursorState(event.target);
    };

    const handlePointerOver = (event: PointerEvent) => {
      cursor.dataset.visible = "true";
      setCursorState(event.target);
    };

    const handlePointerLeaveWindow = () => {
      cursor.dataset.visible = "false";
    };

    const handlePointerEnterWindow = () => {
      cursor.dataset.visible = "true";
    };

    const handlePointerDown = () => {
      isPressed.current = true;
      cursor.dataset.pressed = "true";
    };

    const handlePointerUp = () => {
      isPressed.current = false;
      cursor.dataset.pressed = "false";
    };

    const animate = () => {
      const speed = isPointer.current ? 0.32 : 0.22;

      current.current.x += (target.current.x - current.current.x) * speed;
      current.current.y += (target.current.y - current.current.y) * speed;

      const pointerScale = isPointer.current ? 1.18 : 1;
      const pressedScale = isPressed.current ? 0.86 : 1;
      const scale = pointerScale * pressedScale;

      cursor.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%) scale(${scale})`;

      rafRef.current = window.requestAnimationFrame(animate);
    };

    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("mouseleave", handlePointerLeaveWindow);
    document.addEventListener("mouseenter", handlePointerEnterWindow);

    rafRef.current = window.requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove("south-cursor-ready");

      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handlePointerLeaveWindow);
      document.removeEventListener("mouseenter", handlePointerEnterWindow);

      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="south-custom-cursor"
      data-visible="false"
      data-pointer="false"
      data-pressed="false"
      aria-hidden="true"
    >
      <span className="south-custom-cursor-line south-custom-cursor-line-h" />
      <span className="south-custom-cursor-line south-custom-cursor-line-v" />
      <span className="south-custom-cursor-ring south-custom-cursor-ring-outer" />
      <span className="south-custom-cursor-ring south-custom-cursor-ring-inner" />
      <span className="south-custom-cursor-dot" />
    </div>
  );
}
