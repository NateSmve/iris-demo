"use client";

import { useEffect, useCallback } from "react";
import type { GalleryItem } from "@/lib/gallery";

interface LightboxProps {
  item: GalleryItem;
  onClose: () => void;
}

export default function Lightbox({ item, onClose }: LightboxProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/70 hover:text-white p-2 z-10"
        aria-label="Close lightbox"
      >
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 6l16 16M6 22L22 6" />
        </svg>
      </button>

      <div
        className="relative max-w-4xl w-full max-h-[85vh] rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`w-full bg-gradient-to-br ${item.gradient} ${
            item.aspect === "tall" ? "h-[70vh]" :
            item.aspect === "wide" ? "h-[50vh]" :
            "h-[60vh]"
          }`}
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
          <h2 className="text-2xl font-bold text-white mb-2">{item.title}</h2>
          <p className="text-gray-300 text-sm mb-1">{item.description}</p>
          <p className="text-amber-400 text-xs uppercase tracking-wider">
            {item.category}
          </p>
        </div>
      </div>
    </div>
  );
}
