"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Our Collection", href: "#collections", id: "collections" },
  { label: "About", href: "#story", id: "story" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const whatsappUrl = `https://wa.me/254711422967?text=${encodeURIComponent(
    "Hello M's Skin ...jipende! I would love to connect with you."
  )}`;

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);

      const sectionIds = ["home", "collections", "story", "contact"];
      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 160) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "lg:left-[8%] lg:right-[8%]"
          : "lg:left-[28.8%] lg:right-[4%]"
      }`}
    >
      <div className="px-4 pt-3 sm:px-6 lg:px-0 lg:pt-3">
        <div
          className={`relative flex items-center justify-between rounded-full border px-5 py-2 transition-all duration-500 backdrop-blur-md ${
            scrolled
              ? "border-[#B8822E]/45 bg-[#FFFDF9]/95 shadow-[0_16px_40px_rgba(31,26,23,0.16)]"
              : "border-[#B8822E]/30 bg-[#FFFDF9]/88 shadow-[0_12px_32px_rgba(31,26,23,0.12)]"
          }`}
        >
          {/* Subtle Inner Hairline Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3px] rounded-full border border-[#B8822E]/12"
          />

          {/* Brand Logo + Wordmark */}
          <Link
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="group relative z-10 flex items-center gap-2.5"
          >
            <div className="relative h-9 w-11 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/media/logo.png"
                alt="M's Skin ...jipende"
                fill
                unoptimized
                className="object-contain contrast-[1.08] saturate-[1.15]"
              />
            </div>
            <span className="hidden h-3.5 w-px bg-[#B8822E]/35 sm:inline-block" />
            <span className="font-serif text-sm italic tracking-wide text-[#8F6524]">
              ...jipende
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="relative z-10 hidden items-center gap-7 text-[10px] font-medium uppercase tracking-[0.22em] text-[#2A221D]/90 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative py-1 transition-colors duration-300 ${
                    isActive
                      ? "font-semibold text-[#96661D]"
                      : "hover:text-[#B8822E]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-1/2 h-[1.5px] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#B8822E] to-transparent transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Actions + Mobile Toggle */}
          <div className="relative z-10 flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="group hidden items-center gap-1.5 rounded-full border border-[#B8822E]/35 bg-[#FAF4EA] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3F332C] transition-all duration-300 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white sm:inline-flex"
            >
              <MessageCircle className="h-3 w-3 text-[#1EBE5D] transition-colors group-hover:text-white" />
              <span>WhatsApp</span>
            </a>

            <Link
              href="#collections"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#B8822E] bg-gradient-to-r from-[#B8822E] via-[#C6923A] to-[#A67222] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-[0_6px_18px_rgba(184,130,46,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(184,130,46,0.36)]"
            >
              <span>Shop</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#B8822E]/25 bg-white text-[#2A221D] transition-colors hover:border-[#B8822E] hover:text-[#B8822E] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="mt-2 rounded-3xl border border-[#B8822E]/25 bg-[#FFFDF9]/96 p-5 shadow-[0_18px_45px_rgba(31,26,23,0.16)] backdrop-blur-md md:hidden">
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col items-center gap-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#2A221D]/90"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1 transition-colors hover:text-[#B8822E]"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#1EBE5D] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}