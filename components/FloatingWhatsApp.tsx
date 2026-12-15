"use client";

import React from "react";

export default function FloatingWhatsApp() {
  const phoneNumber = "254711422967";
  const message = encodeURIComponent(
    "Hello M's Skin ...jipende! I would like to inquire about your hand & body butters."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Us"
      className="group fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full border border-white/25 bg-gradient-to-r from-[#25D366] to-[#1EBE5D] px-4 py-3 text-white shadow-[0_14px_34px_rgba(37,211,102,0.38)] transition-all duration-300 hover:-translate-y-1 hover:brightness-105 hover:shadow-[0_18px_40px_rgba(37,211,102,0.48)] sm:right-7 sm:bottom-7"
    >
      {/* WhatsApp Icon with Subtle Pulse */}
      <span className="relative flex h-6 w-6 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-ping rounded-full bg-white/35 [animation-duration:2.8s]"
        />
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative h-6 w-6"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.8l6.58-1.726a12.74 12.74 0 0 0 6.324 1.674h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.75-9.052A12.716 12.716 0 0 0 16.004 3.2zm0 23.388h-.004a10.59 10.59 0 0 1-5.398-1.478l-.388-.23-3.904 1.024 1.042-3.806-.252-.402a10.565 10.565 0 0 1-1.622-5.644c0-5.846 4.756-10.602 10.606-10.602 2.832 0 5.494 1.104 7.496 3.108a10.533 10.533 0 0 1 3.102 7.498c0 5.846-4.758 10.532-10.68 10.532zm5.818-7.94c-.318-.16-1.886-.93-2.178-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.238-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.584-1.886-1.77-2.204-.186-.318-.02-.49.14-.648.144-.142.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.52-.536-.716-.546l-.61-.01c-.212 0-.558.08-.85.398-.292.318-1.114 1.088-1.114 2.654 0 1.566 1.14 3.078 1.3 3.29.16.212 2.244 3.426 5.436 4.804.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.886-.77 2.152-1.514.266-.744.266-1.382.186-1.514-.08-.132-.292-.212-.61-.372z" />
        </svg>
      </span>

      {/* Label */}
      <span className="text-xs font-semibold tracking-wide text-white sm:text-sm">
        WhatsApp Us
      </span>
    </a>
  );
}