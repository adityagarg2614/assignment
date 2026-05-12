import connectDB from "./mongodb";
import Template from "../models/Template";

const DEFAULT_OVERLAY = {
  namePosition: { x: 120, y: 20 },
  avatarPosition: { x: 20, y: 20 },
  avatarSize: 120,
  fontFamily: "Inter, sans-serif",
  fontSize: 32,
  fontColor: "#FFFFFF",
};

const DUMMY_TEMPLATES = [
  // ─── SHAYARI ───────────────────────────────────────────────────
  {
    title: "Beautiful Sunset Shayari",
    category: "shayari",
    backgroundURL: "/templates/shayari.png",
    isPremium: false,
    isTrending: true,
    overlayConfig: DEFAULT_OVERLAY,
  },
  {
    title: "Golden Rose Love",
    category: "shayari",
    backgroundURL: "/templates/shayari.png",
    isPremium: true,
    isTrending: true,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFD700" },
  },

  // ─── BIRTHDAY ──────────────────────────────────────────────────
  {
    title: "Birthday Celebration",
    category: "birthday",
    backgroundURL: "/templates/birthday.png",
    isPremium: false,
    isTrending: false,
    overlayConfig: DEFAULT_OVERLAY,
  },
  {
    title: "Birthday Surprise Party",
    category: "birthday",
    backgroundURL: "/templates/birthday.png",
    isPremium: true,
    isTrending: true,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFD700" },
  },

  // ─── JOKE ──────────────────────────────────────────────────────
  {
    title: "Funny Office Joke",
    category: "joke",
    backgroundURL: "/templates/joke.png",
    isPremium: false,
    isTrending: false,
    overlayConfig: DEFAULT_OVERLAY,
  },

  // ─── FESTIVAL ──────────────────────────────────────────────────
  {
    title: "Diwali Celebration",
    category: "festival",
    backgroundURL: "/templates/festival.png",
    isPremium: false,
    isTrending: true,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFD700" },
  },
  {
    title: "Happy Holi",
    category: "festival",
    backgroundURL: "/templates/festival-holi.png",
    isPremium: false,
    isTrending: true,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFFFFF" },
  },
  {
    title: "Eid Mubarak",
    category: "festival",
    backgroundURL: "/templates/festival-eid.png",
    isPremium: false,
    isTrending: false,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFD700" },
  },
  {
    title: "Christmas Wishes",
    category: "festival",
    backgroundURL: "https://images.pexels.com/photos/1229860/pexels-photo-1229860.jpeg?auto=compress&cs=tinysrgb&w=1080",
    isPremium: true,
    isTrending: false,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFFFFF" },
  },
  {
    title: "New Year Special",
    category: "festival",
    backgroundURL: "https://images.pexels.com/photos/285173/pexels-photo-285173.jpeg?auto=compress&cs=tinysrgb&w=1080",
    isPremium: false,
    isTrending: true,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFD700" },
  },

  // ─── UPDESH ────────────────────────────────────────────────────
  {
    title: "Inner Peace",
    category: "updesh",
    backgroundURL: "https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=1080",
    isPremium: false,
    isTrending: true,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFFFFF" },
  },
  {
    title: "Motivational Sunrise",
    category: "updesh",
    backgroundURL: "https://images.pexels.com/photos/1574836/pexels-photo-1574836.jpeg?auto=compress&cs=tinysrgb&w=1080",
    isPremium: false,
    isTrending: false,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFFFFF" },
  },
  {
    title: "Path of Wisdom",
    category: "updesh",
    backgroundURL: "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=1080",
    isPremium: false,
    isTrending: false,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFFFFF" },
  },
  {
    title: "Spiritual Guidance",
    category: "updesh",
    backgroundURL: "https://images.pexels.com/photos/847483/pexels-photo-847483.jpeg?auto=compress&cs=tinysrgb&w=1080",
    isPremium: true,
    isTrending: true,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFD700" },
  },

  // ─── ANNIVERSARY ───────────────────────────────────────────────
  {
    title: "Romantic Anniversary",
    category: "anniversary",
    backgroundURL: "https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=1080",
    isPremium: false,
    isTrending: true,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFD700" },
  },
  {
    title: "Forever Together",
    category: "anniversary",
    backgroundURL: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1080",
    isPremium: false,
    isTrending: false,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFFFFF" },
  },
  {
    title: "Golden Jubilee",
    category: "anniversary",
    backgroundURL: "https://images.pexels.com/photos/236171/pexels-photo-236171.jpeg?auto=compress&cs=tinysrgb&w=1080",
    isPremium: true,
    isTrending: true,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFD700" },
  },
  {
    title: "Love in Bloom",
    category: "anniversary",
    backgroundURL: "https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=1080",
    isPremium: true,
    isTrending: false,
    overlayConfig: { ...DEFAULT_OVERLAY, fontColor: "#FFB6C1" },
  },
];

export async function seed() {
  await connectDB();
  await Template.deleteMany({});
  await Template.insertMany(DUMMY_TEMPLATES);
  console.log(`Database seeded with ${DUMMY_TEMPLATES.length} templates!`);
}
