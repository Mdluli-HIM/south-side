"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

const globalMenuLinks = [
  {
    label: "Shop",
    href: "/shop",
    image: "/images/sections/philosophy/philosophy-03.png",
  },
  {
    label: "Heritage",
    href: "/studio",
    image: "/images/sections/studio/gallery/studio-gallery-02.png",
  },
  {
    label: "Philosophy",
    href: "/#philosophy",
    image: "/images/sections/studio/gallery/studio-gallery-04.png",
  },
  {
    label: "Archive",
    href: "/archive",
    image: "/images/sections/collection/collection-look-01.png",
  },
];

export default function SouthSideGlobalNav() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const glyphRef = useRef<HTMLSpanElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenuImage, setActiveMenuImage] = useState(0);

  function handleToggleMenu() {
    if (!menuOpen) {
      setActiveMenuImage(0);
    }

    setMenuOpen((current) => !current);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleNavMouseMove(event: MouseEvent<HTMLButtonElement>) {
    const canUseHover =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!canUseHover) return;

    const button = buttonRef.current;
    const glyph = glyphRef.current;

    if (!button || !glyph) return;

    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    gsap.to(button, {
      x: x * 0.18,
      y: y * 0.18,
      duration: 0.45,
      ease: "power3.out",
    });

    gsap.to(glyph, {
      x: x * 0.16,
      y: y * 0.16,
      rotate: menuOpen ? 0 : x * 0.08,
      duration: 0.45,
      ease: "power3.out",
    });
  }

  function handleNavMouseLeave() {
    const button = buttonRef.current;
    const glyph = glyphRef.current;

    if (!button || !glyph) return;

    gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.45)",
    });

    gsap.to(glyph, {
      x: 0,
      y: 0,
      rotate: 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.45)",
    });
  }

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const timeline = gsap.timeline();

    timeline.fromTo(
      ".south-global-menu-panel",
      {
        opacity: 1,
        clipPath: "circle(0% at 42px 42px)",
      },
      {
        clipPath: "circle(150% at 42px 42px)",
        duration: 0.9,
        ease: "power4.inOut",
      },
    );

    timeline.fromTo(
      ".south-global-menu-link",
      {
        y: 54,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.08,
        ease: "power4.out",
      },
      "-=0.45",
    );

    timeline.fromTo(
      ".south-global-menu-preview",
      {
        y: 38,
        opacity: 0,
        scale: 0.96,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.85,
        ease: "power4.out",
      },
      "-=0.6",
    );

    timeline.fromTo(
      ".south-global-menu-bottom > *",
      {
        y: 18,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
      },
      "-=0.45",
    );

    return () => {
      document.body.style.overflow = "";
      timeline.kill();
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    gsap.fromTo(
      ".south-global-menu-preview-image",
      {
        y: 22,
        opacity: 0,
        scale: 0.96,
        filter: "blur(8px)",
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.55,
        ease: "power3.out",
      },
    );
  }, [activeMenuImage, menuOpen]);

  return (
    <>
      <header className={`south-global-nav ${menuOpen ? "is-open" : ""}`}>
        <button
          ref={buttonRef}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="south-global-nav-button"
          onClick={handleToggleMenu}
          onMouseMove={handleNavMouseMove}
          onMouseLeave={handleNavMouseLeave}
          data-cursor={menuOpen ? "CLOSE" : "MENU"}
        >
          <span
            ref={glyphRef}
            className="south-global-nav-glyph"
            aria-hidden="true"
          >
            <span className="south-global-line south-global-line-one" />
            <span className="south-global-line south-global-line-two" />
          </span>
        </button>
      </header>

      {menuOpen && (
        <div className="south-global-menu-panel">
          <p className="south-global-menu-brand">XIBELANI</p>

          <div className="south-global-menu-layout">
            <nav className="south-global-menu-nav" aria-label="Main navigation">
              {globalMenuLinks.map((link, index) => (
                <Link
                  href={link.href}
                  className={`south-global-menu-link ${
                    activeMenuImage === index ? "is-active" : ""
                  }`}
                  key={link.label}
                  onMouseEnter={() => setActiveMenuImage(index)}
                  onFocus={() => setActiveMenuImage(index)}
                  onClick={() => {
                    setActiveMenuImage(index);
                    closeMenu();
                  }}
                  data-cursor="OPEN"
                >
                  <span className="south-global-menu-count">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="south-global-menu-label">{link.label}</span>
                </Link>
              ))}
            </nav>

            <div
              className="south-global-menu-preview"
              data-label={globalMenuLinks[activeMenuImage].label}
            >
              <Image
                key={globalMenuLinks[activeMenuImage].image}
                src={globalMenuLinks[activeMenuImage].image}
                alt={`${globalMenuLinks[activeMenuImage].label} preview`}
                fill
                sizes="(max-width: 760px) 55vw, 360px"
                className="south-global-menu-preview-image"
              />
            </div>

            <div className="south-global-menu-floor-preview" aria-hidden="true">
              <Image
                src="/images/sections/hero/hero-look-02.png"
                alt=""
                fill
                sizes="240px"
                className="south-global-menu-floor-image"
              />
            </div>
          </div>

          <div className="south-global-menu-bottom">
            <p>
              Traditional Tsonga attire from Limpopo and Mpumalanga. Voluminous
              skirts. Vibrant colours. Rhythmic dance energy.
            </p>

            <div className="south-global-menu-bottom-links">
              <Link href="/archive" onClick={closeMenu}>
                Archive
              </Link>

              <Link href="/studio" onClick={closeMenu}>
                Heritage
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
