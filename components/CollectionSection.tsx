"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Bell,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type SelectedSize = "300g" | "50ml";

interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  line: "Signature" | "For Men";
  availabilityNote: string;
  description: string;
  image300g: string;
  image50ml: string;
  comingSoon?: boolean;
}

const PRODUCTS: ProductItem[] = [
  {
    id: "pomtus",
    name: "Pomtus",
    subtitle: "Hand & Body Butter",
    line: "Signature",
    availabilityNote: "Available in 50ml as well",
    description:
      "Richly whipped botanical butter infused with pomegranate and lotus blossom for a velvety glow.",
    image300g: "/media/pomtus-300g.jpg",
    image50ml: "/media/pomtus-50ml.jpg",
  },
  {
    id: "cherie",
    name: "Cherie",
    subtitle: "Hand & Body Butter",
    line: "Signature",
    availabilityNote: "Available in 50ml as well",
    description:
      "Soft, blossom-kissed body butter whipped to a cloud-like texture for 24-hour silky moisture.",
    image300g: "/media/cherie-300g.jpg",
    image50ml: "/media/cherie-50ml.jpg",
  },
  {
    id: "vanibloom",
    name: "VaniBloom",
    subtitle: "Hand & Body Butter",
    line: "Signature",
    availabilityNote: "Available in 50ml as well",
    description:
      "Warm vanilla bean and white floral notes blended into a deeply nourishing daily ritual butter.",
    image300g: "/media/vanibloom-300g.jpg",
    image50ml: "/media/vanibloom-50ml.jpg",
  },
  {
    id: "for-men",
    name: "VaniBloom & Pomtus",
    subtitle: "For Men • Coming Soon",
    line: "For Men",
    availabilityNote: "Available in 50ml as well",
    description:
      "Obsidian-edition botanical moisture engineered for fast-absorbing, non-greasy daily hydration.",
    image300g: "/media/1000822410.jpg",
    image50ml: "/media/1000822409.jpg",
    comingSoon: true,
  },
];

