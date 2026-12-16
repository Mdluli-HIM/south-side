"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { contact } from "@/config/contact";
import { OrderAction } from "./south-side-soon-note";
import {
  categories,
  shopProducts,
  type ShopCategory,
} from "./south-side-shop-data";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function SouthSideShop() {
  const root = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<ShopCategory>("new");

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "new") {
      return shopProducts;
    }

    return shopProducts.filter(
      (product) => product.category === selectedCategory,
    );
  }, [selectedCategory]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // fromTo with explicit end values: these elements have CSS transitions
      // on opacity/transform, which made staggered from() tweens settle
      // part-way (the last tabs stayed nearly invisible).
      const settle = { clearProps: "opacity,transform" };

      gsap.fromTo(
        ".south-shop-home",
        { x: -14, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: "power3.out", ...settle },
      );

      gsap.fromTo(
        ".south-shop-filter-item",
        { y: -10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.6,
          ease: "power3.out",
          ...settle,
        },
      );

      gsap.fromTo(
        ".south-shop-bag",
        { x: 14, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: "power3.out", ...settle },
      );

      gsap.fromTo(
        ".south-shop-card",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.025,
          delay: 0.06,
          duration: 0.65,
          ease: "power3.out",
          ...settle,
        },
      );

      gsap.fromTo(
        ".south-shop-order-note > *",
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          delay: 0.2,
          stagger: 0.05,
          duration: 0.55,
          ease: "power3.out",
          ...settle,
        },
      );
    },
    { scope: root },
  );

  function handleCategoryChange(category: ShopCategory) {
    setSelectedCategory(category);

    if (prefersReducedMotion()) return;

    requestAnimationFrame(() => {
      gsap.fromTo(
        ".south-shop-card",
        {
          y: 14,
          opacity: 0,
          filter: "blur(4px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.02,
          duration: 0.45,
          ease: "power2.out",
        },
      );
    });
  }

  return (
    <main ref={root} className="south-shop-page">
      <header className="south-shop-topbar">
        <Link
          href="/"
          className="south-shop-home"
          aria-label="Back to home"
          data-cursor="HOME"
        >
          <span className="south-shop-home-line south-shop-home-line-x" />
          <span className="south-shop-home-line south-shop-home-line-y" />
        </Link>

        <div className="south-shop-filter-wrap">
          <nav className="south-shop-filters" aria-label="Shop categories">
            {categories.map((category) => {
              const isActive = selectedCategory === category.value;

              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => handleCategoryChange(category.value)}
                  className={`south-shop-filter-item ${
                    isActive ? "is-active" : ""
                  }`}
                  aria-pressed={isActive}
                  data-cursor={category.label}
                >
                  <span className="south-shop-filter-text">
                    {category.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <OrderAction
          href={contact.instagramUrl}
          external
          className="south-shop-bag"
          ariaLabel="Open Instagram ordering page"
          cursor="ORDER"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7.5 8.5H16.5L17.4 20H6.6L7.5 8.5Z" />
            <path d="M9 8.5V6.8C9 5.1 10.3 3.8 12 3.8C13.7 3.8 15 5.1 15 6.8V8.5" />
          </svg>
        </OrderAction>
      </header>

      <section className="south-shop-shell">
        <h1 className="south-sr-only">Xibelani shop</h1>

        <div className="south-shop-meta-row">
          <p className="south-shop-meta-left">Xibelani / Shop / Limpopo</p>
          <p className="south-shop-meta-right">
            {String(visibleProducts.length).padStart(2, "0")} Pieces
          </p>
        </div>

        <div className="south-shop-grid">
          {visibleProducts.map((product, index) => (
            <Link
              key={product.code}
              href={`/shop/${product.slug}`}
              className="south-shop-card"
              aria-label={`${product.code} ${product.name}, ${product.price}`}
              data-cursor="VIEW"
            >
              <div className="south-shop-card-media">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority={index < 8}
                  sizes="(max-width: 640px) 44vw, (max-width: 1100px) 20vw, 14vw"
                  className="south-shop-card-image"
                />
              </div>

              <div className="south-shop-card-meta">
                <p className="south-shop-card-code">{product.code}</p>
                <p className="south-shop-card-name">{product.name}</p>
                <p className="south-shop-card-price">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>

        {visibleProducts.length === 0 && (
          <div className="south-shop-empty">
            <p>No pieces in this selection yet.</p>
          </div>
        )}
      </section>

      <aside className="south-shop-order-note">
        <div className="south-shop-order-copy">
          <p>Buy / Order via Instagram</p>
          <span>
            {contact.instagramHandle
              ? `DM @${contact.instagramHandle} with item code + size.`
              : "Opening soon. Note your item code + size."}
          </span>
        </div>

        <OrderAction
          href={contact.instagramUrl}
          external
          className="south-shop-order-link"
          cursor="INSTAGRAM"
        >
          Open Instagram
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 15L15 5" />
            <path d="M8 5H15V12" />
          </svg>
        </OrderAction>
      </aside>
    </main>
  );
}
