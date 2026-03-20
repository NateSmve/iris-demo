export interface GalleryItem {
  id: string;
  title: string;
  category: "portrait" | "editorial" | "wedding" | "landscape";
  aspect: "tall" | "wide" | "square";
  gradient: string;
  description: string;
}

export const categories = [
  { value: "all", label: "All Work" },
  { value: "portrait", label: "Portraits" },
  { value: "editorial", label: "Editorial" },
  { value: "wedding", label: "Weddings" },
  { value: "landscape", label: "Landscapes" },
] as const;

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Golden Hour Portrait",
    category: "portrait",
    aspect: "tall",
    gradient: "from-amber-800 via-orange-900 to-yellow-950",
    description: "Natural light portrait session at golden hour",
  },
  {
    id: "2",
    title: "Urban Editorial",
    category: "editorial",
    aspect: "wide",
    gradient: "from-slate-700 via-zinc-800 to-gray-900",
    description: "Downtown editorial shoot with modern styling",
  },
  {
    id: "3",
    title: "Garden Ceremony",
    category: "wedding",
    aspect: "tall",
    gradient: "from-emerald-900 via-green-950 to-teal-950",
    description: "Intimate garden wedding ceremony",
  },
  {
    id: "4",
    title: "Mountain Vista",
    category: "landscape",
    aspect: "wide",
    gradient: "from-blue-900 via-indigo-950 to-slate-900",
    description: "Panoramic mountain landscape at sunrise",
  },
  {
    id: "5",
    title: "Studio Portrait",
    category: "portrait",
    aspect: "square",
    gradient: "from-neutral-800 via-stone-900 to-neutral-950",
    description: "Controlled studio lighting portrait session",
  },
  {
    id: "6",
    title: "Fashion Editorial",
    category: "editorial",
    aspect: "tall",
    gradient: "from-rose-900 via-pink-950 to-fuchsia-950",
    description: "High-fashion editorial for print publication",
  },
  {
    id: "7",
    title: "Sunset Vows",
    category: "wedding",
    aspect: "wide",
    gradient: "from-orange-900 via-red-950 to-amber-950",
    description: "Beach wedding ceremony at sunset",
  },
  {
    id: "8",
    title: "Coastal Cliffs",
    category: "landscape",
    aspect: "tall",
    gradient: "from-cyan-900 via-sky-950 to-blue-950",
    description: "Dramatic coastal cliff photography",
  },
  {
    id: "9",
    title: "Environmental Portrait",
    category: "portrait",
    aspect: "wide",
    gradient: "from-amber-900 via-yellow-950 to-lime-950",
    description: "Environmental portrait in natural surroundings",
  },
  {
    id: "10",
    title: "Brand Campaign",
    category: "editorial",
    aspect: "square",
    gradient: "from-violet-900 via-purple-950 to-indigo-950",
    description: "Brand campaign shoot for lifestyle brand",
  },
  {
    id: "11",
    title: "First Dance",
    category: "wedding",
    aspect: "square",
    gradient: "from-amber-800 via-yellow-900 to-orange-950",
    description: "First dance moment at wedding reception",
  },
  {
    id: "12",
    title: "Autumn Forest",
    category: "landscape",
    aspect: "wide",
    gradient: "from-orange-800 via-amber-900 to-red-950",
    description: "Autumn foliage in a misty forest",
  },
];
