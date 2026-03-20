import type { Metadata } from "next";
import Link from "next/link";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Services",
  description:
    "Photography services offered by Vera Cole — portraits, editorial, weddings, and landscapes.",
  path: "/services",
});

const services = [
  {
    icon: "👤",
    title: "Portrait Sessions",
    description:
      "Individual, couple, and family portraits in studio or on location. Each session is tailored to your personality and vision.",
    includes: [
      "Pre-session consultation",
      "1–2 hour session",
      "Curated gallery of edited images",
      "Online gallery for sharing & ordering",
    ],
  },
  {
    icon: "📸",
    title: "Editorial & Commercial",
    description:
      "Brand campaigns, lookbooks, and editorial work for publications. Clean, modern imagery that tells your brand story.",
    includes: [
      "Creative direction & moodboard",
      "Half or full-day shoot",
      "Full post-production",
      "Commercial usage license",
    ],
  },
  {
    icon: "💍",
    title: "Wedding Photography",
    description:
      "Documentary-style wedding coverage. I focus on genuine moments — the laughter, the tears, the quiet glances between you.",
    includes: [
      "Engagement session",
      "Full-day coverage",
      "Second photographer option",
      "Curated highlight gallery",
    ],
  },
  {
    icon: "🏔️",
    title: "Landscape & Travel",
    description:
      "Fine art landscape photography available as prints. Commissioned travel and destination photography also available.",
    includes: [
      "Fine art print options",
      "Custom framing available",
      "Commissioned location shoots",
      "Digital licensing for commercial use",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">
          Services
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          What I Offer
        </h1>
        <p className="text-gray-400 max-w-lg mx-auto">
          Every project is unique. Here&apos;s an overview of the photography
          services I provide — reach out to discuss your specific needs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {services.map((s) => (
          <div
            key={s.title}
            className="rounded-xl border border-gray-800 p-8 hover:border-gray-700 transition-colors"
          >
            <span className="text-4xl mb-4 block">{s.icon}</span>
            <h2 className="text-xl font-bold text-white mb-3">{s.title}</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {s.description}
            </p>
            <h3 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-3">
              What&apos;s included
            </h3>
            <ul className="space-y-2">
              {s.includes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-gray-400"
                >
                  <span className="text-amber-500 mt-0.5">&#10003;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="text-center mt-16 p-10 rounded-2xl border border-gray-800 bg-gray-900/30">
        <h2 className="text-2xl font-bold text-white mb-3">
          Ready to create something?
        </h2>
        <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
          Every project starts with a conversation. Tell me about your vision
          and let&apos;s bring it to life.
        </p>
        <Link
          href="/contact"
          className="inline-flex px-6 py-3 rounded-lg bg-amber-600 text-white font-semibold hover:bg-amber-500 transition-colors"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  );
}
