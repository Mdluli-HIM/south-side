"use client";

import { type PointerEvent, type WheelEvent, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { studioArchiveItems } from "./south-side-studio-data";

gsap.registerPlugin(ScrollTrigger);

const infiniteGallery = [
  ...studioArchiveItems,
  ...studioArchiveItems,
  ...studioArchiveItems,
];

const studioImageFallbacks: Record<string, string> = {
  fabric: "/images/sections/hero/hero-look-01.png",
  modern: "/images/sections/hero/hero-look-02.png",
};

function canUseDesktopGallery() {
  if (typeof window === "undefined") return false;

  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getStudioImage(item: (typeof studioArchiveItems)[number]) {
  return studioImageFallbacks[item.slug] || item.image;
}

export default function SouthSideStudio() {
  const router = useRouter();
  const root = useRef<HTMLElement>(null);
  const galleryViewportRef = useRef<HTMLDivElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);

  const galleryMotion = useRef({
    current: 0,
    target: 0,
    startX: 0,
    startY: 0,
    startTarget: 0,
    dragging: false,
    hasMoved: false,
    clickedSlug: "",
    singleWidth: 0,
    raf: 0,
  });

  const featuredStudioImage =
    studioArchiveItems[1]?.image || "/images/sections/hero/hero-look-02.png";

  const secondaryStudioImage = "/images/sections/hero/hero-look-01.png";

  useEffect(() => {
    if (!canUseDesktopGallery()) {
      gsap.set(galleryTrackRef.current, {
        x: 0,
        clearProps: "transform",
      });

      return;
    }

    const trackElement = galleryTrackRef.current;
    const viewportElement = galleryViewportRef.current;

    if (!trackElement || !viewportElement) return;

    const track = trackElement as HTMLDivElement;
    const state = galleryMotion.current;

    function measure() {
      const width = track.scrollWidth / 3;

      state.singleWidth = width;

      if (width > 0 && state.current === 0 && state.target === 0) {
        state.current = -width;
        state.target = -width;

        gsap.set(track, {
          x: state.current,
        });
      }
    }

    function wrapPosition() {
      const width = state.singleWidth;

      if (!width) return;

      if (state.current <= -width * 2) {
        state.current += width;
        state.target += width;
      }

      if (state.current >= 0) {
        state.current -= width;
        state.target -= width;
      }
    }

    function tick() {
      state.current += (state.target - state.current) * 0.085;

      wrapPosition();

      gsap.set(track, {
        x: state.current,
        force3D: true,
      });

      state.raf = window.requestAnimationFrame(tick);
    }

    measure();

    const resizeObserver = new ResizeObserver(measure);

    resizeObserver.observe(track);
    window.addEventListener("resize", measure);

    state.raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(state.raf);
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  function handleGalleryWheel(event: WheelEvent<HTMLDivElement>) {
    if (!canUseDesktopGallery()) return;

    event.preventDefault();

    const state = galleryMotion.current;
    const mainDelta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;

    state.target -= mainDelta * 1.35;
  }

  function handleGalleryPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!canUseDesktopGallery()) return;

    const state = galleryMotion.current;
    const target = event.target as HTMLElement | null;
    const clickedCard = target?.closest(
      "[data-studio-slug]",
    ) as HTMLElement | null;

    state.dragging = true;
    state.hasMoved = false;
    state.clickedSlug = clickedCard?.dataset.studioSlug || "";
    state.startX = event.clientX;
    state.startY = event.clientY;
    state.startTarget = state.target;

    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.classList.add("is-dragging");
  }

  function handleGalleryPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!canUseDesktopGallery()) return;

    const state = galleryMotion.current;

    if (!state.dragging) return;

    const distanceX = event.clientX - state.startX;
    const distanceY = event.clientY - state.startY;

    if (Math.abs(distanceX) > 8 || Math.abs(distanceY) > 8) {
      state.hasMoved = true;
    }

    state.target = state.startTarget + distanceX * 1.25;
  }

  function handleGalleryPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!canUseDesktopGallery()) return;

    const state = galleryMotion.current;
    const shouldOpenArchive = state.clickedSlug && !state.hasMoved;

    state.dragging = false;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    event.currentTarget.classList.remove("is-dragging");

    if (shouldOpenArchive) {
      const slug = state.clickedSlug;

      state.clickedSlug = "";

      gsap.to(".studio-gallery-card", {
        opacity: 0.55,
        duration: 0.22,
        ease: "power2.out",
        onComplete: () => {
          router.push(`/studio/${slug}`);
        },
      });

      return;
    }

    window.setTimeout(() => {
      state.hasMoved = false;
      state.clickedSlug = "";
    }, 100);
  }

  function handleMobileGalleryClick(slug: string, isKeyboard: boolean) {
    // Desktop mouse clicks open stories from the drag handlers instead;
    // keyboard activation (Enter/Space, detail 0) must always open.
    if (canUseDesktopGallery() && !isKeyboard) return;

    router.push(`/studio/${slug}`);
  }

  useGSAP(
    () => {
      gsap.from(".studio-plus", {
        x: -18,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      });

      gsap.from(
        ".studio-page-one .studio-kicker, .studio-page-one .studio-intro-copy > *",
        {
          y: 22,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
        },
      );

      gsap.from(".studio-gallery-card", {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.025,
        delay: 0.18,
        ease: "power3.out",
      });

      gsap.from(".studio-archive-instruction > *", {
        y: 12,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        delay: 0.32,
        ease: "power3.out",
      });

      gsap.from(".studio-footer-line > *", {
        y: 14,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        delay: 0.35,
        ease: "power3.out",
      });

      gsap.from(".studio-page-two .studio-detail-meta > *", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".studio-page-two",
          start: "top 72%",
        },
      });

      gsap.from(".studio-large-image-wrap", {
        y: 50,
        opacity: 0,
        scale: 0.97,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".studio-page-two",
          start: "top 70%",
        },
      });

      gsap.from(".studio-detail-small-image-wrap", {
        y: 44,
        opacity: 0,
        scale: 0.96,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".studio-detail-small-image-wrap",
          start: "top 86%",
        },
      });

      gsap.to(".studio-large-image", {
        yPercent: -8,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: ".studio-page-two",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".studio-gallery-card:nth-child(3n + 1)", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".studio-page-one",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".studio-gallery-card:nth-child(3n + 2)", {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: ".studio-page-one",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".studio-gallery-card:nth-child(3n + 3)", {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: ".studio-page-one",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    },
    { scope: root },
  );

  return (
    <main ref={root} className="studio-document">
      <Link href="/" className="studio-plus" aria-label="Back to home">
        <span />
        <span />
      </Link>

      <section className="studio-page studio-page-one">
        <div className="studio-page-header">
          <p className="studio-kicker">Heritage / Tradition / Limpopo, ZA</p>

          <div className="studio-intro-copy">
            <p>
              From gathered salempur to finished celebration, the heritage
              archive is where we preserve the rhythm until it becomes a living
              garment.
            </p>

            <p>
              Exploring the tension between tradition, dance, ceremony, and the
              vibrant spirit of Tsonga women.
            </p>
          </div>
        </div>

        <div
          ref={galleryViewportRef}
          className="studio-infinite-gallery"
          aria-label="Infinite Xibelani heritage archive"
          onWheel={handleGalleryWheel}
          onPointerDown={handleGalleryPointerDown}
          onPointerMove={handleGalleryPointerMove}
          onPointerUp={handleGalleryPointerUp}
          onPointerCancel={handleGalleryPointerUp}
          onPointerLeave={(event) => {
            if (galleryMotion.current.dragging) {
              handleGalleryPointerUp(event);
            }
          }}
        >
          <div ref={galleryTrackRef} className="studio-gallery-track">
            {infiniteGallery.map((item, index) => {
              // The list is rendered three times for the endless loop. Only
              // the middle copy (the one on screen at start) is exposed to
              // keyboard and screen-reader users; the loop copies are not.
              const isLoopCopy =
                index < studioArchiveItems.length ||
                index >= studioArchiveItems.length * 2;

              return (
                <button
                  type="button"
                  className="studio-gallery-card"
                  key={`${item.id}-${index}`}
                  data-studio-slug={item.slug}
                  data-cursor="OPEN"
                  aria-label={`${item.id} ${item.title}, open archive story`}
                  aria-hidden={isLoopCopy || undefined}
                  tabIndex={isLoopCopy ? -1 : undefined}
                  onClick={(event) =>
                    handleMobileGalleryClick(item.slug, event.detail === 0)
                  }
                >
                  <p>{item.id}</p>

                  <div className="studio-gallery-image-wrap">
                    <Image
                      src={getStudioImage(item)}
                      alt={`Xibelani heritage ${item.title}`}
                      fill
                      sizes="(max-width: 900px) 44vw, 220px"
                      className="studio-gallery-image"
                      draggable={false}
                    />
                  </div>

                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="studio-archive-instruction" aria-hidden="true">
          <p>Click + drag</p>
          <span />
          <p>Click image to open archive story</p>
        </div>

        <div className="studio-footer-line">
          <p>Xibelani Collection</p>
          <p>Heritage & Tradition</p>
          <p>©2026</p>
        </div>
      </section>

      <section className="studio-page studio-page-two">
        <nav className="studio-mini-nav" aria-label="Heritage secondary nav">
          <Link href="/shop">Shop</Link>
          <Link href="/studio">Archive</Link>
          <Link href="/#philosophy">Philosophy</Link>
          <Link href="/#about">About</Link>
        </nav>

        <div className="studio-detail-layout studio-detail-layout-frameless">
          <aside className="studio-detail-left">
            <p>Curated by</p>
            <p>Xibelani Collection</p>

            <span />

            <p>Tsonga Heritage</p>
          </aside>

          <div className="studio-detail-meta">
            <p>Heritage / Tradition / Limpopo ZA</p>

            <div>
              <span>Curated by</span>
              <strong>Xibelani Collection</strong>
            </div>

            <div>
              <span>Type</span>
              <strong>Traditional Attire</strong>
            </div>

            <div>
              <span>Year</span>
              <strong>2026</strong>
            </div>
          </div>

          <div className="studio-large-image-wrap studio-frameless-image-wrap">
            <Image
              src={featuredStudioImage}
              alt="Dancer in a maroon and cream tiered xibelani, gathered tight at the waist"
              fill
              priority
              sizes="(max-width: 900px) 92vw, 620px"
              className="studio-large-image studio-frameless-image"
            />
          </div>

          <h1 className="studio-wordmark">XIBELANI</h1>

          <div className="studio-detail-small-image-wrap studio-frameless-image-wrap">
            <Image
              src={secondaryStudioImage}
              alt="Dancer in a red pleated xibelani with cream trim and a white crop top"
              fill
              sizes="(max-width: 900px) 92vw, 620px"
              className="studio-detail-small-image studio-frameless-image"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
