"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  archiveCollectionLook,
  archiveColorMeanings,
  archiveProducts,
  archiveStyles,
} from "./south-side-archive-data";

gsap.registerPlugin(ScrollTrigger);

export default function SouthSideArchive() {
  const root = useRef<HTMLDivElement>(null);
  const [activeProduct, setActiveProduct] = useState(0);
  const [productView, setProductView] = useState<"front" | "hidden">("front");
  const [collectionView, setCollectionView] = useState<"main" | "hidden">(
    "main",
  );

  const activeProductItem = archiveProducts[activeProduct];
  const activeProductImage =
    productView === "hidden"
      ? activeProductItem.hiddenImage
      : activeProductItem.image;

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

  useGSAP(
    () => {
      gsap.from(".archive-page-header > *", {
        y: 18,
        opacity: 0,
        stagger: 0.06,
        duration: 0.8,
        ease: "power3.out",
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

      gsap.from(".archive-color-item, .archive-style-item", {
        y: 20,
        opacity: 0,
        stagger: 0.06,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".archive-details-section",
          start: "top 80%",
        },
      });
    },
    { scope: root },
  );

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
  }, [activeProduct, productView]);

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
  }, [collectionView]);

  return (
    <main ref={root} className="south-side archive-page">
      <h1 className="south-sr-only">Xibelani archive</h1>

      <header className="archive-page-header">
        <Link
          href="/"
          className="archive-home-link"
          aria-label="Xibelani, back to home"
        >
          XIBELANI
        </Link>

        <p className="archive-page-meta">Archive / Collection 01 / Limpopo</p>
      </header>

      <section className="collection-section" data-fade>
        <div className="section-topline">
          <span>Archive</span>
          <span>Collection 01 / Traditional</span>
        </div>

        <div className="collection-grid">
          <div className="collection-copy">
            <h2>
              Skirts designed for motion, shaped by rhythm and Tsonga heritage.
            </h2>

            <p>
              Worn during weddings, heritage celebrations, and rites of passage.
              Each set carries colour, volume, and the living memory of Tsonga
              women from Limpopo and Mpumalanga.
            </p>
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
                  ? archiveCollectionLook.main
                  : archiveCollectionLook.hidden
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
              {archiveProducts.map((product, index) => (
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
                  <span className="product-stage-item-name">{product.name}</span>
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
              <Link href="/#philosophy">01 / Philosophy</Link>
              <Link href="/studio">02 / Heritage</Link>
              <Link href="/shop">03 / Shop</Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="archive-details-section" data-fade>
        <div className="section-topline">
          <span>Styles</span>
          <span>Kinds &amp; Occasions</span>
        </div>

        <div className="archive-styles-grid">
          {archiveStyles.map((style, index) => (
            <article key={style.title} className="archive-style-item">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{style.title}</h3>
              <p>{style.description}</p>
            </article>
          ))}
        </div>

        <div className="section-topline archive-colors-topline">
          <span>Colours</span>
          <span>Cultural Meaning</span>
        </div>

        <div className="archive-colors-grid">
          {archiveColorMeanings.map((entry) => (
            <article key={entry.color} className="archive-color-item">
              <h3>{entry.color}</h3>
              <p>{entry.meaning}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
