"use client";

import {
  type KeyboardEvent,
  type MouseEvent,
  type WheelEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    name: "Classic Xibelani",
    code: "XB-01",
    price: "R 2,800",
    fit: "Knee-length tiered",
    material: "Salempur gathered",
    image: "/images/products/concrete-sweatpant/concrete-sweatpant-front.png",
    hiddenImage:
      "/images/products/concrete-sweatpant/concrete-sweatpant-back.png",
  },
  {
    name: "Fuchsia Celebration",
    code: "XB-07",
    price: "R 3,100",
    fit: "Full volume",
    material: "Bright pink salempur",
    image: "/images/products/dove-hoodie/dove-hoodie-back.png",
    hiddenImage: "/images/products/dove-hoodie/dove-hoodie-hidden.png",
  },
  {
    name: "Mini-Xibelani",
    code: "XB-03",
    price: "R 2,400",
    fit: "Mid-thigh modern",
    material: "Lightweight wool",
    image: "/images/products/cape-utility-tee/cape-utility-tee-front.png",
    hiddenImage: "/images/products/cape-utility-tee/cape-utility-tee-back.png",
  },
  {
    name: "Bridal Couture Set",
    code: "XB-05",
    price: "R 8,500",
    fit: "Custom couture",
    material: "Beadwork and wool",
    image: "/images/products/sock-set/sock-set-white.png",
    hiddenImage: "/images/products/sock-set/sock-set-black.png",
  },
];

const philosophyImageSets = [
  [
    {
      src: "/images/sections/philosophy/philosophy-01.png",
      alt: "Xibelani traditional skirt in deep colour",
    },
    {
      src: "/images/sections/hero/hero-look-01.png",
      alt: "Xibelani dancer in vibrant skirt",
    },
    {
      src: "/images/collection/collection-image.png",
      alt: "Xibelani collection study",
    },
  ],
  [
    {
      src: "/images/sections/philosophy/philosophy-02.png",
      alt: "Xibelani tiered skirt detail",
    },
    {
      src: "/images/sections/hero/hero-look-02.png",
      alt: "Xibelani celebration look",
    },
    {
      src: "/images/collection/collection-image.png",
      alt: "Xibelani heritage collection",
    },
  ],
  [
    {
      src: "/images/collection/collection-image.png",
      alt: "Xibelani dancer in motion",
    },
    {
      src: "/images/sections/philosophy/philosophy-01.png",
      alt: "Xibelani archive garment",
    },
    {
      src: "/images/sections/philosophy/philosophy-02.png",
      alt: "Xibelani traditional garment",
    },
  ],
];

const menuLinks = [
  {
    label: "Shop",
    href: "/shop",
    note: "Collection 01",
    image: "/images/sections/hero/hero-look-02.png",
  },
  {
    label: "Heritage",
    href: "/studio",
    note: "Limpopo",
    image: "/images/sections/studio/gallery/studio-gallery-01.png",
  },
  {
    label: "Philosophy",
    href: "#philosophy",
    note: "Tsonga tradition",
    image: "/images/sections/collection/collection-look-01.png",
  },
  {
    label: "Archive",
    href: "/archive",
    note: "Ceremony",
    image: "/images/products/dove-hoodie/dove-hoodie-back.png",
  },
];

const heroLooks = [
  {
    id: "sand",
    label: "Fuchsia",
    note: "fuchsia mode / joy and celebration",
    src: "/images/sections/hero/hero-look-01.png",
    theme: "sand",
  },
  {
    id: "forest",
    label: "Turquoise",
    note: "turquoise mode / peace and ancestry",
    src: "/images/sections/hero/hero-look-02.png",
    theme: "forest",
  },
] as const;

const collectionLook = {
  main: "/images/sections/collection/collection-look-01.png",
  hidden: "/images/sections/collection/collection-look-02.png",
};

type SouthTheme = "sand" | "forest";

function getSouthThemeSnapshot(): SouthTheme {
  if (typeof window === "undefined") return "sand";

  return localStorage.getItem("south-theme") === "forest" ? "forest" : "sand";
}

function getSouthThemeServerSnapshot(): SouthTheme {
  return "sand";
}

function subscribeToSouthTheme(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("storage", callback);
  window.addEventListener("south-theme-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("south-theme-change", callback);
  };
}

function setSouthThemeStorage(theme: SouthTheme) {
  if (typeof window === "undefined") return;

  localStorage.setItem("south-theme", theme);
  window.dispatchEvent(new Event("south-theme-change"));
}

