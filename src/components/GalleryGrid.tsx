"use client";

import { useState } from "react";
import { galleryItems, categories, type GalleryItem } from "@/lib/gallery";
import Lightbox from "./Lightbox";

export default function GalleryGrid() {
  const [filter, setFilter] = useState("all");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-10 justify-center">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setFilter(cat.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === cat.value
                ? "bg-amber-600 text-white"
                : "bg-gray-800 text-gray-400 hover:text-white"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {filtered.map((item) => (
          <button
            key={item.id}
            onClick={() => setLightboxItem(item)}
            className={`group relative w-full rounded-xl overflow-hidden block break-inside-avoid ${
              item.aspect === "tall" ? "h-96" :
              item.aspect === "wide" ? "h-48" :
              "h-64"
            }`}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-500 group-hover:scale-105`}
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white text-sm font-semibold bg-black/50 px-4 py-2 rounded-lg">
                View
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white font-semibold text-sm">{item.title}</p>
              <p className="text-gray-300 text-xs mt-1 capitalize">{item.category}</p>
            </div>
          </button>
        ))}
      </div>

      {lightboxItem && (
        <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
      )}
    </>
  );
}
