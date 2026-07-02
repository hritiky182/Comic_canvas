import type { Comic, Chapter, Plan, Notification, Comment } from "@/types";

const PIC = (seed: number, w = 600, h = 800) =>
  `https://picsum.photos/seed/panelverse-${seed}/${w}/${h}`;

const titles = [
  "Solo Ascension", "Crimson Tide", "Midnight Bakery", "Neon Samurai",
  "Garden of Echoes", "The Last Cartographer", "Voltage", "Whisperwood",
  "Ironheart Reign", "Sugar & Spice", "Hollow Kings", "Quiet Tides",
  "Starbound Diner", "After Hours", "Velvet Engine", "Paper Dragons",
  "Soft Apocalypse", "Bitter Honey", "Cobalt Vow", "Mooncake Society",
];

const authors = [
  "Mira Yun", "Kenji Arata", "Lia Okafor", "Sora Park",
  "Dani Ruiz", "Hana Im", "Theo Vance", "Nia Brooks",
];

const genresPool = [
  ["Action", "Fantasy"], ["Romance", "Drama"], ["Slice of Life", "Comedy"],
  ["Sci-Fi", "Thriller"], ["Horror", "Mystery"], ["Fantasy", "Romance"],
];

export const MOCK_COMICS: Comic[] = titles.map((title, i) => ({
  id: `c${i + 1}`,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  title,
  author: authors[i % authors.length],
  authorId: `a${(i % authors.length) + 1}`,
  description:
    "An ongoing vertical comic about ambition, friendship, and the small disasters that shape a life. New chapters drop weekly.",
  coverUrl: PIC(i + 1, 600, 800),
  bannerUrl: PIC(i + 100, 1600, 600),
  genres: genresPool[i % genresPool.length],
  tags: ["weekly", "trending"],
  status: (["ongoing", "completed", "hiatus"] as const)[i % 3],
  totalChapters: 10 + (i * 3) % 80,
  views: 12_000 + i * 8421,
  likes: 800 + i * 234,
  rating: 4 + ((i % 10) / 10),
  isPremium: i % 5 === 0,
  updatedAt: new Date(Date.now() - i * 3600_000 * 8).toISOString(),
  createdAt: new Date(Date.now() - i * 86_400_000 * 30).toISOString(),
}));

export const MOCK_CHAPTERS: Chapter[] = Array.from({ length: 24 }).map((_, i) => ({
  id: `ch${i + 1}`,
  comicId: "c1",
  number: i + 1,
  title: `Chapter ${i + 1}: ${["First Light", "The Long Way Down", "Quiet Letters", "Whatever's Left"][i % 4]}`,
  thumbnailUrl: PIC(i + 200, 200, 280),
  pages: Array.from({ length: 8 }).map((_, p) => PIC(i * 10 + p + 300, 800, 1200)),
  isPremium: i > 18,
  isDraft: false,
  views: 5000 + i * 312,
  likes: 400 + i * 19,
  publishedAt: new Date(Date.now() - (24 - i) * 86_400_000 * 4).toISOString(),
}));

export const MOCK_PLANS: Plan[] = [
  {
    id: "free", name: "Free", price: 0, period: "forever",
    description: "Read public chapters with ads.",
    features: [
      { label: "Access to free chapters", included: true },
      { label: "Save up to 20 comics", included: true },
      { label: "Premium chapters", included: false },
      { label: "Early access drops", included: false },
      { label: "Ad-free reading", included: false },
    ],
  },
  {
    id: "premium_monthly", name: "Premium Monthly", price: 7.99, period: "month",
    highlighted: true,
    description: "Everything in Free, plus the premium catalog.",
    features: [
      { label: "All free features", included: true },
      { label: "Unlimited library", included: true },
      { label: "Premium chapters", included: true },
      { label: "Early access drops", included: true },
      { label: "Ad-free reading", included: true },
    ],
  },
  {
    id: "premium_annual", name: "Premium Annual", price: 69.99, period: "year",
    description: "Two months free vs. monthly.",
    features: [
      { label: "Everything in Premium", included: true },
      { label: "2 months free", included: true },
      { label: "Exclusive seasonal drops", included: true },
      { label: "Creator support badge", included: true },
      { label: "Priority support", included: true },
    ],
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "new_chapter", title: "New chapter from Solo Ascension", body: "Chapter 24 is live.", read: false, createdAt: new Date(Date.now() - 1200_000).toISOString(), href: "/comic/c1" },
  { id: "n2", type: "comment_reply", title: "Mira replied to your comment", body: "“Couldn't agree more — that panel hit hard.”", read: false, createdAt: new Date(Date.now() - 7200_000).toISOString() },
  { id: "n3", type: "subscription_expiry", title: "Premium renews in 3 days", body: "Your Premium Annual plan will renew automatically.", read: true, createdAt: new Date(Date.now() - 86_400_000).toISOString() },
  { id: "n4", type: "comic_update", title: "Whisperwood is back from hiatus", body: "First new chapter in 4 months drops Friday.", read: true, createdAt: new Date(Date.now() - 86_400_000 * 3).toISOString() },
];

export const MOCK_COMMENTS: Comment[] = [
  {
    id: "cm1", authorId: "u2", authorName: "rin_reads",
    content: "The pacing of this chapter was unreal. That last panel… I sat with it.",
    likes: 142, createdAt: new Date(Date.now() - 1200_000).toISOString(),
    replies: [
      { id: "cm1-r1", authorId: "u3", authorName: "kenji.draws",
        content: "Right? The colorist deserves a raise.", likes: 22,
        createdAt: new Date(Date.now() - 800_000).toISOString(), parentId: "cm1" },
    ],
  },
  { id: "cm2", authorId: "u4", authorName: "panel_addict",
    content: "Calling it now: she's the villain.",
    likes: 87, createdAt: new Date(Date.now() - 4200_000).toISOString() },
];