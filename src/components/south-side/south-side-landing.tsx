"use client";

import {
  type KeyboardEvent,
  type MouseEvent,
  type WheelEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    name: "Dove Hoodie",
    code: "SS-001",
    price: "R 1,500",
    fit: "Oversized cropped",
    material: "Heavy cotton fleece",
    image: "/images/products/dove-hoodie/dove-hoodie-back.png",
    hiddenImage: "/images/products/dove-hoodie/dove-hoodie-hidden.png",
  },
  {
    name: "Cape Utility Tee",
    code: "SS-002",
    price: "R 650",
    fit: "Box fit",
    material: "Washed cotton jersey",
    image: "/images/products/cape-utility-tee/cape-utility-tee-front.png",
    hiddenImage: "/images/products/cape-utility-tee/cape-utility-tee-back.png",
  },
  {
    name: "Concrete Sweatpant",
    code: "SS-003",
    price: "R 1,100",
    fit: "Wide leg",
    material: "Brushed fleece",
    image: "/images/products/concrete-sweatpant/concrete-sweatpant-front.png",
    hiddenImage:
      "/images/products/concrete-sweatpant/concrete-sweatpant-back.png",
  },
  {
    name: "Sock Set",
    code: "SS-004",
    price: "R 240",
    fit: "Ribbed cotton",
    material: "Cotton blend",
    image: "/images/products/sock-set/sock-set-white.png",
    hiddenImage: "/images/products/sock-set/sock-set-black.png",
  },
];

const menuLinks = [
  {
    label: "Shop",
    href: "/shop",
    note: "Drop 01",
    image: "/images/sections/hero/hero-look-02.png",
  },
  {
    label: "Studio",
    href: "/studio",
    note: "Cape Town",
    image: "/images/sections/studio/studio-01.png",
  },
  {
    label: "Philosophy",
    href: "#philosophy",
    note: "Design language",
    image: "/images/sections/collection/collection-look-01.png",
  },
  {
    label: "Archive",
    href: "#collection",
    note: "Objects",
    image: "/images/products/dove-hoodie/dove-hoodie-back.png",
  },
];

const heroLook = {
  front: "/images/sections/hero/hero-look-01.png",
  back: "/images/sections/hero/hero-look-01-back.png",
};

const collectionLook = {
  main: "/images/sections/collection/collection-look-01.png",
  hidden: "/images/sections/collection/collection-look-01-hidden.png",
};

