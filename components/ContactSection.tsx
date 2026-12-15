"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactSection() {
  const [copied, setCopied] = useState<boolean>(false);

  const phoneDisplay = "+254 711 422967";
  const phoneDigits = "254711422967";
  const instagramHandle = "@_ms_skin";
  const instagramUrl = "https://www.instagram.com/_ms_skin/";

  const whatsappMessage = encodeURIComponent(
    "Hello M's Skin ...jipende! I would love to connect with you."
  );

  const handleCopyNumber = () => {
    navigator.clipboard?.writeText(phoneDisplay);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#B8822E]/25 bg-gradient-to-b from-[#FFFDF9] via-[#FAF3E8] to-[#F3E7D5] pt-10 pb-6 text-[#1F1A17]"
    >
      {/* Ambient Editorial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-56 w-[38rem] -translate-x-1/2 rounded-full bg-[#B8822E]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-8 sm:px-14 lg:px-20">
        {/* Compact Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl leading-tight tracking-tight text-[#1F1A17] sm:text-4xl lg:text-[2.75rem]">
            Get in <span className="italic text-[#96661D]">Touch</span>
          </h2>

          {/* Delicate Gold Divider */}
          <div className="mx-auto my-2 flex max-w-[120px] items-center justify-center gap-2">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B8822E]/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#B8822E]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B8822E]/70" />
          </div>

          <p className="text-xs leading-relaxed text-[#5C4E44] sm:text-sm">
            Have a question about our botanical formulations, stockists, or
            collaborations? Reach out on WhatsApp or connect with{" "}
            <span className="font-serif italic text-[#1F1A17]">...jipende</span>{" "}
            on Instagram.
          </p>
        </div>

        {/* Enhanced Two-Column Editorial Contact Grid */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* LEFT: DIRECT CONTACT CARD (7 cols) */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#B8822E]/35 bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF9] to-[#F7ECDC] p-5 shadow-[0_18px_45px_rgba(31,26,23,0.08)] transition-all duration-500 hover:-translate-y-1 hover:border-[#B8822E]/65 hover:shadow-[0_24px_55px_rgba(184,130,46,0.15)] sm:p-6 lg:col-span-7">
            {/* Inner Double-Line Hairline Frame + Corner Flourishes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#B8822E]/18 transition-colors duration-500 group-hover:border-[#B8822E]/35"
            >
              <span className="absolute -top-px -left-px h-3 w-3 rounded-tl-[20px] border-t-2 border-l-2 border-[#B8822E]/60" />
              <span className="absolute -bottom-px -right-px h-3 w-3 rounded-br-[20px] border-b-2 border-r-2 border-[#B8822E]/60" />
            </div>

            {/* Subtle Decorative Watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-6 select-none font-serif text-[7rem] italic leading-none text-[#B8822E]/[0.05]"
            >
              M
            </span>

            <div className="relative z-10">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl tracking-tight text-[#1F1A17]">
                  Direct Contact
                </h3>
                <span className="font-serif text-xs italic text-[#8F6524]">
                  Personalized skincare guidance &amp; inquiries
                </span>
              </div>

              <div className="my-2.5 h-[1.5px] w-14 bg-gradient-to-r from-[#B8822E] via-[#C6923A] to-transparent transition-all duration-500 group-hover:w-20" />

              {/* Featured Phone Number Plate with One-Tap Copy */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B8822E]/30 bg-gradient-to-r from-[#FAF3E6] via-[#FFFDF9] to-[#FAF3E6] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B8822E]/35 bg-gradient-to-br from-[#FFFDF9] to-[#F4E6D0] text-[#96661D] shadow-xs">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.24em] text-[#8F6524]">
                      Phone &amp; WhatsApp
                    </span>
                    <a
                      href={`tel:+${phoneDigits}`}
                      className="font-serif text-lg font-medium tracking-wide text-[#1F1A17] transition-colors hover:text-[#96661D] sm:text-xl"
                    >
                      {phoneDisplay}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyNumber}
                  title="Copy phone number"
                  className="inline-flex items-center gap-1 rounded-full border border-[#B8822E]/40 bg-white px-3 py-1 text-[10px] font-medium text-[#1F1A17] shadow-2xs transition-all duration-300 hover:border-[#B8822E] hover:bg-[#F3E5CF]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#1EBE5D]" />
                      <span className="font-semibold text-[#1EBE5D]">
                        Copied
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-[#8F6524]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Elevated Brand Info Tiles */}
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-[#B8822E]/20 bg-white/90 px-3.5 py-2.5 shadow-2xs transition-colors hover:border-[#B8822E]/45">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF4EA] text-[#96661D]">
                    <MapPin className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8F6524]">
                      Location
                    </span>
                    <span className="text-xs font-medium text-[#2A221D]">
                      Nairobi, Kenya
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[#B8822E]/20 bg-white/90 px-3.5 py-2.5 shadow-2xs transition-colors hover:border-[#B8822E]/45">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF4EA] text-[#96661D]">
                    <Clock className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8F6524]">
                      Response Hours
                    </span>
                    <span className="text-xs font-medium text-[#2A221D]">
                      Mon – Sat &bull; 8:00 AM – 7:00 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Centered Action Buttons */}
            <div className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-2.5 border-t border-[#B8822E]/15 pt-3.5">
              <a
                href={`https://wa.me/${phoneDigits}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex w-fit items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#1EBE5D] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_8px_18px_rgba(37,211,102,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>

              <a
                href={`tel:+${phoneDigits}`}
                className="inline-flex w-fit items-center justify-center gap-1.5 rounded-full border border-[#B8822E]/45 bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1F1A17] transition-all duration-300 hover:border-[#B8822E] hover:bg-[#FAF4EA]"
              >
                <Phone className="h-3 w-3 text-[#96661D]" />
                <span>Call Direct</span>
              </a>
            </div>
          </div>

          {/* RIGHT: BOUTIQUE INSTAGRAM QR CARD (5 cols) */}
          <div className="group relative flex flex-col items-center justify-between overflow-hidden rounded-[28px] border border-[#B8822E]/40 bg-gradient-to-br from-[#241E1A] via-[#1A1512] to-[#100D0B] p-5 text-center text-[#FFFDF9] shadow-[0_22px_50px_rgba(18,15,13,0.28)] transition-all duration-500 hover:-translate-y-1 hover:border-[#E6C280]/70 hover:shadow-[0_28px_60px_rgba(18,15,13,0.36)] sm:p-6 lg:col-span-5">
            {/* Inner Double-Line Gold Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#E6C280]/18 transition-colors duration-500 group-hover:border-[#E6C280]/35"
            />
            {/* Warm Golden Radial Aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B8822E]/18 blur-3xl"
            />

            <div className="relative z-10 flex w-full flex-col items-center">
              <div className="flex items-center gap-2">
                <InstagramIcon className="h-3.5 w-3.5 text-[#E6C280]" />
                <h3 className="font-serif text-xl tracking-tight text-[#FFFDF9] sm:text-2xl">
                  Scan to Follow
                </h3>
              </div>
              <span className="mt-0.5 text-[10px] tracking-[0.2em] text-[#E6C280]/85 uppercase">
                {instagramHandle}
              </span>

              {/* Compact Framed Instagram QR Code */}
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open @_ms_skin on Instagram"
                className="group/qr relative mt-3 block rounded-2xl border border-[#E6C280]/45 bg-white/5 p-2 shadow-[0_12px_30px_rgba(0,0,0,0.4)] backdrop-blur-xs transition-all duration-500 hover:scale-[1.03] hover:border-[#E6C280]"
              >
                <span className="pointer-events-none absolute -top-1 -left-1 h-3 w-3 rounded-tl-lg border-t-2 border-l-2 border-[#E6C280]" />
                <span className="pointer-events-none absolute -top-1 -right-1 h-3 w-3 rounded-tr-lg border-t-2 border-r-2 border-[#E6C280]" />
                <span className="pointer-events-none absolute -bottom-1 -left-1 h-3 w-3 rounded-bl-lg border-b-2 border-l-2 border-[#E6C280]" />
                <span className="pointer-events-none absolute -bottom-1 -right-1 h-3 w-3 rounded-br-lg border-b-2 border-r-2 border-[#E6C280]" />

                <div className="relative h-36 w-36 overflow-hidden rounded-xl bg-white sm:h-40 sm:w-40">
                  <Image
                    src="/media/instagram-qr.jpeg"
                    alt="M's Skin Instagram QR Code (@_ms_skin)"
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              </a>
            </div>

            {/* Compact Follow Button */}
            <div className="relative z-10 mt-3.5 flex justify-center">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex w-fit items-center justify-center gap-1.5 rounded-full border border-[#E6C280]/55 bg-gradient-to-r from-[#B8822E] via-[#C6923A] to-[#A67222] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_8px_20px_rgba(184,130,46,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(184,130,46,0.4)]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>Follow {instagramHandle}</span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact Editorial Footer Bar */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-[#B8822E]/25 pt-4 text-xs text-[#6E5D52] sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="font-serif text-base font-medium tracking-tight text-[#1F1A17]">
              M&apos;s Skin
            </span>
            <span className="h-3 w-px bg-[#B8822E]/40" />
            <span className="font-serif text-sm italic text-[#96661D]">
              ...jipende
            </span>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap justify-center gap-5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#3F332C]"
          >
            <Link
              href="#home"
              className="transition-colors hover:text-[#B8822E]"
            >
              Home
            </Link>
            <Link
              href="#collections"
              className="transition-colors hover:text-[#B8822E]"
            >
              Our Collection
            </Link>
            <Link
              href="#story"
              className="transition-colors hover:text-[#B8822E]"
            >
              About
            </Link>
            <Link
              href="#contact"
              className="transition-colors hover:text-[#B8822E]"
            >
              Contact
            </Link>
          </nav>

          <p className="text-[11px] text-[#7A695D]">
            &copy; 2026 M&apos;s Skin. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}