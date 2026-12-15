"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAF3E8] to-[#FFFDF9] py-16 sm:py-20"
    >
      {/* Ambient Editorial Light & Soft Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[#B8822E]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[#DFC08A]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-8 sm:px-14 lg:px-20">
        {/* Clean Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl leading-tight tracking-tight text-[#1F1A17] sm:text-5xl lg:text-[3.25rem]">
            The Art of{" "}
            <span className="italic text-[#96661D]">...jipende</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#5C4E44] sm:text-base">
            Rooted in the Swahili word{" "}
            <span className="font-serif italic font-medium text-[#1F1A17]">
              “jipende”
            </span>
            —love yourself—
            <strong className="font-semibold text-[#1F1A17]">
              M's Skin
            </strong>{" "}
            was born to turn daily moisturizing from a rushed routine into an
            unhurried ritual of softness, radiance, and intentional self-care.
          </p>
        </div>

        {/* Enhanced Mission & Vision Two-Column Editorial Cards */}
        <div className="mt-11 grid grid-cols-1 gap-7 md:grid-cols-2">
          {/* OUR MISSION CARD (Ivory Silk & Gold Hairline) */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#B8822E]/30 bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF9] to-[#F8EFE2] p-8 shadow-[0_18px_45px_rgba(31,26,23,0.07)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#B8822E]/65 hover:shadow-[0_24px_55px_rgba(184,130,46,0.16)] sm:p-10">
            {/* Inner Double-Line Editorial Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#B8822E]/15 transition-colors duration-500 group-hover:border-[#B8822E]/30"
            />

            {/* Subtle Decorative Serif Watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-6 select-none font-serif text-[7.5rem] italic leading-none text-[#B8822E]/[0.06]"
            >
              M
            </span>

            <div className="relative z-10">
              <h3 className="font-serif text-3xl tracking-tight text-[#1F1A17] sm:text-[2rem]">
                Our Mission
              </h3>

              <div className="my-4 h-[1.5px] w-14 bg-gradient-to-r from-[#B8822E] via-[#C6923A] to-transparent transition-all duration-500 group-hover:w-20" />

              <p className="text-sm leading-relaxed text-[#4E4239] sm:text-[15.5px]">
                To craft rich, botanical hand and body butters that deeply
                nourish every skin tone with velvety, long-lasting moisture—making
                luxury self-care accessible in both generous{" "}
                <span className="font-medium text-[#1F1A17]">
                  300g home jars
                </span>{" "}
                and travel-ready{" "}
                <span className="font-medium text-[#1F1A17]">50ml tubes</span>.
              </p>
            </div>

            <div className="relative z-10 mt-8 border-t border-[#B8822E]/15 pt-4">
              <p className="font-serif text-xs italic tracking-wider text-[#8F6524] sm:text-sm">
                Whipped botanical indulgence for everyday glow.
              </p>
            </div>
          </div>

          {/* OUR VISION CARD (Deep Obsidian Espresso & Burnished Gold) */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#B8822E]/30 bg-gradient-to-br from-[#231D19] via-[#1B1613] to-[#120F0D] p-8 text-[#FFFDF9] shadow-[0_22px_50px_rgba(18,15,13,0.24)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#E6C280]/60 hover:shadow-[0_28px_60px_rgba(31,26,23,0.32)] sm:p-10">
            {/* Inner Double-Line Gold Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#E6C280]/15 transition-colors duration-500 group-hover:border-[#E6C280]/35"
            />

            {/* Warm Golden Radial Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -bottom-14 h-52 w-52 rounded-full bg-[#B8822E]/20 blur-3xl transition-opacity duration-500 group-hover:opacity-90"
            />

            {/* Subtle Decorative Serif Watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -bottom-6 select-none font-serif text-[7.5rem] italic leading-none text-[#E6C280]/[0.06]"
            >
              j
            </span>

            <div className="relative z-10">
              <h3 className="font-serif text-3xl tracking-tight text-[#FFFDF9] sm:text-[2rem]">
                Our Vision
              </h3>

              <div className="my-4 h-[1.5px] w-14 bg-gradient-to-r from-[#E6C280] via-[#B8822E] to-transparent transition-all duration-500 group-hover:w-20" />

              <p className="text-sm leading-relaxed text-white/80 sm:text-[15.5px]">
                To set the standard for modern, African-crafted botanical body
                care—celebrated for uncompromising purity, signature sensory
                scents, and inclusive formulations designed for women and men
                to love the skin they're in.
              </p>
            </div>

            <div className="relative z-10 mt-8 border-t border-white/10 pt-4">
              <p className="font-serif text-xs italic tracking-wider text-[#E6C280] sm:text-sm">
                Clean craft. Timeless confidence. Jipende.
              </p>
            </div>
          </div>
        </div>

        {/* Elevated Editorial Quote & CTA Strip */}
        <div className="mt-9 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#B8822E]/25 bg-white/90 px-7 py-5 shadow-[0_12px_32px_rgba(31,26,23,0.05)] backdrop-blur-xs sm:flex-row">
          <p className="text-center font-serif text-sm italic text-[#3F332C] sm:text-left sm:text-base">
            “When you care for your skin with intention, confidence follows
            naturally.”
          </p>

          <Link
            href="#collections"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#B8822E] bg-gradient-to-r from-[#B8822E] via-[#C6923A] to-[#A67222] px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_10px_24px_rgba(184,130,46,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(184,130,46,0.36)]"
          >
            <span>Explore The Butters</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}