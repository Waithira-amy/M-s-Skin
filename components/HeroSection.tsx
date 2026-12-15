"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Droplets } from "lucide-react";

export default function HeroSection() {
  const fgVideoRef = useRef<HTMLVideoElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg || !bg) return;

    const PLAYBACK_SPEED = 0.7;
    fg.playbackRate = PLAYBACK_SPEED;
    bg.playbackRate = PLAYBACK_SPEED;

    const syncPlayback = () => {
      if (fg.playbackRate !== PLAYBACK_SPEED) fg.playbackRate = PLAYBACK_SPEED;
      if (bg.playbackRate !== PLAYBACK_SPEED) bg.playbackRate = PLAYBACK_SPEED;

      if (Math.abs(bg.currentTime - fg.currentTime) > 0.15) {
        bg.currentTime = fg.currentTime;
      }
      if (fg.paused && !bg.paused) bg.pause();
      if (!fg.paused && bg.paused) bg.play().catch(() => {});
    };

    const handleSeeked = () => {
      bg.currentTime = fg.currentTime;
    };

    fg.addEventListener("loadedmetadata", syncPlayback);
    fg.addEventListener("timeupdate", syncPlayback);
    fg.addEventListener("play", syncPlayback);
    fg.addEventListener("pause", syncPlayback);
    fg.addEventListener("seeked", handleSeeked);

    return () => {
      fg.removeEventListener("loadedmetadata", syncPlayback);
      fg.removeEventListener("timeupdate", syncPlayback);
      fg.removeEventListener("play", syncPlayback);
      fg.removeEventListener("pause", syncPlayback);
      fg.removeEventListener("seeked", handleSeeked);
    };
  }, []);

  return (
    <section className="relative flex min-h-screen w-screen flex-col overflow-hidden bg-[#FAF4EA] lg:h-screen lg:block">
      {/* FULL-SCREEN VIDEO LAYER */}
      <div className="relative order-2 h-[65vh] w-full overflow-hidden lg:order-none lg:absolute lg:inset-0 lg:h-full">
        {/* 1. AMBIENT BLURRED BACKGROUND VIDEO */}
        <video
          ref={bgVideoRef}
          src="/media/1000822407_2.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-95 saturate-110"
        />

        {/* Subtle warm ivory tint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#FFFDF9]/20"
        />

        {/* 2. FOREGROUND CRISP VIDEO: Starts flush where sidebar ends (left-[27.3%]) and ends at right-[4%] */}
        <div className="relative z-10 h-full w-full overflow-hidden drop-shadow-[0_24px_60px_rgba(31,26,23,0.28)] lg:absolute lg:top-[10%] lg:bottom-[10%] lg:left-[27.3%] lg:right-[4%] lg:h-auto lg:w-auto lg:rounded-r-[14px]">
          <video
            ref={fgVideoRef}
            src="/media/1000822407_2.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-fill"
          />
        </div>
      </div>

      {/* ENHANCED WHITE LUXURY SIDEBAR CARD */}
      <aside className="relative order-1 z-20 flex w-full flex-col justify-between rounded-b-[28px] bg-gradient-to-b from-[#FFFFFF] via-[#FFFFFF] to-[#FDF9F2] px-6 py-6 shadow-[0_24px_60px_rgba(31,26,23,0.16)] lg:order-none lg:absolute lg:top-[10%] lg:bottom-[10%] lg:left-[5.0%] lg:w-[22.3%] lg:rounded-l-[14px] lg:rounded-r-none lg:border-r lg:border-[#B8822E]/25 lg:px-5 lg:py-3.5 lg:shadow-[12px_0_40px_rgba(31,26,23,0.08)]">
        {/* Inner Hairline Gold Frame & Corner Accents (Desktop) */}
        <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-2 lg:rounded-[10px] lg:border lg:border-[#B8822E]/18">
          <span className="absolute -top-px -left-px h-3 w-3 rounded-tl-[10px] border-t-2 border-l-2 border-[#B8822E]/60" />
          <span className="absolute -bottom-px -left-px h-3 w-3 rounded-bl-[10px] border-b-2 border-l-2 border-[#B8822E]/60" />
        </div>

        {/* Top/Center Enlarged Bouncing Logo, Tagline & Navigation */}
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Enlarged Bouncing Logo */}
          <div className="animate-luxury-bounce hover:[animation-play-state:paused] relative h-48 w-56 sm:h-52 sm:w-60 lg:h-48 lg:w-56 xl:h-52 xl:w-64">
            <Image
              src="/media/logo.png"
              alt="M's Skin ...jipende official logo"
              fill
              priority
              unoptimized
              className="object-contain contrast-[1.08] saturate-[1.16] drop-shadow-[0_14px_26px_rgba(184,130,46,0.22)]"
            />
          </div>

          <p className="-mt-3.5 font-serif text-sm italic tracking-wide text-[#3F332C] xl:text-[15px]">
            Nourish your glow, every day.
          </p>

          {/* Clickable Vertical Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="mt-2.5 flex flex-wrap justify-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#2A221D]/85 lg:flex-col lg:gap-1.5"
          >
            {[
              { label: "The Butters", href: "#collections" },
              { label: "Ingredients", href: "#ingredients" },
              { label: "Our Ritual", href: "#story" },
              { label: "Order Now", href: "#contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative inline-flex items-center justify-center gap-2 py-0.5 transition-colors duration-300 hover:text-[#B8822E]"
              >
                <span className="hidden h-px w-0 bg-[#B8822E] transition-all duration-300 group-hover:w-3.5 lg:inline-block" />
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                  {item.label}
                </span>
                <span className="hidden h-px w-0 bg-[#B8822E] transition-all duration-300 group-hover:w-3.5 lg:inline-block" />
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Interactive CTA */}
        <div className="relative z-10 mt-3 flex flex-col items-center gap-1 lg:mt-0">
          <Link
            href="#collections"
            className="group relative flex w-full items-center justify-center gap-1.5 overflow-hidden rounded-full border border-[#B8822E] bg-gradient-to-r from-[#B8822E] via-[#C6923A] to-[#A67222] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-[0_10px_24px_rgba(184,130,46,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(184,130,46,0.36)]"
          >
            <span>Shop Collection</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <div className="flex items-center gap-1.5 text-[9px] font-medium tracking-[0.15em] text-[#5C4E44]/85">
            <Droplets className="h-2.5 w-2.5 text-[#B8822E]" />
            <span>50ml Tubes &bull; 300g Jars</span>
          </div>
        </div>
      </aside>
    </section>
  );
}