export default function SouthSideLanding() {
  const root = useRef<HTMLDivElement>(null);
  const navButtonRef = useRef<HTMLButtonElement>(null);
  const navGlyphRef = useRef<HTMLSpanElement>(null);
  const wheelLockedRef = useRef(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(0);
  const [activeMenuImage, setActiveMenuImage] = useState(0);
  const southTheme = useSyncExternalStore(
    subscribeToSouthTheme,
    getSouthThemeSnapshot,
    getSouthThemeServerSnapshot,
  );

  const activeHeroLook = southTheme === "forest" ? 1 : 0;
  const [productView, setProductView] = useState<"front" | "hidden">("front");
  const [collectionView, setCollectionView] = useState<"main" | "hidden">(
    "main",
  );

  const [philosophyImageIndexes, setPhilosophyImageIndexes] = useState([
    0, 0, 0,
  ]);

  useEffect(() => {
    const timers = philosophyImageSets.map((_, imageSlot) => {
      const startDelay = imageSlot * 700;

      let interval: ReturnType<typeof setInterval>;

      const timeout = setTimeout(() => {
        interval = setInterval(() => {
          setPhilosophyImageIndexes((current) => {
            const next = [...current];

            next[imageSlot] =
              (next[imageSlot] + 1) % philosophyImageSets[imageSlot].length;

            return next;
          });
        }, 3000);
      }, startDelay);

      return () => {
        clearTimeout(timeout);
        clearInterval(interval);
      };
    });

    return () => {
      timers.forEach((cleanup) => cleanup());
    };
  }, []);

  const methodPrinciples = [
    {
      id: "01",
      title: "Rhythm before decoration.",
      body: "The dance must speak first. Colour and beadwork only support the motion.",
    },
    {
      id: "02",
      title: "Volume before trend.",
      body: "Gathered fabric and tiered structure matter more than seasonal fashion.",
    },
    {
      id: "03",
      title: "Motion before stillness.",
      body: "A xibelani should amplify the hips before it asks to be admired standing still.",
    },
    {
      id: "04",
      title: "Heritage before noise.",
      body: "We build celebration through tradition, not visual overload.",
    },
  ];

  const activeMenuItem = menuLinks[activeMenuImage];
  const activeProductItem = products[activeProduct];

  const activeProductImage =
    productView === "hidden"
      ? activeProductItem.hiddenImage
      : activeProductItem.image;

  function toggleForestMode() {
    const nextTheme: SouthTheme = southTheme === "forest" ? "sand" : "forest";

    setSouthThemeStorage(nextTheme);
  }

  function selectHeroLook(index: number) {
    const selectedLook = heroLooks[index];

    setSouthThemeStorage(selectedLook.theme);
  }

  function toggleMenu() {
    if (!menuOpen) {
      setActiveMenuImage(0);
    }

    setMenuOpen((current) => !current);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleCollectionView() {
    setCollectionView((current) => (current === "main" ? "hidden" : "main"));
  }

  function selectProduct(index: number) {
    setActiveProduct(index);
    setProductView("front");
  }

  function toggleProductView() {
    setProductView((current) => (current === "front" ? "hidden" : "front"));
  }

  function updateActiveMenuImage(nextIndex: number) {
    const safeIndex = Math.max(0, Math.min(nextIndex, menuLinks.length - 1));
    setActiveMenuImage(safeIndex);
  }

  function handleNavMouseMove(event: MouseEvent<HTMLButtonElement>) {
    const canUseHover =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!canUseHover) return;

    const button = navButtonRef.current;
    const glyph = navGlyphRef.current;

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
    const button = navButtonRef.current;
    const glyph = navGlyphRef.current;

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

  function handleMenuWheel(event: WheelEvent<HTMLElement>) {
    if (wheelLockedRef.current) return;
    if (Math.abs(event.deltaY) < 18) return;

    wheelLockedRef.current = true;

    setActiveMenuImage((current) => {
      if (event.deltaY > 0) {
        return Math.min(current + 1, menuLinks.length - 1);
      }

      return Math.max(current - 1, 0);
    });

    window.setTimeout(() => {
      wheelLockedRef.current = false;
    }, 520);
  }

  function handleMenuKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      updateActiveMenuImage(activeMenuImage + 1);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      updateActiveMenuImage(activeMenuImage - 1);
    }

    if (event.key === "Escape") {
      closeMenu();
    }
  }

  useEffect(() => {
    const rootElement = document.documentElement;

    if (southTheme === "forest") {
      rootElement.dataset.southTheme = "forest";
      localStorage.setItem("south-theme", "forest");
      return;
    }

    delete rootElement.dataset.southTheme;
    localStorage.setItem("south-theme", "sand");
  }, [southTheme]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const canUsePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const stageElement = document.querySelector<HTMLElement>(".hero-stage");
      const shellElement =
        document.querySelector<HTMLElement>(".hero-image-shell");
      const imageElement = document.querySelector<HTMLElement>(".hero-image");
      const targetElement =
        document.querySelector<HTMLElement>(".hero-accent-mark");
      const toggleElement =
        document.querySelector<HTMLElement>(".hero-toggle-dock");

      if (!stageElement || !shellElement || !imageElement) return;

      const stage = stageElement;
      const shell = shellElement;
      const image = imageElement;
      const target = targetElement;
      const toggle = toggleElement;

      gsap.set(stage, {
        perspective: 1200,
        transformStyle: "preserve-3d",
      });

      gsap.set(shell, {
        transformStyle: "preserve-3d",
        transformPerspective: 1200,
        willChange: "transform",
      });

      gsap.set(image, {
        transformOrigin: "50% 70%",
        willChange: "transform, filter",
      });

      if (!reducedMotion) {
        gsap.to(shell, {
          y: -7,
          rotationZ: 0.25,
          duration: 4.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(image, {
          scale: 1.015,
          duration: 5.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (!canUsePointer || reducedMotion) return;

      const shellX = gsap.quickTo(shell, "x", {
        duration: 0.65,
        ease: "power3.out",
      });

      const shellY = gsap.quickTo(shell, "y", {
        duration: 0.65,
        ease: "power3.out",
      });

      const shellRotateX = gsap.quickTo(shell, "rotationX", {
        duration: 0.75,
        ease: "power3.out",
      });

      const shellRotateY = gsap.quickTo(shell, "rotationY", {
        duration: 0.75,
        ease: "power3.out",
      });

      const imageX = gsap.quickTo(image, "x", {
        duration: 0.75,
        ease: "power3.out",
      });

      const imageY = gsap.quickTo(image, "y", {
        duration: 0.75,
        ease: "power3.out",
      });

      const targetX = target
        ? gsap.quickTo(target, "x", {
            duration: 0.8,
            ease: "power3.out",
          })
        : null;

      const targetY = target
        ? gsap.quickTo(target, "y", {
            duration: 0.8,
            ease: "power3.out",
          })
        : null;

      const toggleX = toggle
        ? gsap.quickTo(toggle, "x", {
            duration: 0.75,
            ease: "power3.out",
          })
        : null;

      function handleMove(event: globalThis.PointerEvent) {
        const rect = stage.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const normalX = (event.clientX - centerX) / (rect.width / 2);
        const normalY = (event.clientY - centerY) / (rect.height / 2);

        const clampedX = Math.max(-1, Math.min(1, normalX));
        const clampedY = Math.max(-1, Math.min(1, normalY));

        shellX(clampedX * 16);
        shellY(clampedY * 10);
        shellRotateY(clampedX * 5.5);
        shellRotateX(clampedY * -4.5);

        imageX(clampedX * 5);
        imageY(clampedY * 3);

        targetX?.(clampedX * -18);
        targetY?.(clampedY * -12);
        toggleX?.(clampedX * 6);

        stage.style.setProperty("--hero-light-x", `${50 + clampedX * 10}%`);
        stage.style.setProperty("--hero-light-y", `${50 + clampedY * 8}%`);
        stage.style.setProperty("--hero-shadow-x", `${clampedX * -18}px`);
        stage.style.setProperty("--hero-shadow-y", `${clampedY * -8}px`);
      }

      function handleLeave() {
        shellX(0);
        shellY(0);
        shellRotateX(0);
        shellRotateY(0);
        imageX(0);
        imageY(0);
        targetX?.(0);
        targetY?.(0);
        toggleX?.(0);

        stage.style.setProperty("--hero-light-x", "50%");
        stage.style.setProperty("--hero-light-y", "50%");
        stage.style.setProperty("--hero-shadow-x", "0px");
        stage.style.setProperty("--hero-shadow-y", "0px");
      }

      stage.addEventListener("pointermove", handleMove);
      stage.addEventListener("pointerleave", handleLeave);

      return () => {
        stage.removeEventListener("pointermove", handleMove);
        stage.removeEventListener("pointerleave", handleLeave);
      };
    }, root);

    return () => ctx.revert();
  }, []);

  useGSAP(
    () => {
      gsap.from(".cross-nav-button", {
        x: -24,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".south-fixed-brand", {
        y: -10,
        opacity: 0,
        duration: 0.8,
        delay: 0.1,
        ease: "power3.out",
      });

      gsap.to(".nav-scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      gsap.from(".hero-copy > *", {
        y: 28,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        delay: 0.18,
        ease: "power3.out",
      });

      gsap.from(".hero-stage", {
        y: 42,
        opacity: 0,
        scale: 0.98,
        duration: 1.1,
        delay: 0.22,
        ease: "power3.out",
      });

      gsap.from(".hero-toggle-dock > *", {
        y: 16,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        delay: 0.46,
        ease: "power3.out",
      });

      gsap.from(".hero-footer-links > *", {
        y: 12,
        opacity: 0,
        stagger: 0.06,
        duration: 0.8,
        delay: 0.48,
        ease: "power3.out",
      });

      gsap.to(".hero-image", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((item) => {
        gsap.from(item, {
          y: 32,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
        });
      });

      gsap.from(".product-stage-topline > *", {
        y: 16,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".product-stage-section",
          start: "top 85%",
        },
      });

      gsap.from(
        ".product-stage-current, .product-stage-specs, .product-stage-item",
        {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".product-stage-section",
            start: "top 78%",
          },
        },
      );

      gsap.from(".product-stage-image-wrap", {
        y: 40,
        opacity: 0,
        scale: 0.97,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".product-stage-section",
          start: "top 75%",
        },
      });

      gsap.from(".product-stage-notes > *", {
        y: 16,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".product-stage-section",
          start: "top 82%",
        },
      });

      gsap.utils.toArray<HTMLElement>(".philosophy-page").forEach((page) => {
        gsap.from(
          page.querySelectorAll(
            ".philosophy-page-top > *, .philosophy-title, .philosophy-scatter",
          ),
          {
            y: 34,
            opacity: 0,
            duration: 1,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: page,
              start: "top 72%",
            },
          },
        );
      });

      gsap.utils
        .toArray<HTMLElement>(".philosophy-thumb")
        .forEach((thumb, index) => {
          gsap.to(thumb, {
            yPercent: index % 2 === 0 ? -18 : 14,
            ease: "none",
            scrollTrigger: {
              trigger: ".philosophy-document",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });

      /* =====================================================
         HOW WE MOVE — PREMIUM EDITORIAL MOTION
         ===================================================== */

      gsap.from(".method-kicker", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".philosophy-page-two",
          start: "top 75%",
        },
      });

      gsap.from(".method-heading-line > span", {
        yPercent: 110,
        skewY: 6,
        opacity: 0,
        duration: 1.2,
        stagger: 0.08,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".philosophy-page-two",
          start: "top 72%",
        },
      });

      gsap.from(".method-body p, .method-meta span", {
        y: 22,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".philosophy-page-two",
          start: "top 70%",
        },
      });

      gsap.from(".method-principle", {
        x: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".philosophy-page-two",
          start: "top 72%",
        },
      });

      gsap.from(".method-orbit", {
        y: 20,
        opacity: 0,
        scale: 0.96,
        duration: 0.9,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".philosophy-page-two",
          start: "top 74%",
        },
      });

      gsap.from(".method-crosshair", {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".philosophy-page-two",
          start: "top 75%",
        },
      });

      gsap.from(".method-stage-glow", {
        opacity: 0,
        scale: 0.86,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".philosophy-page-two",
          start: "top 74%",
        },
      });

      gsap.from(".method-stage-shadow", {
        opacity: 0,
        scaleX: 0.6,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".philosophy-page-two",
          start: "top 72%",
        },
      });

      gsap.to(".method-stage", {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: ".philosophy-page-two",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".method-image", {
        yPercent: -6,
        scale: 1.025,
        ease: "none",
        scrollTrigger: {
          trigger: ".philosophy-page-two",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".method-crosshair", {
        rotate: 8,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".method-orbit-one", {
        y: -8,
        duration: 4.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".method-orbit-two", {
        y: 10,
        duration: 5.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".method-orbit-three", {
        y: -7,
        duration: 5.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".method-orbit-four", {
        y: 8,
        duration: 6.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      const methodStageElement =
        root.current?.querySelector<HTMLElement>(".method-stage") ?? null;

      const methodFigureElement =
        methodStageElement?.querySelector<HTMLElement>(".method-image-wrap") ??
        null;

      const methodGlowElement =
        methodStageElement?.querySelector<HTMLElement>(".method-stage-glow") ??
        null;

      const methodCrosshairElement =
        methodStageElement?.querySelector<HTMLElement>(".method-crosshair") ??
        null;

      const methodOrbitElements = methodStageElement
        ? Array.from(
            methodStageElement.querySelectorAll<HTMLElement>(".method-orbit"),
          )
        : [];

      let removeMethodListeners: (() => void) | undefined;

      if (
        methodStageElement &&
        methodFigureElement &&
        methodGlowElement &&
        methodCrosshairElement
      ) {
        const methodStage = methodStageElement;
        const methodFigure = methodFigureElement;
        const methodGlow = methodGlowElement;
        const methodCrosshair = methodCrosshairElement;
        const methodOrbits = methodOrbitElements;

        const handleMethodPointerMove = (event: PointerEvent) => {
          const bounds = methodStage.getBoundingClientRect();

          const px = (event.clientX - bounds.left) / bounds.width - 0.5;
          const py = (event.clientY - bounds.top) / bounds.height - 0.5;

          gsap.to(methodFigure, {
            x: px * 20,
            y: py * 16,
            rotateY: px * 10,
            rotateX: py * -8,
            transformPerspective: 1200,
            transformOrigin: "center center",
            duration: 0.55,
            ease: "power3.out",
            overwrite: "auto",
          });

          gsap.to(methodGlow, {
            x: px * 36,
            y: py * 28,
            scale: 1.04,
            opacity: 0.92,
            duration: 0.7,
            ease: "power3.out",
            overwrite: "auto",
          });

          gsap.to(methodCrosshair, {
            x: px * 14,
            y: py * 12,
            duration: 0.55,
            ease: "power3.out",
            overwrite: "auto",
          });

          methodOrbits.forEach((orbit, index) => {
            const factor = 8 + index * 3;

            gsap.to(orbit, {
              x: px * factor,
              y: py * factor,
              duration: 0.65,
              ease: "power3.out",
              overwrite: "auto",
            });
          });
        };

        const handleMethodPointerLeave = () => {
          gsap.to(methodFigure, {
            x: 0,
            y: 0,
            rotateY: 0,
            rotateX: 0,
            duration: 0.9,
            ease: "expo.out",
            overwrite: "auto",
          });

          gsap.to(methodGlow, {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 0.82,
            duration: 0.9,
            ease: "expo.out",
            overwrite: "auto",
          });

          gsap.to(methodCrosshair, {
            x: 0,
            y: 0,
            duration: 0.9,
            ease: "expo.out",
            overwrite: "auto",
          });

          methodOrbits.forEach((orbit) => {
            gsap.to(orbit, {
              x: 0,
              y: 0,
              duration: 0.9,
              ease: "expo.out",
              overwrite: "auto",
            });
          });
        };

        methodStage.addEventListener("pointermove", handleMethodPointerMove);
        methodStage.addEventListener("pointerleave", handleMethodPointerLeave);

        removeMethodListeners = () => {
          methodStage.removeEventListener(
            "pointermove",
            handleMethodPointerMove,
          );
          methodStage.removeEventListener(
            "pointerleave",
            handleMethodPointerLeave,
          );
        };
      }

      return () => {
        removeMethodListeners?.();
      };
    },
    { scope: root },
  );

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";

      const timeline = gsap.timeline();

      timeline.fromTo(
        ".menu-panel",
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
        ".menu-link-row",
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
        ".menu-main-preview",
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
        ".menu-floor-preview",
        {
          y: 80,
          opacity: 0,
          scale: 0.92,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power4.out",
        },
        "-=0.7",
      );

      timeline.fromTo(
        ".menu-bottom > *",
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
        timeline.kill();
        document.body.style.overflow = "";
      };
    }

    document.body.style.overflow = "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    gsap.fromTo(
      ".product-stage-image",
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
        duration: 0.5,
        ease: "power3.out",
      },
    );

    gsap.fromTo(
      ".product-stage-easter-note",
      {
        y: 8,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        ease: "power3.out",
      },
    );
  }, [activeProduct, productView]);

  useEffect(() => {
    if (!menuOpen) return;

    gsap.fromTo(
      ".menu-main-preview-image",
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

  useEffect(() => {
    gsap.fromTo(
      ".hero-image",
      {
        opacity: 0,
        y: 18,
        scale: 0.985,
        filter: "blur(8px)",
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.55,
        ease: "power3.out",
      },
    );

    gsap.fromTo(
      ".hero-toggle-note",
      {
        opacity: 0,
        y: 8,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.42,
        ease: "power3.out",
      },
    );
  }, [activeHeroLook]);

  useEffect(() => {
    gsap.fromTo(
      ".collection-image",
      {
        opacity: 0,
        y: 18,
        scale: 0.96,
        filter: "blur(8px)",
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.55,
        ease: "power3.out",
      },
    );

    gsap.fromTo(
      ".collection-easter-note",
      {
        opacity: 0,
        y: 8,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "power3.out",
      },
    );
  }, [collectionView]);

  return (
    <main ref={root} className="south-side">
      <header className={`ss-nav ${menuOpen ? "is-menu-open" : ""}`}>
        <span className="nav-scroll-progress" />

        <button
          ref={navButtonRef}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="cross-nav-button"
          data-cursor={menuOpen ? "CLOSE" : "OPEN"}
          onClick={toggleMenu}
          onMouseMove={handleNavMouseMove}
          onMouseLeave={handleNavMouseLeave}
        >
          <span
            ref={navGlyphRef}
            className="cross-nav-glyph"
            aria-hidden="true"
          >
            <span className="cross-line cross-line-one" />
            <span className="cross-line cross-line-two" />
          </span>
        </button>
      </header>

      <Link href="/" className="south-fixed-brand" data-cursor="HOME">
        XIBELANI
      </Link>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="tiny-label">Xibelani / Profile</p>

            <h1 className="hero-brand">Nkarhi waku china nyana.</h1>

            <p className="hero-description">
              Xibelani is a traditional knee-length pleated skirt and indigenous
              dance of Tsonga women from Limpopo and Mpumalanga — the word
              translates to hitting to the rhythm, representing both the
              voluminous vibrant skirt and the dynamic hip-shaking dance style.
            </p>

            <div className="hero-links">
              <Link href="/shop">View collection</Link>
              <a href="#about">About heritage</a>
            </div>
          </div>

          <div
            className={`hero-stage ${southTheme === "forest" ? "is-forest" : ""}`}
          >
            <div className="hero-image-shell">
              <Image
                key={heroLooks[activeHeroLook].src}
                className="hero-image"
                src={heroLooks[activeHeroLook].src}
                alt="Xibelani dancer wearing traditional skirt"
                width={470}
                height={720}
                priority
              />
            </div>

            <div className="hero-accent-mark" aria-hidden="true">
              <span className="hero-accent-line hero-accent-line-h" />
              <span className="hero-accent-line hero-accent-line-v" />
              <span className="hero-accent-ring hero-accent-ring-outer" />
              <span className="hero-accent-ring hero-accent-ring-inner" />
            </div>

            <div className="hero-toggle-dock">
              <div className="hero-toggle-topline">
                <span>View toggle</span>
                <span>{String(activeHeroLook + 1).padStart(2, "0")}</span>
              </div>

              <div
                className="hero-toggle-group"
                role="tablist"
                aria-label="Hero image and theme toggle"
              >
                {heroLooks.map((look, index) => (
                  <button
                    key={look.id}
                    type="button"
                    role="tab"
                    aria-selected={activeHeroLook === index}
                    className={`hero-toggle-button ${
                      activeHeroLook === index ? "is-active" : ""
                    }`}
                    data-cursor={look.theme === "forest" ? "TURQUOISE" : "FUCHSIA"}
                    onClick={() => selectHeroLook(index)}
                  >
                    <span className="hero-toggle-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="hero-toggle-label">{look.label}</span>
                  </button>
                ))}
              </div>

              <p className="hero-toggle-note">
                {heroLooks[activeHeroLook].note}
              </p>
            </div>
          </div>
        </div>

        <div className="hero-footer-links">
          <a href="/archive">Product view</a>
          <a href="#philosophy">Philosophy</a>
          <a href="#about">Company</a>
        </div>
      </section>

      <section id="collection" className="collection-section" data-fade>
        <div className="section-topline">
          <span>Collection</span>
          <span>Collection 01 / Traditional</span>
        </div>

        <div className="collection-grid">
          <div className="collection-copy">
            <h2>
              Skirts designed for motion, shaped by rhythm and Tsonga heritage.
            </h2>
          </div>

          <button
            type="button"
            className={`collection-image-wrap collection-easter ${
              collectionView === "hidden" ? "is-revealed" : ""
            }`}
            data-cursor={collectionView === "main" ? "ARCHIVE" : "RETURN"}
            aria-label={
              collectionView === "main"
                ? "Reveal hidden Xibelani collection archive image"
                : "Return to main Xibelani collection image"
            }
            onClick={toggleCollectionView}
          >
            <Image
              key={collectionView}
              className="collection-image"
              src={
                collectionView === "main"
                  ? collectionLook.main
                  : collectionLook.hidden
              }
              alt={
                collectionView === "main"
                  ? "Xibelani collection look"
                  : "Xibelani hidden collection archive look"
              }
              fill
              sizes="(max-width: 900px) 90vw, 520px"
            />

            <span className="collection-view-dots" aria-hidden="true">
              <span
                className={`collection-view-dot ${
                  collectionView === "main" ? "is-active" : ""
                }`}
              />

              <span
                className={`collection-view-dot ${
                  collectionView === "hidden" ? "is-active" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </section>

      <section className="product-stage-section" data-fade>
        <div className="product-stage-topline">
          <span>Selected pieces</span>
          <span>Available soon</span>
        </div>

        <div className="product-stage-layout">
          <aside className="product-stage-meta">
            <div className="product-stage-current">
              <span className="product-stage-number">
                {String(activeProduct + 1).padStart(2, "0")}
              </span>

              <div className="product-stage-current-copy">
                <p className="product-stage-code">{activeProductItem.code}</p>
                <h3>{activeProductItem.name}</h3>
                <p className="product-stage-material">
                  {activeProductItem.material}
                </p>
              </div>
            </div>

            <div className="product-stage-specs">
              <div>
                <span>Fit</span>
                <p>{activeProductItem.fit}</p>
              </div>

              <div>
                <span>Price</span>
                <p>{activeProductItem.price}</p>
              </div>

              <div>
                <span>Status</span>
                <p>Available soon</p>
              </div>
            </div>

            <div className="product-stage-list">
              {products.map((product, index) => (
                <button
                  key={product.code}
                  className={`product-stage-item ${
                    activeProduct === index ? "is-active" : ""
                  }`}
                  onMouseEnter={() => selectProduct(index)}
                  onFocus={() => selectProduct(index)}
                  onClick={() => selectProduct(index)}
                >
                  <span className="product-stage-item-count">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="product-stage-item-name">
                    {product.name}
                  </span>

                  <span className="product-stage-item-price">
                    {product.price}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <div className="product-stage-visual">
            <button
              type="button"
              className={`product-stage-image-wrap product-stage-easter ${
                productView === "hidden" ? "is-revealed" : ""
              }`}
              data-cursor={productView === "front" ? "REVEAL" : "FRONT"}
              aria-label={
                productView === "front"
                  ? `Reveal hidden view of ${activeProductItem.name}`
                  : `Return to main view of ${activeProductItem.name}`
              }
              onClick={toggleProductView}
            >
              <Image
                key={`${activeProductItem.code}-${productView}`}
                src={activeProductImage}
                alt={
                  productView === "front"
                    ? `${activeProductItem.name} main view`
                    : `${activeProductItem.name} hidden view`
                }
                fill
                sizes="(max-width: 900px) 88vw, 820px"
                className="product-stage-image"
              />

              <span className="product-stage-view-dots" aria-hidden="true">
                <span
                  className={`product-stage-view-dot ${
                    productView === "front" ? "is-active" : ""
                  }`}
                />

                <span
                  className={`product-stage-view-dot ${
                    productView === "hidden" ? "is-active" : ""
                  }`}
                />
              </span>
            </button>
          </div>

          <aside className="product-stage-notes">
            <div className="product-stage-note-links">
              <a href="#philosophy">01 / Philosophy</a>
              <a href="#about">02 / Studio</a>
            </div>
          </aside>
        </div>
      </section>

      <section id="philosophy" className="philosophy-document">
        <article className="philosophy-page philosophy-page-one">
          <div className="philosophy-page-top">
            <p>01 / Philosophy</p>
            <p>Xibelani Traditional Attire</p>
          </div>

          <h2 className="philosophy-title">
            We don&apos;t dress for attention. We dress for rhythm.
          </h2>

          <div className="philosophy-scatter philosophy-scatter-one">
            <span>01</span>
            <p>
              The skirt is not decoration. It is posture, celebration, movement,
              and ancestral memory.
            </p>
          </div>

          <div className="philosophy-scatter philosophy-scatter-two">
            <span>02</span>
            <p>
              Every piece must feel vibrant from far away and carry cultural
              meaning up close.
            </p>
          </div>

          <div className="philosophy-scatter philosophy-scatter-three">
            <span>03</span>
            <p>
              We craft attire for women who celebrate through dance, not through
              words.
            </p>
          </div>

          <div className="philosophy-image-stack" aria-hidden="true">
            {philosophyImageSets.map((imageSet, stackIndex) => {
              const activeImage = imageSet[philosophyImageIndexes[stackIndex]];

              return (
                <div
                  key={`philosophy-stack-${stackIndex}`}
                  className={`philosophy-thumb philosophy-thumb-${stackIndex + 1}`}
                >
                  <Image
                    key={`${stackIndex}-${activeImage.src}`}
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    className="philosophy-thumb-image"
                    sizes="(max-width: 900px) 88px, 180px"
                  />
                </div>
              );
            })}
          </div>

          <div className="philosophy-page-footer">
            <p>© Xibelani / Limpopo & Mpumalanga</p>
            <a href="#about">Heritage</a>
          </div>
        </article>

        <article className="philosophy-page philosophy-page-two method-editorial">
          <div className="philosophy-page-top method-page-top">
            <p>02 / Method</p>
            <p>Garment logic / Tsonga energy</p>
          </div>

          <div className="method-editorial-grid">
            <div className="method-copy method-copy-main">
              <h2 className="philosophy-title method-heading">
                <span className="method-heading-line">
                  <span>How</span>
                </span>
                <span className="method-heading-line">
                  <span>we</span>
                </span>
                <span className="method-heading-line">
                  <span>move.</span>
                </span>
              </h2>

              <div className="method-body">
                <p>
                  Xibelani works from tradition. We gather fabric tightly at the
                  waist until only volume, colour, rhythm, and celebration
                  remain.
                </p>

                <p>
                  The result is not quiet fashion. It is controlled cultural
                  language — attire that feels ceremonial, wearable, and deeply
                  rooted in Tsonga heritage.
                </p>
              </div>

              <div className="method-meta">
                <span>Rhythm / Volume / Heritage</span>
                <span>Limpopo & Mpumalanga, ZA</span>
              </div>
            </div>

            <div className="method-visual-column">
              <div className="method-stage" data-cursor="MOVE">
                <div className="method-stage-grid" aria-hidden="true" />
                <div className="method-stage-glow" aria-hidden="true" />
                <div className="method-stage-shadow" aria-hidden="true" />

                <div className="method-crosshair" aria-hidden="true">
                  <span className="method-crosshair-line method-crosshair-line-h" />
                  <span className="method-crosshair-line method-crosshair-line-v" />
                  <span className="method-crosshair-ring method-crosshair-ring-outer" />
                  <span className="method-crosshair-ring method-crosshair-ring-inner" />
                </div>

                <div className="method-image-wrap">
                  <Image
                    src="/images/sections/philosophy/philosophy-large-01.png"
                    alt="Xibelani method image"
                    fill
                    sizes="(max-width: 900px) 90vw, 620px"
                    className="method-image"
                  />
                </div>
              </div>
            </div>

            <div className="method-rules method-rules-editorial">
              {methodPrinciples.map((rule) => (
                <div key={rule.id} className="method-principle">
                  <span className="method-principle-index">{rule.id}</span>

                  <div className="method-principle-copy">
                    <h3>{rule.title}</h3>
                    <p>{rule.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      <section id="about" className="about-section" data-fade>
        <div className="about-topline">
          <span>Heritage</span>
          <span>South Africa / Limpopo & Mpumalanga</span>
        </div>

        <div className="about-grid">
          <h2>XIBELANI</h2>

          <div className="about-copy">
            <p>
              A traditional attire house focused on knee-length pleated skirts,
              indigenous dance garments, and the vibrant cultural identity of
              Tsonga women.
            </p>

            <p>
              Made from salempur or wool, gathered tightly at the waist to
              create a full voluminous shape — designed to accentuate the rapid,
              rhythmic movement of the dancer&apos;s hips.
            </p>
          </div>

          <div className="studio-video-wrap" data-cursor="STUDIO">
            <video
              className="studio-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/sections/studio/gallery/studio-gallery-01.png"
              aria-label="Xibelani heritage mood film"
            >
              <source src="/videos/south-side-studio.mp4" type="video/mp4" />
            </video>

            <div className="studio-video-meta" aria-hidden="true">
              <span>Heritage film</span>
              <span>Limpopo / Xibelani</span>
            </div>

            <div className="studio-video-scan" aria-hidden="true" />
          </div>
        </div>
        <div className="about-contact-cta-wrap">
          <Link
            href="/contact"
            className="about-contact-cta"
            data-cursor="CONTACT"
          >
            <span className="about-contact-cta-index">01</span>
            <span className="about-contact-cta-text">Contact</span>
            <span className="about-contact-cta-arrow">↗</span>
          </Link>
        </div>
      </section>

      {menuOpen && (
        <div className="menu-panel">
          <div className="menu-atmosphere" />

          <div className="menu-layout">
            <nav
              className="menu-nav"
              aria-label="Overlay navigation"
              onWheel={handleMenuWheel}
              onKeyDown={handleMenuKeyDown}
            >
              {menuLinks.map((link, index) => (
                <Link
                  href={link.href}
                  className={`menu-link-row ${
                    activeMenuImage === index ? "is-active" : ""
                  }`}
                  key={link.label}
                  onMouseEnter={() => updateActiveMenuImage(index)}
                  onFocus={() => updateActiveMenuImage(index)}
                  onClick={closeMenu}
                >
                  <span className="menu-count">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="menu-label">{link.label}</span>

                  <span className="menu-note">{link.note}</span>
                </Link>
              ))}
            </nav>

            <div
              className="menu-main-preview"
              data-label={activeMenuItem.label}
            >
              <Image
                key={activeMenuItem.image}
                src={activeMenuItem.image}
                alt={`${activeMenuItem.label} preview`}
                fill
                sizes="(max-width: 900px) 80vw, 360px"
                className="menu-main-preview-image"
              />
            </div>
          </div>

          <div className="menu-floor-preview" aria-hidden="true">
            <Image
              src="/images/sections/hero/hero-look-02.png"
              alt=""
              fill
              sizes="220px"
              className="menu-floor-preview-image"
            />
          </div>

          <div className="menu-bottom">
            <p>
              Traditional Tsonga attire from Limpopo and Mpumalanga. Voluminous
              skirts. Vibrant colours. Rhythmic dance energy.
            </p>

            <div>
              <Link href="/archive" onClick={closeMenu}>
                View collection
              </Link>

              <Link href="/studio" onClick={closeMenu}>
                About heritage
              </Link>

              <button
                type="button"
                className="theme-forest-toggle"
                data-cursor="TURQUOISE"
                onClick={toggleForestMode}
              >
                Turquoise mode
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