export default function SouthSideLanding() {
  const root = useRef<HTMLDivElement>(null);
  const navButtonRef = useRef<HTMLButtonElement>(null);
  const navGlyphRef = useRef<HTMLSpanElement>(null);
  const wheelLockedRef = useRef(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(0);
  const [activeMenuImage, setActiveMenuImage] = useState(0);
  const [heroView, setHeroView] = useState<"front" | "back">("front");
  const [productView, setProductView] = useState<"front" | "hidden">("front");
  const [collectionView, setCollectionView] = useState<"main" | "hidden">(
    "main",
  );

  function toggleForestMode() {
    const rootElement = document.documentElement;
    const currentTheme = rootElement.dataset.southTheme;
    const nextTheme = currentTheme === "forest" ? "sand" : "forest";

    if (nextTheme === "forest") {
      rootElement.dataset.southTheme = "forest";
      localStorage.setItem("south-theme", "forest");
    } else {
      delete rootElement.dataset.southTheme;
      localStorage.setItem("south-theme", "sand");
    }
  }

  const activeMenuItem = menuLinks[activeMenuImage];
  const activeProductItem = products[activeProduct];

  const activeProductImage =
    productView === "hidden"
      ? activeProductItem.hiddenImage
      : activeProductItem.image;

  function toggleMenu() {
    if (!menuOpen) {
      setActiveMenuImage(0);
    }

    setMenuOpen((current) => !current);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleHeroView() {
    setHeroView((current) => (current === "front" ? "back" : "front"));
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
    gsap.to(navButtonRef.current, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.45)",
    });

    gsap.to(navGlyphRef.current, {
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

  useGSAP(
    () => {
      gsap.from(".cross-nav-button", {
        x: -24,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".ss-brand-mark", {
        y: -14,
        opacity: 0,
        duration: 0.9,
        delay: 0.08,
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

      gsap.from(".hero-image", {
        y: 48,
        opacity: 0,
        scale: 0.98,
        duration: 1.15,
        delay: 0.25,
        ease: "power3.out",
      });

      gsap.from(".hero-side > *", {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.9,
        delay: 0.3,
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
            ".philosophy-page-top > *, .philosophy-title, .philosophy-scatter, .method-copy > *, .method-rules > div",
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

      gsap.to(".method-image", {
        yPercent: -8,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: ".philosophy-page-two",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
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
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const image = document.querySelector(".product-stage-image");
    const note = document.querySelector(".product-stage-easter-note");

    if (!image) return;

    gsap.fromTo(
      image,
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

    if (note) {
      gsap.fromTo(
        note,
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
    }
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
        y: 16,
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
      ".hero-easter-note",
      {
        opacity: 0,
        y: 8,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power3.out",
      },
    );
  }, [heroView]);

  useEffect(() => {
    const image = document.querySelector(".collection-image");
    const note = document.querySelector(".collection-easter-note");

    if (!image) return;

    gsap.fromTo(
      image,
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

    if (note) {
      gsap.fromTo(
        note,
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
    }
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

        <Link href="/" className="ss-brand-mark" data-cursor="HOME">
          SOUTH SIDE
        </Link>
      </header>

      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="tiny-label">South Side / Profile</p>

            <h1 className="hero-brand">Quiet streetwear for the South.</h1>

            <p className="hero-description">
              South Side is a Cape Town based clothing design company creating
              minimal streetwear with strong silhouettes, muted tones, and a
              refined street identity.
            </p>

            <div className="hero-links">
              <Link href="/shop">View collection</Link>
              <a href="#about">About studio</a>
            </div>
          </div>

          <button
            type="button"
            className={`hero-image-wrap hero-easter-egg ${
              heroView === "back" ? "is-revealed" : ""
            }`}
            data-cursor={heroView === "front" ? "FLIP" : "FRONT"}
            aria-label={
              heroView === "front"
                ? "Reveal back view of South Side hero look"
                : "Return to front view of South Side hero look"
            }
            onClick={toggleHeroView}
          >
            <Image
              key={heroView}
              className="hero-image"
              src={heroView === "front" ? heroLook.front : heroLook.back}
              alt={
                heroView === "front"
                  ? "South Side model wearing featured garment front view"
                  : "South Side model wearing featured garment back view"
              }
              fill
              priority
              sizes="(max-width: 900px) 72vw, 430px"
            />

            <span className="hero-easter-note" aria-hidden="true">
              {heroView === "front"
                ? "Click garment"
                : "Back view / hidden study"}
            </span>
          </button>

          <aside className="hero-side">
            <p className="tiny-label">Current piece</p>

            <h2>Dove Hoodie</h2>

            <p className="hero-price">R 1,500</p>

            <ul className="product-facts">
              <li>Unisex</li>
              <li>Oversized fit</li>
              <li>Slightly cropped</li>
              <li>Double layer construction</li>
            </ul>

            <div className="side-actions">
              <Link href="/shop">Shop now</Link>
              <a href="#about">Read more</a>
            </div>
          </aside>
        </div>

        <div className="hero-footer-links">
          <a href="#collection">Product view</a>
          <a href="#philosophy">Philosophy</a>
          <a href="#about">Company</a>
        </div>
      </section>

      <section id="collection" className="collection-section" data-fade>
        <div className="section-topline">
          <span>Collection</span>
          <span>Drop 01 / Uniforms</span>
        </div>

        <div className="collection-grid">
          <div className="collection-copy">
            <h2>
              Clothing designed like objects, shaped by silence and street
              culture.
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
                ? "Reveal hidden South Side collection archive image"
                : "Return to main South Side collection image"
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
                  ? "South Side collection look"
                  : "South Side hidden collection archive look"
              }
              fill
              sizes="(max-width: 900px) 90vw, 520px"
            />

            <span className="collection-easter-note" aria-hidden="true">
              {collectionView === "main"
                ? "Click to open archive layer"
                : "Archive layer / hidden study"}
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

              <span className="product-stage-easter-note" aria-hidden="true">
                {productView === "front"
                  ? "Click to reveal hidden study"
                  : "Hidden garment view"}
              </span>
            </button>
          </div>

          <aside className="product-stage-notes">
            <p className="product-stage-note-label">
              South Side Clothing Company
            </p>

            <p className="product-stage-note-copy">
              Garments designed like objects — reduced, quiet, and deliberate.
            </p>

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
            <p>South Side Clothing Company</p>
          </div>

          <h2 className="philosophy-title">
            We don’t design noise. We design presence.
          </h2>

          <div className="philosophy-scatter philosophy-scatter-one">
            <span>01</span>
            <p>
              Clothing is not decoration. It is posture, silence, movement, and
              memory.
            </p>
          </div>

          <div className="philosophy-scatter philosophy-scatter-two">
            <span>02</span>
            <p>
              Every piece must feel simple from far away and intentional up
              close.
            </p>
          </div>

          <div className="philosophy-scatter philosophy-scatter-three">
            <span>03</span>
            <p>
              We build uniforms for people who do not need to announce
              themselves.
            </p>
          </div>

          <div className="philosophy-image-stack">
            <div className="philosophy-thumb philosophy-thumb-one">
              <Image
                src="/images/sections/philosophy/philosophy-01.png"
                alt="South Side philosophy detail"
                fill
                sizes="120px"
              />
            </div>

            <div className="philosophy-thumb philosophy-thumb-two">
              <Image
                src="/images/sections/philosophy/philosophy-02.png"
                alt="South Side philosophy garment"
                fill
                sizes="120px"
              />
            </div>

            <div className="philosophy-thumb philosophy-thumb-three">
              <Image
                src="/images/sections/philosophy/philosophy-03.png"
                alt="South Side philosophy texture"
                fill
                sizes="120px"
              />
            </div>
          </div>

          <div className="philosophy-page-footer">
            <p>© South Side / Cape Town</p>
            <a href="#about">Studio</a>
          </div>
        </article>

        <article className="philosophy-page philosophy-page-two">
          <div className="philosophy-page-top">
            <p>02 / Method</p>
            <p>Garment logic / Cape Town energy</p>
          </div>

          <div className="method-grid">
            <div className="method-copy">
              <h2>How we move.</h2>

              <p>
                South Side works from restraint. We remove until only the
                necessary remains: shape, weight, proportion, tone, and
                attitude.
              </p>

              <p>
                The result is not loud streetwear. It is controlled street
                language — clothing that feels architectural, wearable, and
                slightly outside the present.
              </p>
            </div>

            <div className="method-image-wrap">
              <Image
                src="/images/sections/philosophy/philosophy-large-01.png"
                alt="South Side method image"
                fill
                sizes="(max-width: 900px) 90vw, 620px"
                className="method-image"
              />
            </div>

            <div className="method-rules">
              <div>
                <span>01</span>
                <p>Silhouette before graphic.</p>
              </div>

              <div>
                <span>02</span>
                <p>Texture before trend.</p>
              </div>

              <div>
                <span>03</span>
                <p>Fit before attention.</p>
              </div>

              <div>
                <span>04</span>
                <p>Silence before noise.</p>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section id="about" className="about-section" data-fade>
        <div className="about-topline">
          <span>Studio</span>
          <span>South Africa / Cape Town</span>
        </div>

        <div className="about-grid">
          <h2>SOUTH SIDE</h2>

          <div className="about-copy">
            <p>
              A clothing design company focused on clean silhouettes, elevated
              everyday pieces, and a strong visual identity.
            </p>

            <p>
              The experience should feel premium, quiet, and intentional — more
              like a fashion publication than a typical e-commerce homepage.
            </p>
          </div>

          <div className="studio-image-wrap">
            <Image
              className="studio-image"
              src="/images/sections/studio/studio-01.png"
              alt="South Side studio mood"
              fill
              sizes="(max-width: 900px) 90vw, 520px"
            />
          </div>
        </div>
      </section>

      {menuOpen && (
        <div className="menu-panel">
          <div className="menu-atmosphere" />

          <div className="menu-layout">
            <nav
              className="menu-nav"
              aria-label="Overlay navigation"
              tabIndex={0}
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
              Clothing design company based in Cape Town. Minimal garments.
              Strong silhouettes. Quiet street energy.
            </p>

            <div>
              <a href="#collection" onClick={closeMenu}>
                View drop
              </a>

              <Link href="/studio" onClick={closeMenu}>
                About studio
              </Link>

              <button
                type="button"
                className="theme-forest-toggle"
                data-cursor="FOREST"
                onClick={toggleForestMode}
              >
                Forest mode
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