export default function CollectionSection() {
  const [selectedSizes, setSelectedSizes] = useState<
    Record<string, SelectedSize>
  >({});
  const [pausedCards, setPausedCards] = useState<Record<string, boolean>>({});
  const [notifiedIds, setNotifiedIds] = useState<Record<string, boolean>>({});

  // Auto-toggle between 300g and 50ml every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setSelectedSizes((prev) => {
        const next = { ...prev };
        PRODUCTS.forEach((product) => {
          if (!pausedCards[product.id]) {
            const current = prev[product.id] || "300g";
            next[product.id] = current === "300g" ? "50ml" : "300g";
          }
        });
        return next;
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [pausedCards]);

  const getSize = (id: string): SelectedSize => selectedSizes[id] || "300g";

  const handleManualToggle = (id: string, targetSize?: SelectedSize) => {
    setPausedCards((prev) => ({ ...prev, [id]: true }));
    setSelectedSizes((prev) => {
      const current = prev[id] || "300g";
      return {
        ...prev,
        [id]: targetSize ?? (current === "300g" ? "50ml" : "300g"),
      };
    });
  };

  const handleNotify = (id: string) => {
    setNotifiedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="collections"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAF4EA] to-[#FFFDF9] py-10 sm:py-12"
    >
      {/* Generous Left/Right Margin Container */}
      <div className="mx-auto max-w-6xl px-8 sm:px-14 lg:px-20">
        {/* Section Header with Enlarged Title */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl leading-tight tracking-tight text-[#1F1A17] sm:text-5xl lg:text-[3.35rem]">
            Our Collection
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#5C4E44] sm:text-sm">
            Three signature botanical flavours crafted in indulgent{" "}
            <span className="font-medium text-[#1F1A17]">300g jars</span>—with
            every scent{" "}
            <span className="font-medium text-[#96661D]">
              available in 50ml tubes as well
            </span>
            —plus an exclusive preview of our upcoming{" "}
            <span className="font-serif italic text-[#8F6524]">For Men</span>{" "}
            edition.
          </p>
        </div>

        {/* Wider & Shorter 4-Card Grid */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => {
            const currentSize = getSize(product.id);
            const sizeLabel =
              currentSize === "300g" ? "300g Jar" : "50ml Tube";
            const isNotified = !!notifiedIds[product.id];

            const whatsappText = encodeURIComponent(
              `Hello M's Skin! I would like to order ${product.name} (${sizeLabel}).`
            );

            return (
              <article
                key={product.id}
                onMouseEnter={() =>
                  setPausedCards((prev) => ({ ...prev, [product.id]: true }))
                }
                onMouseLeave={() =>
                  setPausedCards((prev) => ({ ...prev, [product.id]: false }))
                }
                className={`group relative flex h-[385px] flex-col overflow-hidden rounded-3xl border transition-all duration-500 ${
                  product.comingSoon
                    ? "border-[#1F1A17]/20 bg-[#181513] text-white shadow-[0_18px_45px_rgba(18,15,13,0.22)]"
                    : "border-[#B8822E]/20 bg-white text-[#1F1A17] shadow-[0_14px_38px_rgba(31,26,23,0.07)] hover:-translate-y-1 hover:border-[#B8822E]/50 hover:shadow-[0_20px_45px_rgba(184,130,46,0.16)]"
                }`}
              >
                {/* Vertically Compact Picture Section (56%) */}
                <div
                  onClick={() => handleManualToggle(product.id)}
                  title="Click to switch between 300g Jar and 50ml Tube"
                  className="relative h-[56%] w-full shrink-0 cursor-pointer overflow-hidden bg-[#F5ECE0]"
                >
                  <Image
                    src={product.image300g}
                    alt={`${product.name} 300g Jar`}
                    fill
                    unoptimized
                    className={`object-cover transition-all duration-700 ease-out ${
                      product.comingSoon
                        ? "scale-105 blur-[5px] brightness-75"
                        : "group-hover:scale-105"
                    } ${
                      currentSize === "300g"
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95 pointer-events-none"
                    }`}
                  />
                  <Image
                    src={product.image50ml}
                    alt={`${product.name} 50ml Tube`}
                    fill
                    unoptimized
                    className={`object-cover transition-all duration-700 ease-out ${
                      product.comingSoon
                        ? "scale-105 blur-[5px] brightness-75"
                        : "group-hover:scale-105"
                    } ${
                      currentSize === "50ml"
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95 pointer-events-none"
                    }`}
                  />

                  {/* Large Horizontal "Coming Soon" Typography over Blurred Men's Image */}
                  {product.comingSoon && (
                    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/20 px-4">
                      <span className="whitespace-nowrap font-serif text-3xl font-normal italic tracking-wide text-[#FFFDF9] drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]">
                        Coming Soon
                      </span>
                    </div>
                  )}

                  {/* Left/Right Toggle Arrows */}
                  <button
                    type="button"
                    aria-label="Previous size"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleManualToggle(product.id);
                    }}
                    className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full border border-[#B8822E]/30 bg-white/90 p-1 text-[#3F332C] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-[#B8822E] hover:text-white group-hover:opacity-100"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next size"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleManualToggle(product.id);
                    }}
                    className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full border border-[#B8822E]/30 bg-white/90 p-1 text-[#3F332C] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-[#B8822E] hover:text-white group-hover:opacity-100"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>

                  {/* Two Image Indicator Dots */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-2 right-3 z-20 flex items-center gap-1 rounded-full bg-black/35 px-2 py-1 backdrop-blur-sm"
                  >
                    {(["300g", "50ml"] as SelectedSize[]).map((dotSize) => (
                      <button
                        key={dotSize}
                        type="button"
                        aria-label={`View ${dotSize}`}
                        onClick={() => handleManualToggle(product.id, dotSize)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          currentSize === dotSize
                            ? "w-4 bg-[#E6C280]"
                            : "w-1.5 bg-white/70 hover:bg-white"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Details, Description & Action Area (44%) */}
                <div className="flex h-[44%] flex-col justify-between px-4 py-2.5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-serif text-base leading-tight tracking-wide">
                          {product.name}
                        </h3>
                        <p
                          className={`truncate text-[11px] leading-tight ${
                            product.comingSoon
                              ? "text-[#E6C280]"
                              : "text-[#8F6524]"
                          }`}
                        >
                          {product.availabilityNote}
                        </p>
                      </div>

                      {/* Compact 300g / 50ml Pill Switcher */}
                      <div className="flex shrink-0 items-center gap-1">
                        {(["300g", "50ml"] as SelectedSize[]).map(
                          (sizeOption) => {
                            const isSelected = currentSize === sizeOption;
                            return (
                              <button
                                key={sizeOption}
                                type="button"
                                onClick={() =>
                                  handleManualToggle(product.id, sizeOption)
                                }
                                className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider transition-all duration-300 ${
                                  product.comingSoon
                                    ? isSelected
                                      ? "border-[#E6C280] bg-[#E6C280]/20 text-[#E6C280]"
                                      : "border-white/15 bg-white/5 text-white/65"
                                    : isSelected
                                    ? "border-[#B8822E] bg-[#FAF4EA] text-[#8F6524]"
                                    : "border-[#B8822E]/20 bg-transparent text-[#6E5D52]"
                                }`}
                              >
                                {sizeOption}
                              </button>
                            );
                          }
                        )}
                      </div>
                    </div>

                    {/* Concise 2-Line Description */}
                    <p
                      className={`mt-1.5 line-clamp-2 text-[11px] leading-snug ${
                        product.comingSoon ? "text-white/75" : "text-[#5C4E44]"
                      }`}
                    >
                      {product.description}
                    </p>
                  </div>

                  {/* Action Button */}
                  {product.comingSoon ? (
                    <button
                      type="button"
                      onClick={() => handleNotify(product.id)}
                      className={`flex w-full items-center justify-center gap-1.5 rounded-full border py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                        isNotified
                          ? "border-[#E6C280] bg-[#E6C280]/15 text-[#E6C280]"
                          : "border-white/25 bg-white/10 text-white hover:border-[#E6C280] hover:bg-[#B8822E]"
                      }`}
                    >
                      {isNotified ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>On Waitlist</span>
                        </>
                      ) : (
                        <>
                          <Bell className="h-3 w-3" />
                          <span>Notify Me</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <a
                      href={`https://wa.me/254711422967?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn flex w-full items-center justify-center gap-1.5 rounded-full border border-[#B8822E] bg-gradient-to-r from-[#B8822E] via-[#C6923A] to-[#A67222] py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_6px_16px_rgba(184,130,46,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(184,130,46,0.34)]"
                    >
                      <span>Order {sizeLabel}</span>
                      <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}