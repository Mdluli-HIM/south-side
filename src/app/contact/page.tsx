"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { contact, emailUrl } from "@/config/contact";
import { OrderAction } from "@/components/south-side/south-side-soon-note";

// Each label is also the email subject once enquiries open
// (src/config/contact.ts); until then each opens the "opens soon" note.
const contactServices = [
  {
    id: "01",
    label: "Shop enquiries",
  },
  {
    id: "02",
    label: "Custom xibelani orders",
  },
  {
    id: "03",
    label: "Wedding & bridal sets",
  },
  {
    id: "04",
    label: "Heritage collaborations",
  },
  {
    id: "05",
    label: "Ceremony styling",
  },
  {
    id: "06",
    label: "Cultural event bookings",
  },
];

export default function ContactPage() {
  const pageRef = useRef<HTMLElement | null>(null);
  const introRef = useRef<HTMLDivElement | null>(null);
  const wordRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const page = pageRef.current;
    const intro = introRef.current;
    const word = wordRef.current;

    if (!page || !intro || !word) return;

    const ctx = gsap.context(() => {
      const setGlowX = gsap.quickTo(page, "--contact-glow-x", {
        duration: 0.65,
        ease: "power3.out",
      });

      const setGlowY = gsap.quickTo(page, "--contact-glow-y", {
        duration: 0.65,
        ease: "power3.out",
      });

      const handlePointerMove = (event: PointerEvent) => {
        setGlowX(event.clientX);
        setGlowY(event.clientY);
      };

      page.addEventListener("pointermove", handlePointerMove);

      const introTimeline = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      introTimeline
        .fromTo(
          word,
          {
            y: 42,
            opacity: 0,
            scale: 0.94,
            filter: "blur(14px)",
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 1,
          },
        )
        .to(word, {
          scale: 1.035,
          duration: 0.75,
          ease: "sine.inOut",
        })
        .to(
          intro,
          {
            yPercent: -100,
            duration: 1.15,
            ease: "expo.inOut",
          },
          "+=0.16",
        )
        .from(
          ".south-contact-back",
          {
            x: -18,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.35",
        )
        .from(
          ".south-contact-card-top > *",
          {
            y: 14,
            opacity: 0,
            stagger: 0.06,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6",
        )
        .from(
          ".south-contact-portrait",
          {
            y: 36,
            opacity: 0,
            scale: 0.92,
            rotate: -1.5,
            duration: 1,
            ease: "expo.out",
          },
          "-=0.55",
        )
        .from(
          ".south-contact-lead",
          {
            y: 28,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.75",
        )
        .from(
          ".south-contact-link",
          {
            y: 16,
            opacity: 0,
            stagger: 0.08,
            duration: 0.75,
            ease: "power3.out",
          },
          "-=0.58",
        )
        .from(
          ".south-contact-service-item",
          {
            y: 18,
            opacity: 0,
            stagger: 0.055,
            duration: 0.75,
            ease: "power3.out",
          },
          "-=0.55",
        )
        // fromTo with explicit end values: the footer links have a CSS
        // opacity transition, which left a staggered from() stuck at 0.
        .fromTo(
          ".south-contact-card-bottom > *",
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
          "-=0.55",
        );

      const serviceItems = gsap.utils.toArray<HTMLElement>(
        ".south-contact-service-item",
      );

      serviceItems.forEach((item) => {
        const label = item.querySelector(".south-contact-service-label");
        const arrow = item.querySelector(".south-contact-service-arrow");
        const index = item.querySelector(".south-contact-service-index");

        const handleMove = (event: PointerEvent) => {
          const bounds = item.getBoundingClientRect();
          const x = event.clientX - bounds.left - bounds.width / 2;
          const y = event.clientY - bounds.top - bounds.height / 2;

          gsap.to(item, {
            x: x * 0.16,
            y: y * 0.32,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });

          gsap.to(label, {
            x: x * 0.055,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });

          gsap.to(index, {
            x: x * -0.035,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });

          gsap.to(arrow, {
            x: x * 0.055,
            y: y * 0.12,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });
        };

        const handleEnter = () => {
          gsap.to(item, {
            scale: 1.018,
            duration: 0.35,
            ease: "power3.out",
          });

          gsap.to(arrow, {
            opacity: 1,
            rotate: 0,
            duration: 0.35,
            ease: "power3.out",
          });
        };

        const handleLeave = () => {
          gsap.to(item, {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: "elastic.out(1, 0.45)",
          });

          gsap.to([label, index, arrow], {
            x: 0,
            y: 0,
            duration: 0.65,
            ease: "elastic.out(1, 0.45)",
          });

          gsap.to(arrow, {
            opacity: 0,
            rotate: -8,
            duration: 0.35,
            ease: "power3.out",
          });
        };

        item.addEventListener("pointermove", handleMove);
        item.addEventListener("pointerenter", handleEnter);
        item.addEventListener("pointerleave", handleLeave);

        return () => {
          item.removeEventListener("pointermove", handleMove);
          item.removeEventListener("pointerenter", handleEnter);
          item.removeEventListener("pointerleave", handleLeave);
        };
      });

      const contactLinks = gsap.utils.toArray<HTMLElement>(
        ".south-contact-link",
      );

      contactLinks.forEach((link) => {
        const handleEnter = () => {
          gsap.to(link, {
            x: 8,
            duration: 0.38,
            ease: "power3.out",
            overwrite: "auto",
          });
        };

        const handleLeave = () => {
          gsap.to(link, {
            x: 0,
            duration: 0.55,
            ease: "elastic.out(1, 0.5)",
            overwrite: "auto",
          });
        };

        link.addEventListener("pointerenter", handleEnter);
        link.addEventListener("pointerleave", handleLeave);

        return () => {
          link.removeEventListener("pointerenter", handleEnter);
          link.removeEventListener("pointerleave", handleLeave);
        };
      });

      return () => {
        page.removeEventListener("pointermove", handlePointerMove);
      };
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="south-contact-page">
      <div ref={introRef} className="south-contact-intro" aria-hidden="true">
        <p className="south-contact-intro-side">Welcome to Xibelani</p>
        <h1 ref={wordRef}>Contact.</h1>
      </div>

      <Link href="/" className="south-contact-back" aria-label="Back to home">
        <span className="south-contact-back-glyph" aria-hidden="true">
          <span className="south-contact-back-line south-contact-back-line-one" />
          <span className="south-contact-back-line south-contact-back-line-two" />
        </span>
      </Link>

      <section className="south-contact-card">
        {/* The visible "Contact." heading is part of the aria-hidden intro. */}
        <h1 className="south-sr-only">Contact Xibelani</h1>

        <div className="south-contact-card-top">
          <p className="south-contact-card-top-left">Xibelani</p>
          <p className="south-contact-card-top-center">Index</p>
          <p className="south-contact-card-top-right">Limpopo, ZA</p>
        </div>

        <div className="south-contact-card-grid">
          <div className="south-contact-portrait-wrap">
            <div className="south-contact-portrait">
              <Image
                src="/images/contact/contact-portrait.jpg"
                alt="Xibelani contact portrait"
                width={320}
                height={400}
                priority
              />
            </div>
          </div>

          <div className="south-contact-info">
            <p className="south-contact-lead">
              Limpopo and Mpumalanga based traditional attire studio working
              within xibelani skirts, Tsonga dance garments, ceremony styling,
              and heritage archive direction.
            </p>

            <div className="south-contact-links">
              {/* Hidden until the studio email exists (src/config/contact.ts). */}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="south-contact-link"
                >
                  <span className="south-contact-link-text">
                    {contact.email}
                  </span>
                  <span className="south-contact-link-meta">Email</span>
                </a>
              )}

              <OrderAction
                href={contact.instagramUrl}
                external
                className="south-contact-link"
              >
                <span className="south-contact-link-text">Instagram</span>
                <span className="south-contact-link-meta">Social</span>
              </OrderAction>
            </div>

            <div className="south-contact-service-list">
              {contactServices.map((service) => (
                <OrderAction
                  key={service.id}
                  href={emailUrl(service.label)}
                  note={`Your enquiry: ${service.label}.`}
                  className="south-contact-service-item"
                >
                  <span className="south-contact-service-index">
                    {service.id}
                  </span>

                  <span className="south-contact-service-label">
                    {service.label}
                  </span>

                  <span className="south-contact-service-arrow">↗</span>
                </OrderAction>
              ))}
            </div>
          </div>
        </div>

        <div className="south-contact-card-bottom">
          <p>© 2026 Xibelani</p>

          <Link href="/" className="south-contact-footer-link">
            Back to index
          </Link>
        </div>
      </section>
    </main>
  );
}
