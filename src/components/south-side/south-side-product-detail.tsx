"use client";

import {
  type KeyboardEvent,
  type PointerEvent,
  type WheelEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { contact, instagramOrderUrl } from "@/config/contact";
import { OrderAction } from "./south-side-soon-note";
import { shopProducts, type ShopProduct } from "./south-side-shop-data";

type ProductDetailProps = {
  product: ShopProduct;
};

type EditorialProduct = ShopProduct & {
  year?: string;
  story?: string;
  note?: string;
  materials?: string[];
  details?: string[];
};

function getProductStory(product: ShopProduct) {
  const editorialProduct = product as EditorialProduct;

  return {
    year: editorialProduct.year || "2026",
    story:
      editorialProduct.story ||
      `${product.name} is crafted through Xibelani's traditional design language — gathered volume, vibrant colour, rhythmic motion, and Tsonga heritage.`,
    note:
      editorialProduct.note ||
      "Designed for dance first. Worn for celebration second.",
    materials: editorialProduct.materials || [
      "Salempur or wool fabric",
      "Vibrant colour treatment",
      "Gathered waist construction",
    ],
    details: editorialProduct.details || [
      "Traditional tiered structure",
      "Rhythmic dance silhouette",
      "Limpopo & Mpumalanga heritage",
      contact.ordersOpen ? "Order through Instagram" : "Ordering opens soon",
    ],
  };
}

export default function SouthSideProductDetail({
  product,
}: ProductDetailProps) {
  const router = useRouter();
  const root = useRef<HTMLElement>(null);
  const wheelLocked = useRef(false);
  const aboutButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sheetScrollRef = useRef<HTMLDivElement>(null);
  const sheetWasOpen = useRef(false);

  const gesture = useRef({
    startX: 0,
    startY: 0,
    isPointerDown: false,
  });

  const [activeImage, setActiveImage] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [isChangingProduct, setIsChangingProduct] = useState(false);

  const productIndex = shopProducts.findIndex(
    (item) => item.slug === product.slug,
  );

  const safeProductIndex = productIndex === -1 ? 0 : productIndex;

  const previousProduct =
    shopProducts[
      (safeProductIndex - 1 + shopProducts.length) % shopProducts.length
    ];

  const nextProduct =
    shopProducts[(safeProductIndex + 1) % shopProducts.length];

  const galleryImages =
    product.gallery.length > 0 ? product.gallery : [product.image];
  const currentImageIndex = Math.min(activeImage, galleryImages.length - 1);
  const currentImage = galleryImages[currentImageIndex] || product.image;

  const productStory = getProductStory(product);

  const firstImage = galleryImages[0] || product.image;
  const secondImage = galleryImages[1] || firstImage;
  const thirdImage = galleryImages[2] || secondImage;

  // Null while ordering is closed: the order controls then open the
  // "opens soon" note (see src/config/contact.ts).
  const orderUrl = instagramOrderUrl(product);
  const orderNote = `This piece is ${product.code} (${product.name}).`;

  function animateImageTo(nextIndex: number) {
    if (nextIndex === currentImageIndex) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActiveImage(nextIndex);
      return;
    }

    gsap.to(".product-detail-image", {
      opacity: 0,
      x: nextIndex > currentImageIndex ? -28 : 28,
      scale: 0.965,
      filter: "blur(8px)",
      duration: 0.24,
      ease: "power2.out",
      onComplete: () => {
        setActiveImage(nextIndex);

        window.requestAnimationFrame(() => {
          gsap.fromTo(
            ".product-detail-image",
            {
              opacity: 0,
              x: nextIndex > currentImageIndex ? 28 : -28,
              scale: 0.965,
              filter: "blur(8px)",
            },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.48,
              ease: "power3.out",
            },
          );
        });
      },
    });
  }

  function goToNextImage() {
    const nextIndex =
      currentImageIndex === galleryImages.length - 1
        ? 0
        : currentImageIndex + 1;

    animateImageTo(nextIndex);
  }

  function goToPreviousImage() {
    const previousIndex =
      currentImageIndex === 0
        ? galleryImages.length - 1
        : currentImageIndex - 1;

    animateImageTo(previousIndex);
  }

  function navigateProduct(direction: "next" | "previous") {
    if (isChangingProduct) return;

    const targetProduct = direction === "next" ? nextProduct : previousProduct;

    setIsChangingProduct(true);

    gsap.to(".product-detail-stage-inner", {
      y: direction === "next" ? -72 : 72,
      opacity: 0,
      scale: 0.96,
      filter: "blur(10px)",
      duration: 0.42,
      ease: "power3.inOut",
      onComplete: () => {
        router.push(`/shop/${targetProduct.slug}`);
      },
    });
  }

  function toggleDetails() {
    setDetailsOpen((current) => !current);
  }

  function closeDetails() {
    setDetailsOpen(false);
  }

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    const target = event.target as HTMLElement | null;

    if (target?.closest("a, button")) return;

    gesture.current.isPointerDown = true;
    gesture.current.startX = event.clientX;
    gesture.current.startY = event.clientY;
  }

  function handlePointerUp(event: PointerEvent<HTMLElement>) {
    if (!gesture.current.isPointerDown || detailsOpen) return;

    gesture.current.isPointerDown = false;

    const deltaX = event.clientX - gesture.current.startX;
    const deltaY = event.clientY - gesture.current.startY;

    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    if (Math.max(absX, absY) < 42) return;

    if (absX > absY) {
      if (deltaX < 0) {
        goToNextImage();
      } else {
        goToPreviousImage();
      }

      return;
    }

    if (deltaY < 0) {
      navigateProduct("next");
    } else {
      navigateProduct("previous");
    }
  }

  function handleWheel(event: WheelEvent<HTMLElement>) {
    if (detailsOpen || wheelLocked.current) return;

    const absX = Math.abs(event.deltaX);
    const absY = Math.abs(event.deltaY);

    if (Math.max(absX, absY) < 22) return;

    wheelLocked.current = true;

    window.setTimeout(() => {
      wheelLocked.current = false;
    }, 760);

    if (absX > absY) {
      if (event.deltaX > 0) {
        goToNextImage();
      } else {
        goToPreviousImage();
      }

      return;
    }

    if (event.deltaY > 0) {
      navigateProduct("next");
    } else {
      navigateProduct("previous");
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (detailsOpen) return;

    if (event.key === "ArrowRight") {
      goToNextImage();
    }

    if (event.key === "ArrowLeft") {
      goToPreviousImage();
    }

    if (event.key === "ArrowUp") {
      navigateProduct("previous");
    }

    if (event.key === "ArrowDown") {
      navigateProduct("next");
    }
  }

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      // fromTo with explicit end values: the arrows have CSS transitions on
      // opacity/transform, which made a staggered from() settle part-way
      // (the arrows stayed nearly invisible).
      const settle = { clearProps: "opacity,transform" };

      gsap.fromTo(
        ".product-detail-brand",
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", ...settle },
      );

      gsap.fromTo(
        ".product-detail-bag",
        { x: 14, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out", ...settle },
      );

      gsap.fromTo(
        ".product-detail-stage-inner",
        { y: 38, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          delay: 0.08,
          ease: "power3.out",
          ...settle,
        },
      );

      gsap.fromTo(
        ".product-detail-meta > *",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.75,
          delay: 0.22,
          ease: "power3.out",
          ...settle,
        },
      );

      gsap.fromTo(
        ".product-detail-arrow, .product-detail-product-jump",
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.06,
          duration: 0.65,
          delay: 0.2,
          ease: "power3.out",
          ...settle,
        },
      );
    },
    { scope: root },
  );

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!detailsOpen) {
      if (reduceMotion) {
        gsap.set(".product-info-sheet", {
          autoAlpha: 0,
          yPercent: 4,
          pointerEvents: "none",
          overwrite: true,
        });
      } else {
        gsap.to(".product-info-sheet", {
          autoAlpha: 0,
          yPercent: 4,
          duration: 0.35,
          ease: "power3.out",
          pointerEvents: "none",
          overwrite: true,
        });
      }

      // Only after a real close, not on first render.
      if (sheetWasOpen.current) {
        aboutButtonRef.current?.focus({ preventScroll: true });
      }
      sheetWasOpen.current = false;

      return;
    }

    sheetWasOpen.current = true;

    // Always open at the top.
    if (sheetScrollRef.current) sheetScrollRef.current.scrollTop = 0;

    if (reduceMotion) {
      gsap.set(".product-info-sheet", {
        opacity: 1,
        visibility: "visible",
        yPercent: 0,
        pointerEvents: "auto",
        overwrite: true,
      });
      gsap.set(".product-info-cell > *", {
        clearProps: "opacity,transform",
        overwrite: true,
      });
      closeButtonRef.current?.focus({ preventScroll: true });

      return;
    }

    // opacity + visibility (not autoAlpha) so the sheet is focusable from
    // the first frame of the fade.
    gsap.fromTo(
      ".product-info-sheet",
      {
        opacity: 0,
        visibility: "visible",
        yPercent: 4,
      },
      {
        opacity: 1,
        visibility: "visible",
        yPercent: 0,
        duration: 0.75,
        ease: "power4.out",
        pointerEvents: "auto",
        overwrite: true,
      },
    );

    closeButtonRef.current?.focus({ preventScroll: true });

    gsap.fromTo(
      ".product-info-cell > *",
      {
        y: 18,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        stagger: 0.045,
        duration: 0.65,
        delay: 0.1,
        ease: "power3.out",
      },
    );
  }, [detailsOpen]);

  // While the sheet is open: Escape closes it and Tab stays inside it.
  useEffect(() => {
    if (!detailsOpen) return;

    function handleDocumentKeyDown(event: globalThis.KeyboardEvent) {
      // Leave Escape to the site menu if it is open on top of the sheet.
      if (document.querySelector(".south-global-nav.is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        setDetailsOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const sheet = sheetRef.current;
      if (!sheet) return;

      const focusable = Array.from(
        sheet.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (!sheet.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleDocumentKeyDown);

    return () => {
      document.removeEventListener("keydown", handleDocumentKeyDown);
    };
  }, [detailsOpen]);

  return (
    <main
      ref={root}
      className={`product-detail-page ${detailsOpen ? "is-info-open" : ""}`}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        gesture.current.isPointerDown = false;
      }}
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <Link href="/" className="product-detail-brand" data-cursor="HOME">
        XIBELANI
      </Link>

      <OrderAction
        href={orderUrl}
        note={orderNote}
        external
        className="product-detail-bag"
        ariaLabel={`Order ${product.code} on Instagram`}
        cursor="ORDER"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.5 8.5H16.5L17.4 20H6.6L7.5 8.5Z" />
          <path d="M9 8.5V6.8C9 5.1 10.3 3.8 12 3.8C13.7 3.8 15 5.1 15 6.8V8.5" />
        </svg>
      </OrderAction>

      <button
        type="button"
        className="product-detail-arrow product-detail-arrow-left"
        aria-label="Previous image"
        data-cursor="PREV IMAGE"
        onClick={goToPreviousImage}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M12.5 4L6.5 10L12.5 16" />
        </svg>
      </button>

      <button
        type="button"
        className="product-detail-arrow product-detail-arrow-right"
        aria-label="Next image"
        data-cursor="NEXT IMAGE"
        onClick={goToNextImage}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M7.5 4L13.5 10L7.5 16" />
        </svg>
      </button>

      <button
        type="button"
        className="product-detail-product-jump product-detail-product-prev"
        data-cursor="PREVIOUS PRODUCT"
        onClick={() => navigateProduct("previous")}
      >
        <span>
          Previous<span className="south-sr-only"> product</span>
        </span>
        <strong>{previousProduct.code}</strong>
      </button>

      <button
        type="button"
        className="product-detail-product-jump product-detail-product-next"
        data-cursor="NEXT PRODUCT"
        onClick={() => navigateProduct("next")}
      >
        <span>
          Next<span className="south-sr-only"> product</span>
        </span>
        <strong>{nextProduct.code}</strong>
      </button>

      <section className="product-detail-stage">
        <div className="product-detail-stage-inner">
          <div className="product-detail-image-wrap" aria-live="polite">
            <Image
              key={`${product.slug}-${currentImageIndex}`}
              src={currentImage}
              alt={`${product.name} ${product.code} view ${currentImageIndex + 1}`}
              fill
              priority
              sizes="(max-width: 800px) 80vw, 420px"
              className="product-detail-image"
              draggable={false}
            />
          </div>

          <div className="product-detail-meta">
            <div
              className="product-detail-dots"
              aria-label="Product image views"
            >
              {galleryImages.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  className={currentImageIndex === index ? "is-active" : ""}
                  onClick={() => animateImageTo(index)}
                  aria-label={`View image ${index + 1}`}
                  data-cursor="IMAGE"
                />
              ))}
            </div>

            <h1>{product.code}</h1>

            <p>{product.price}</p>

            <div className="product-detail-action-stack">
              <OrderAction
                href={orderUrl}
                note={orderNote}
                external
                className="product-detail-order-link"
                cursor="INSTAGRAM"
              >
                Order on Instagram
              </OrderAction>

              <button
                ref={aboutButtonRef}
                type="button"
                className="product-detail-info-link"
                data-cursor="DETAILS"
                onClick={toggleDetails}
                aria-expanded={detailsOpen}
              >
                About product
              </button>
            </div>

            <button
              type="button"
              className="product-detail-plus"
              data-cursor={detailsOpen ? "CLOSE" : "DETAILS"}
              onClick={toggleDetails}
              aria-expanded={detailsOpen}
              aria-label={
                detailsOpen ? "Close product details" : "Open product details"
              }
            ></button>
          </div>
        </div>
      </section>

      <section
        ref={sheetRef}
        className="product-info-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={`About ${product.code}`}
        aria-hidden={!detailsOpen}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="product-info-close"
          aria-label="Close"
          data-cursor="CLOSE"
          onClick={closeDetails}
        >
          <span className="product-info-close-glyph" aria-hidden="true">
            <span className="product-info-close-line product-info-close-line-one" />
            <span className="product-info-close-line product-info-close-line-two" />
          </span>
        </button>

        {/* Scrolls on its own so the page behind stays put and Close stays
            in view. Focusable so keyboard users can scroll it. */}
        <div
          ref={sheetScrollRef}
          className="product-info-scroll"
          role="region"
          aria-label="Product details"
          tabIndex={0}
        >
          <div className="product-info-grid">
            <div className="product-info-cell product-info-image-cell">
              <p>Image 01</p>

              <div className="product-info-image-wrap">
                <Image
                  src={firstImage}
                  alt={`${product.name} primary detail`}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="product-info-image"
                />
              </div>
            </div>

            <div className="product-info-cell product-info-texture-cell">
              <p>Material</p>

              <div className="product-info-texture-copy">
                {productStory.materials.map((material) => (
                  <span key={material}>{material}</span>
                ))}
              </div>
            </div>

            <div className="product-info-cell product-info-copy-cell">
              <p>{product.name}</p>

              <h2>{productStory.year}</h2>

              <h3>{product.code}</h3>

              <div className="product-info-story">
                <p>{productStory.story}</p>

                <p>{productStory.note}</p>
              </div>

              <div className="product-info-detail-list">
                {productStory.details.map((detail) => (
                  <span key={detail}>{detail}</span>
                ))}
              </div>
            </div>

            <div className="product-info-cell product-info-secondary-cell">
              <p>Image 02</p>

              <div className="product-info-image-wrap product-info-image-wrap-large">
                <Image
                  src={secondImage || thirdImage}
                  alt={`${product.name} secondary detail`}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="product-info-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
