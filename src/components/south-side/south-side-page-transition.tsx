"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type TransitionAsset = {
  src: string;
  alt: string;
};

const TRANSITION_ASSETS = {
  default: {
    src: "/images/sections/hero/hero-look-01.png",
    alt: "South Side transition image",
  },
  contact: {
    src: "/images/sections/hero/hero-look-02.png",
    alt: "South Side contact transition image",
  },
  shop: {
    src: "/images/sections/hero/hero-look-01.png",
    alt: "South Side shop transition image",
  },
  studio: {
    src: "/images/sections/hero/hero-look-02.png",
    alt: "South Side studio transition image",
  },
};

function getTransitionAsset(pathname: string): TransitionAsset {
  if (pathname.startsWith("/contact")) return TRANSITION_ASSETS.contact;
  if (pathname.startsWith("/shop")) return TRANSITION_ASSETS.shop;
  if (pathname.startsWith("/studio")) return TRANSITION_ASSETS.studio;

  return TRANSITION_ASSETS.default;
}

export function SouthSidePageTransition() {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const markRef = useRef<HTMLDivElement | null>(null);
  const firstLoadRef = useRef(true);

  const asset = getTransitionAsset(pathname || "/");

  useEffect(() => {
    const overlay = overlayRef.current;
    const media = mediaRef.current;
    const grid = gridRef.current;
    const mark = markRef.current;

    if (!overlay || !media || !grid || !mark) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          gsap.set(overlay, {
            autoAlpha: 0,
            display: "none",
            pointerEvents: "none",
            clearProps: "clipPath",
          });
        },
      });

      gsap.set(overlay, {
        display: "block",
        autoAlpha: 1,
        pointerEvents: "auto",
        clipPath: "inset(0% 0% 0% 0%)",
      });

      gsap.set(grid, { autoAlpha: 0 });
      gsap.set(media, {
        autoAlpha: 0,
        y: 28,
        scale: 0.92,
        rotate: -2,
      });
      gsap.set(mark, {
        autoAlpha: 0,
        scale: 0.84,
      });

      tl.to(grid, {
        autoAlpha: 1,
        duration: 0.28,
      })
        .to(
          media,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotate: 0,
            duration: 0.7,
          },
          0.04,
        )
        .to(
          mark,
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.42,
          },
          0.12,
        )
        .to(
          media,
          {
            y: -10,
            duration: 0.45,
            ease: "power1.inOut",
          },
          0.78,
        )
        .to(
          overlay,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: firstLoadRef.current ? 0.95 : 0.85,
            ease: "power4.inOut",
          },
          firstLoadRef.current ? 1.02 : 0.82,
        )
        .to(
          media,
          {
            autoAlpha: 0,
            y: -20,
            scale: 0.98,
            duration: 0.3,
            ease: "power2.in",
          },
          "<",
        )
        .to(
          mark,
          {
            autoAlpha: 0,
            duration: 0.18,
          },
          "<",
        );
    }, overlay);

    firstLoadRef.current = false;

    return () => ctx.revert();
  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      className="south-transition-overlay"
      aria-hidden="true"
    >
      <div ref={gridRef} className="south-transition-grid" />

      <div className="south-transition-inner">
        <div ref={mediaRef} className="south-transition-media">
          <Image
            src={asset.src}
            alt={asset.alt}
            width={420}
            height={620}
            priority
            className="south-transition-image"
          />
        </div>

        <div ref={markRef} className="south-transition-mark">
          <span className="south-transition-mark-line south-transition-mark-line-h" />
          <span className="south-transition-mark-line south-transition-mark-line-v" />
          <span className="south-transition-mark-ring south-transition-mark-ring-outer" />
          <span className="south-transition-mark-ring south-transition-mark-ring-inner" />
        </div>
      </div>
    </div>
  );
}
