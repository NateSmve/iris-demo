import Link from "next/link";
import { galleryItems } from "@/lib/gallery";

const featured = galleryItems.slice(0, 6);

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-gray-950 to-gray-950" />
        <div className="relative max-w-6xl mx-auto px-6 py-32 md:py-44">
          <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Photography &amp; Visual Storytelling
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 max-w-3xl">
            Capturing moments that speak for themselves
          </h1>
          <p className="text-lg text-gray-400 max-w-xl mb-10">
            Portrait, editorial, and wedding photography with a timeless,
            editorial perspective. Based in New York, available worldwide.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/gallery"
              className="px-6 py-3 rounded-lg bg-amber-600 text-white font-semibold hover:bg-amber-500 transition-colors"
            >
              View Gallery
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg border border-gray-700 text-gray-300 font-semibold hover:border-gray-500 hover:text-white transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">
              Selected Work
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Featured Gallery
            </h2>
          </div>
          <Link
            href="/gallery"
            className="hidden md:inline-flex text-sm text-gray-400 hover:text-amber-400 transition-colors"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className={`group relative rounded-xl overflow-hidden ${
                item.aspect === "tall" ? "row-span-2 min-h-80" :
                item.aspect === "wide" ? "col-span-1 min-h-48" :
                "min-h-48"
              }`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-500 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-semibold text-sm">{item.title}</p>
                <p className="text-gray-300 text-xs mt-1">{item.category}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/gallery"
            className="text-sm text-gray-400 hover:text-amber-400 transition-colors"
          >
            View all work &rarr;
          </Link>
        </div>
      </section>

      {/* Services Preview */}
      <section className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">
              What I Offer
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Photography Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "👤",
                title: "Portraits",
                desc: "Individual and family portraits with natural light and authentic expression.",
              },
              {
                icon: "📸",
                title: "Editorial",
                desc: "Fashion, brand, and lifestyle editorial photography for publications and campaigns.",
              },
              {
                icon: "💍",
                title: "Weddings",
                desc: "Documentary-style wedding coverage capturing candid moments and genuine emotion.",
              },
            ].map((s) => (
              <div
                key={s.title}
                className="rounded-xl border border-gray-800 p-8 hover:border-gray-700 transition-colors"
              >
                <span className="text-3xl mb-4 block">{s.icon}</span>
                <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="text-sm text-gray-400 hover:text-amber-400 transition-colors"
            >
              View all services &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
