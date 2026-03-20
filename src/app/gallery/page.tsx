import type { Metadata } from "next";
import { buildMeta } from "@/lib/seo";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = buildMeta({
  title: "Gallery",
  description:
    "Browse the photography portfolio of Vera Cole — portraits, editorial, weddings, and landscape work.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">
          Portfolio
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Gallery
        </h1>
        <p className="text-gray-400 max-w-lg mx-auto">
          A curated selection of work across portraits, editorial, weddings, and
          landscapes.
        </p>
      </div>
      <GalleryGrid />
    </div>
  );
}
