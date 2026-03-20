import type { Metadata } from "next";
import Link from "next/link";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "About",
  description:
    "Learn about Vera Cole — a portrait and editorial photographer based in New York.",
  path: "/about",
});

const milestones = [
  { year: "2015", text: "Started freelance photography" },
  { year: "2017", text: "First editorial publication" },
  { year: "2019", text: "Opened home studio" },
  { year: "2021", text: "500+ sessions completed" },
  { year: "2023", text: "International assignment work" },
];

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Portrait placeholder */}
        <div className="rounded-2xl overflow-hidden">
          <div className="w-full h-96 md:h-[32rem] bg-gradient-to-br from-amber-800 via-stone-900 to-gray-950 flex items-end p-8">
            <div>
              <p className="text-amber-400 text-xs uppercase tracking-widest mb-2">
                [Placeholder Portrait]
              </p>
              <p className="text-gray-400 text-sm">
                This would be a professional headshot in a real portfolio.
              </p>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div>
          <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">
            About
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
            Hi, I&apos;m Vera
          </h1>
          <div className="space-y-4 text-gray-400 leading-relaxed">
            <p>
              [PLACEHOLDER] This is a fictional photographer profile. In a real
              portfolio, this section would contain the photographer&apos;s
              personal story, creative philosophy, and professional background.
            </p>
            <p>
              My approach to photography blends documentary instinct with an
              editorial eye. I believe the best images come from genuine
              connection — not posed perfection.
            </p>
            <p>
              Whether it&apos;s a candid wedding moment, a carefully lit portrait
              session, or a landscape at the edge of daylight, I aim to create
              images that feel both immediate and enduring.
            </p>
          </div>

          <div className="mt-10">
            <h2 className="text-lg font-bold text-white mb-6">Timeline</h2>
            <div className="space-y-4">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-4 items-baseline">
                  <span className="text-amber-400 font-mono text-sm font-bold w-12 shrink-0">
                    {m.year}
                  </span>
                  <span className="text-gray-400 text-sm">{m.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex px-6 py-3 rounded-lg bg-amber-600 text-white font-semibold hover:bg-amber-500 transition-colors"
            >
              Work with me
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
