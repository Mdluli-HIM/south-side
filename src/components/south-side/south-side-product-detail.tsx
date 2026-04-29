"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  instagramUrl,
  shopProducts,
  type ShopProduct,
} from "./south-side-shop-data";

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
      `${product.name} is built through South Side's quiet design language — controlled proportion, minimal styling, and everyday street presence.`,
    note:
      editorialProduct.note ||
      "Designed as a quiet object first. Worn as a garment second.",
    materials: editorialProduct.materials || [
      "Heavy cotton surface",
      "Muted colour treatment",
      "Soft structure",
    ],
    details: editorialProduct.details || [
      "Minimal construction",
      "Quiet streetwear silhouette",
      "Cape Town design language",
      "Order through Instagram",
    ],
  };
}

export default function SouthSideProductDetail({
  product,
}: ProductDetailProps) {
  const root = useRef<HTMLElement>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const productIndex = shopProducts.findIndex(
    (item) => item.slug === product.slug,
  );

  const previousProduct =
    shopProducts[
      (productIndex - 1 + shopProducts.length) % shopProducts.length
    ];

  const nextProduct = shopProducts[(productIndex + 1) % shopProducts.length];

  const productStory = getProductStory(product);

  const firstImage = product.gallery[0] || product.image;
  const secondImage = product.gallery[1] || firstImage;
  const thirdImage = product.gallery[2] || firstImage;

  const instagramOrderUrl = useMemo(() => {
    const message = `Hi South Side, I want to order ${product.code} (${product.name}). My size is:`;
    return `${instagramUrl}?text=${encodeURIComponent(message)}`;
  }, [product.code, product.name]);

  function goToNextImage() {
    setActiveImage((current) =>
      current === product.gallery.length - 1 ? 0 : current + 1,
    );
  }

  function animateImageChange(next: () => void) {
    gsap.to(".product-detail-image", {
      opacity: 0,
      y: 16,
      scale: 0.96,
      filter: "blur(8px)",
      duration: 0.22,
      ease: "power2.out",
      onComplete: () => {
        next();

        window.requestAnimationFrame(() => {
          gsap.fromTo(
            ".product-detail-image",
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
              duration: 0.45,
              ease: "power3.out",
            },
          );
        });
      },
    });
  }

  function toggleDetails() {
    setDetailsOpen((current) => !current);
  }

  useGSAP(
    () => {
      gsap.from(".product-detail-brand", {
        y: -14,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".product-detail-bag", {
        x: 14,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".product-detail-image-wrap", {
        y: 34,
        opacity: 0,
        scale: 0.96,
        duration: 0.9,
        delay: 0.08,
        ease: "power3.out",
      });

      gsap.from(".product-detail-meta > *", {
        y: 18,
        opacity: 0,
        stagger: 0.08,
        duration: 0.75,
        delay: 0.22,
        ease: "power3.out",
      });

      gsap.from(".product-detail-arrow", {
        opacity: 0,
        scale: 0.8,
        stagger: 0.08,
        duration: 0.65,
        delay: 0.18,
        ease: "power3.out",
      });
    },
    { scope: root },
  );

  useEffect(() => {
    if (!detailsOpen) {
      gsap.to(".product-info-sheet", {
        autoAlpha: 0,
        yPercent: 4,
        duration: 0.35,
        ease: "power3.out",
        pointerEvents: "none",
      });

      return;
    }

    gsap.fromTo(
      ".product-info-sheet",
      {
        autoAlpha: 0,
        yPercent: 4,
      },
      {
        autoAlpha: 1,
        yPercent: 0,
        duration: 0.75,
        ease: "power4.out",
        pointerEvents: "auto",
      },
    );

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

  return (
    <main
      ref={root}
      className={`product-detail-page ${detailsOpen ? "is-info-open" : ""}`}
    >
      <Link href="/" className="product-detail-brand" data-cursor="HOME">
        SOUTH SIDE
      </Link>

      <a
        href={instagramOrderUrl}
        target="_blank"
        rel="noreferrer"
        className="product-detail-bag"
        aria-label={`Order ${product.code} on Instagram`}
        data-cursor="ORDER"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.5 8.5H16.5L17.4 20H6.6L7.5 8.5Z" />
          <path d="M9 8.5V6.8C9 5.1 10.3 3.8 12 3.8C13.7 3.8 15 5.1 15 6.8V8.5" />
        </svg>
      </a>

      <Link
        href={`/shop/${previousProduct.slug}`}
        className="product-detail-arrow product-detail-arrow-left"
        aria-label={`Previous product ${previousProduct.code}`}
        data-cursor="PREV"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M12.5 4L6.5 10L12.5 16" />
        </svg>
      </Link>

      <Link
        href={`/shop/${nextProduct.slug}`}
        className="product-detail-arrow product-detail-arrow-right"
        aria-label={`Next product ${nextProduct.code}`}
        data-cursor="NEXT"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M7.5 4L13.5 10L7.5 16" />
        </svg>
      </Link>

      <section className="product-detail-stage">
        <button
          type="button"
          className="product-detail-image-wrap"
          onClick={() => animateImageChange(goToNextImage)}
          data-cursor="NEXT VIEW"
          aria-label={`Change image view for ${product.code}`}
        >
          <Image
            key={`${product.slug}-${activeImage}`}
            src={product.gallery[activeImage] || product.image}
            alt={`${product.name} ${product.code} view ${activeImage + 1}`}
            fill
            priority
            sizes="(max-width: 800px) 80vw, 420px"
            className="product-detail-image"
          />
        </button>

        <div className="product-detail-meta">
          <div className="product-detail-dots" aria-hidden="true">
            {product.gallery.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                className={activeImage === index ? "is-active" : ""}
                onClick={() =>
                  animateImageChange(() => {
                    setActiveImage(index);
                  })
                }
                aria-label={`View image ${index + 1}`}
              />
            ))}
          </div>

          <h1>{product.code}</h1>

          <p>{product.price}</p>
          <div className="product-detail-action-stack">
            <a
              href={instagramOrderUrl}
              target="_blank"
              rel="noreferrer"
              className="product-detail-order-link"
              data-cursor="INSTAGRAM"
            >
              Order on Instagram
            </a>

            <button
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
          >
            <span />
            <span />
          </button>
        </div>
      </section>

      <section className="product-info-sheet" aria-hidden={!detailsOpen}>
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
      </section>
    </main>
  );
}
