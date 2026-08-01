"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export type SouthSideStudioArchiveItem = {
  slug: string;
  number: string;
  title: string;
  eyebrow: string;
  location: string;
  category: string;
  year: string;
  archiveId: string;
  image: string;
  story: string;
  note: string;
  services: string[];
  materials: string[];
};

type SouthSideStudioDetailProps = {
  item: SouthSideStudioArchiveItem;
  previousItem: SouthSideStudioArchiveItem;
  nextItem: SouthSideStudioArchiveItem;
};

export default function SouthSideStudioDetail({
  item,
  previousItem,
  nextItem,
}: SouthSideStudioDetailProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".studio-archive-meta-top > *", {
        y: -12,
        opacity: 0,
        stagger: 0.06,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from(".studio-archive-main-image-wrap", {
        y: 26,
        opacity: 0,
        scale: 0.965,
        duration: 1,
        delay: 0.08,
        ease: "power3.out",
      });

      gsap.from(".studio-archive-side-link", {
        opacity: 0,
        x: (index) => (index === 0 ? -14 : 14),
        stagger: 0.06,
        duration: 0.75,
        delay: 0.18,
        ease: "power3.out",
      });

      gsap.from(".studio-archive-hero-bottom > *", {
        y: 16,
        opacity: 0,
        stagger: 0.08,
        duration: 0.75,
        delay: 0.25,
        ease: "power3.out",
      });

      gsap.from(".studio-service-column > *", {
        y: 22,
        opacity: 0,
        stagger: 0.075,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".studio-archive-info-page",
          start: "top 72%",
        },
      });

      gsap.from(".studio-service-foot > *", {
        y: 18,
        opacity: 0,
        stagger: 0.06,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".studio-archive-info-page",
          start: "top 72%",
        },
      });
    },
    { scope: root },
  );

  return (
    <main ref={root} className="studio-archive-page">
      <section className="studio-archive-hero">
        <header className="studio-archive-meta-top">
          <p>Explore the archive, ©2026 Studio</p>
          <p>{item.eyebrow}</p>
          <p>
            {item.title} / {item.location}
          </p>
        </header>

        <Link
          href={`/studio/${previousItem.slug}`}
          className="studio-archive-side-link studio-archive-prev"
          data-cursor="BACK"
        >
          Back
        </Link>

        <Link
          href={`/studio/${nextItem.slug}`}
          className="studio-archive-side-link studio-archive-next"
          data-cursor="NEXT"
        >
          Next
        </Link>

        <div className="studio-archive-main-image-wrap">
          <Image
            src={item.image}
            alt={`Xibelani Heritage ${item.title}`}
            fill
            priority
            sizes="(max-width: 900px) 84vw, 620px"
            className="studio-archive-main-image"
          />
        </div>

        <div className="studio-archive-hero-bottom">
          <div>
            <p>Xibelani Heritage is a cultural system that creates</p>
            <span>
              Traditional and contemporary experiences for Tsonga dance attire,
              ceremony styling, fabric studies, and heritage archives.
            </span>
          </div>

          <div>
            <p>Explore {item.number}</p>
            <span>
              {item.title}, {item.year}. Explore the archive, ©2026 Studio.
            </span>
          </div>

          <div>
            <p>Archive note</p>
            <span>{item.note}</span>
          </div>
        </div>
      </section>

      <section className="studio-archive-info-page">
        <aside className="studio-service-brand">
          <h1>Xibelani</h1>

          <p>
            {item.title} / {item.category} / {item.location}
          </p>
        </aside>

        <section className="studio-service-column">
          <p className="studio-service-label">Services</p>

          <div className="studio-service-list">
            {item.services.map((service) => (
              <p key={service}>{service}</p>
            ))}

            <p>Brand Strategy</p>
            <p>Positioning</p>
          </div>

          <div className="studio-service-press">
            <p>Press</p>
            <p>Visual Journal</p>
            <p>[Xibelani Heritage] {item.year}</p>
          </div>
        </section>

        <div className="studio-service-foot">
          <div>
            <p>Explore {item.number}</p>
            <span>Collection, explore the archive, ©{item.year} Studio</span>
          </div>

          <div>
            <p>Material story</p>
            <span>{item.story}</span>
          </div>

          <div>
            <p>Materials</p>
            <span>{item.materials.join(" / ")}</span>
          </div>
        </div>
      </section>
    </main>
  );
}
