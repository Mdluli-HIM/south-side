"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const INITIAL_LOADER_KEY = "south-side-initial-loader-seen-v1";

export function SouthSideLoaderSystem() {
  const pathname = usePathname();

  const rootRef = useRef<HTMLDivElement | null>(null);
  const imageShellRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const countRef = useRef<HTMLSpanElement | null>(null);
  const markRef = useRef<HTMLDivElement | null>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    const imageShell = imageShellRef.current;
    const progress = progressRef.current;
    const count = countRef.current;
    const mark = markRef.current;

    if (!root || !imageShell || !progress || !count || !mark) return;

    const isFirstRender = !hasMountedRef.current;
    hasMountedRef.current = true;

    const storedTheme =
      typeof window !== "undefined"
        ? window.localStorage.getItem("south-theme")
        : null;

    root.dataset.theme = storedTheme === "forest" ? "forest" : "sand";

    const hasSeenInitialLoader =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(INITIAL_LOADER_KEY) === "true";

    if (isFirstRender && hasSeenInitialLoader) {
      gsap.set(root, {
        autoAlpha: 0,
        display: "none",
        pointerEvents: "none",
      });

      return;
    }

    const isInitialLoader = isFirstRender && !hasSeenInitialLoader;

    if (isInitialLoader) {
      window.sessionStorage.setItem(INITIAL_LOADER_KEY, "true");
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const previousOverflow = document.body.style.overflow;

    if (isInitialLoader) {
      document.body.style.overflow = "hidden";
    }

    const ctx = gsap.context(() => {
      gsap.killTweensOf([root, imageShell, progress, count, mark]);

      const counter = {
        value: 0,
      };

      count.textContent = "00";

      gsap.set(root, {
        display: "grid",
        autoAlpha: 1,
        pointerEvents: "auto",
        clipPath: "inset(0% 0% 0% 0%)",
      });

      gsap.set(progress, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      gsap.set(imageShell, {
        autoAlpha: 0,
        y: 28,
        scale: 0.88,
        rotate: -2,
      });

      gsap.set(mark, {
        autoAlpha: 0,
        scale: 0.82,
        rotate: -10,
      });

      gsap.set(".south-loader-brand, .south-loader-meta span", {
        autoAlpha: 0,
        y: 12,
      });

      if (prefersReducedMotion) {
        gsap.to(root, {
          autoAlpha: 0,
          display: "none",
          duration: 0.25,
          delay: isInitialLoader ? 1 : 0.15,
          onComplete: () => {
            root.style.pointerEvents = "none";
            document.body.style.overflow = previousOverflow;
          },
        });

        return;
      }

      const totalDuration = isInitialLoader ? 10 : 1.25;
      const exitStart = isInitialLoader ? 9.1 : 0.58;

      gsap.to(counter, {
        value: 100,
        duration: isInitialLoader ? 9 : 0.72,
        ease: "none",
        onUpdate: () => {
          count.textContent = String(Math.round(counter.value)).padStart(
            2,
            "0",
          );
        },
      });

      gsap.to(progress, {
        scaleX: 1,
        duration: isInitialLoader ? 9 : 0.72,
        ease: "none",
      });

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
        onComplete: () => {
          gsap.set(root, {
            autoAlpha: 0,
            display: "none",
            pointerEvents: "none",
            clearProps: "clipPath",
          });

          document.body.style.overflow = previousOverflow;
        },
      });

      timeline
        .to(".south-loader-brand", {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
        })
        .to(
          imageShell,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotate: 0,
            duration: isInitialLoader ? 1.15 : 0.42,
            ease: "expo.out",
          },
          0.05,
        )
        .to(
          mark,
          {
            autoAlpha: 1,
            scale: 1,
            rotate: 0,
            duration: 0.55,
            ease: "expo.out",
          },
          0.18,
        )
        .to(
          ".south-loader-meta span",
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.75,
          },
          0.25,
        )
        .to(
          imageShell,
          {
            y: isInitialLoader ? -12 : -4,
            scale: isInitialLoader ? 1.035 : 1.01,
            duration: isInitialLoader ? 7.6 : 0.4,
            ease: "sine.inOut",
          },
          1.05,
        )
        .to(
          mark,
          {
            rotate: 90,
            scale: 0.92,
            duration: isInitialLoader ? 1.4 : 0.34,
            ease: "power3.inOut",
          },
          exitStart - 0.28,
        )
        .to(
          imageShell,
          {
            autoAlpha: 0,
            y: -22,
            scale: 0.96,
            duration: 0.42,
            ease: "power2.in",
          },
          exitStart,
        )
        .to(
          mark,
          {
            autoAlpha: 0,
            scale: 0.75,
            duration: 0.28,
            ease: "power2.in",
          },
          exitStart,
        )
        .to(
          root,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: totalDuration - exitStart,
            ease: "expo.inOut",
          },
          exitStart,
        );
    }, root);

    return () => {
      ctx.revert();

      if (isInitialLoader) {
        document.body.style.overflow = previousOverflow;
      }
    };
  }, [pathname]);

  return (
    <div
      ref={rootRef}
      className="south-loader"
      data-theme="sand"
      aria-hidden="true"
    >
      <div className="south-loader-grid" />

      <div className="south-loader-inner">
        <p className="south-loader-brand">South Side</p>

        <div ref={imageShellRef} className="south-loader-image-shell">
          <Image
            src="/images/collection/collection-image.png"
            alt="South Side loading image"
            width={520}
            height={720}
            priority
            className="south-loader-image"
          />
        </div>

        <div ref={markRef} className="south-loader-mark">
          <span className="south-loader-mark-line south-loader-mark-line-h" />
          <span className="south-loader-mark-line south-loader-mark-line-v" />
          <span className="south-loader-mark-ring south-loader-mark-ring-outer" />
          <span className="south-loader-mark-ring south-loader-mark-ring-inner" />
        </div>

        <div className="south-loader-meta">
          <span>Collection system</span>
          <span>Cape Town / South Side</span>
          <span>
            Loading <span ref={countRef}>00</span>
          </span>
        </div>

        <div className="south-loader-progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </div>
    </div>
  );
}
