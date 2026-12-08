"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logoGif from "@/assets/gif-logo/OneDott-Final-Logo-Animation.gif";
import oTight from "@/assets/images/logo/onedott-o-tight.png";
import nedottTight from "@/assets/images/logo/onedott-nedott-tight.png";

export function FooterWordmark() {
  const containerRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [playKey, setPlayKey] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setPlaying(true);
            setPlayKey((k) => k + 1);
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const triggerPlay = () => {
    if (reducedMotion) return;
    setPlaying(true);
    setPlayKey((k) => k + 1);
  };

  const showGif = playing && !reducedMotion;

  return (
    <Link
      ref={containerRef}
      href="/"
      aria-label="OneDott home"
      onMouseEnter={triggerPlay}
      onFocus={triggerPlay}
      className="flex w-full items-end gap-[1.4%] no-underline select-none"
    >
      {/* Animated 'o' mark (matches 287x295 proportion of the wordmark) */}
      <span className="relative block w-[16.2%] shrink-0 aspect-[287/295]">
        <Image
          src={oTight}
          alt=""
          fill
          sizes="(max-width: 1280px) 17vw, 210px"
          className={`object-contain ${showGif ? "opacity-0" : "opacity-100"}`}
        />
        {showGif ? (
          <Image
            key={playKey}
            src={`${logoGif.src}?play=${playKey}`}
            alt=""
            fill
            sizes="(max-width: 1280px) 34vw, 420px"
            unoptimized
            className="scale-[1.72] object-contain"
          />
        ) : null}
      </span>

      {/* 'nedott' letters (exact 1461x373 proportion from the wordmark) */}
      <span className="block w-[82.4%] shrink-0">
        <Image
          src={nedottTight}
          alt="OneDott"
          className="h-auto w-full"
          sizes="(max-width: 1280px) 83vw, 1000px"
        />
      </span>
    </Link>
  );
}
