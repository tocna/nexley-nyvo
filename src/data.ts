import type { Meal, PantryItem, Store, ChatMessage, ScreenId } from "./types";

export const NAV: { id: ScreenId; label: string; icon: string }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "chat", label: "Ask NYVO", icon: "chat" },
  { id: "meals", label: "Meal Plan", icon: "calendar" },
  { id: "recipes", label: "Recipe Generator", icon: "recipe" },
  { id: "pantry", label: "Pantry & Ingredients", icon: "pantry" },
  { id: "recommendations", label: "Food Recommendations", icon: "pin" },
  { id: "nutrition", label: "Health and Nutrition", icon: "activity" },
  { id: "grocery", label: "Grocery List", icon: "cart" },
  { id: "history", label: "History", icon: "history" },
  { id: "progress", label: "Progress", icon: "trend" },
  { id: "settings", label: "Settings", icon: "settings" },
];

export const MEALS: Meal[] = [
  {
    id: 1,
    title: "Chicken & Veggie Fried Rice",
    time: "28 min",
    diff: "Easy",
    cost: "$4.10",
    cal: 520,
    protein: 36,
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600&auto=format&fit=crop",
    have: ["Chicken", "Rice", "Peas"],
    missing: ["Soy sauce"],
    reasons: [
      "Uses chicken expiring tomorrow",
      "Kid approved · 5 & 7 yo",
      "Fits tonight's $25 budget",
    ],
  },
  {
    id: 2,
    title: "Creamy Garlic Salmon",
    time: "22 min",
    diff: "Medium",
    cost: "$6.40",
    cal: 610,
    protein: 42,
    img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=600&auto=format&fit=crop",
    have: ["Salmon", "Garlic", "Cream"],
    missing: ["Parmesan"],
    reasons: [
      "Matches today's protein goal",
      "Reduced carbs for Sarah's diabetes plan",
      "Reduces food waste — 3 items expiring",
    ],
  },
  {
    id: 3,
    title: "Overnight Oats & Berries",
    time: "5 min prep",
    diff: "Easy",
    cost: "$1.80",
    cal: 420,
    protein: 18,
    img: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=600&auto=format&fit=crop",
    have: ["Oats", "Milk", "Berries"],
    missing: [],
    reasons: [
      "Zero missing ingredients",
      "Under your 450 kcal breakfast target",
      "Prepped for tomorrow's rush morning",
    ],
  },
  {
    id: 4,
    title: "Spiced Chickpea Bowl",
    time: "18 min",
    diff: "Easy",
    cost: "$3.20",
    cal: 480,
    protein: 22,
    img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=600&auto=format&fit=crop",
    have: ["Chickpeas", "Rice", "Spinach"],
    missing: ["Tahini"],
    reasons: [
      "Avoided peanuts — Daniel's allergy",
      "Plant-forward, meets weekly veg goal",
      "Uses pantry spinach before it wilts",
    ],
  },
];

export const PANTRY_ITEMS: PantryItem[] = [
  // Proteins
  { name: "Chicken breast", qty: "1.5 lb", exp: "Tomorrow", status: "urgent", icon: "🍗", img: "/pantry/chicken.png" },
  { name: "Eggs", qty: "8 left", exp: "9 days", status: "ok", icon: "🥚", img: "/pantry/eggs.png" },
  { name: "Salmon fillet", qty: "1 lb", exp: "2 days", status: "soon", icon: "🐟", img: "/pantry/salmon.png" },
  { name: "Ground beef", qty: "1 lb", exp: "Today", status: "urgent", icon: "🥩", img: "/pantry/ground-beef.png" },
  { name: "Tofu", qty: "14 oz", exp: "6 days", status: "ok", icon: "🧈" },
  { name: "Bacon", qty: "6 strips", exp: "4 days", status: "soon", icon: "🥓", img: "/pantry/bacon.jpg" },

  // Fruits & Vegetables
  { name: "Spinach", qty: "1 bunch", exp: "2 days", status: "soon", icon: "🥬", img: "/pantry/spinach.jpg" },
  { name: "Avocado", qty: "3", exp: "3 days", status: "soon", icon: "🥑", img: "/pantry/avocado.jpg" },
  { name: "Bananas", qty: "5", exp: "4 days", status: "ok", icon: "🍌" },
  { name: "Tomatoes", qty: "6", exp: "5 days", status: "ok", icon: "🍅" },
  { name: "Broccoli", qty: "1 head", exp: "3 days", status: "soon", icon: "🥦", img: "/pantry/broccoli.jpg" },
  { name: "Carrots", qty: "1 lb", exp: "12 days", status: "ok", icon: "🥕" },
  { name: "Bell peppers", qty: "4", exp: "6 days", status: "ok", icon: "🫑" },
  { name: "Onions", qty: "3", exp: "20 days", status: "ok", icon: "🧅" },
  { name: "Garlic", qty: "1 bulb", exp: "30 days", status: "ok", icon: "🧄", img: "/pantry/garlic.jpg" },
  { name: "Strawberries", qty: "1 pint", exp: "Tomorrow", status: "urgent", icon: "🍓", img: "/pantry/strawberries.png" },

  // Dairy
  { name: "Greek yogurt", qty: "32 oz", exp: "5 days", status: "ok", icon: "🥛" },
  { name: "Whole milk", qty: "1 gal", exp: "6 days", status: "ok", icon: "🥛" },
  { name: "Cheddar cheese", qty: "8 oz", exp: "2 days", status: "soon", icon: "🧀" },
  { name: "Butter", qty: "1 stick", exp: "18 days", status: "ok", icon: "🧈", img: "/pantry/butter.jpg" },
  { name: "Cream cheese", qty: "8 oz", exp: "Today", status: "urgent", icon: "🧈" },

  // Staples
  { name: "Rice", qty: "2 kg", exp: "90 days", status: "ok", icon: "🍚" },
  { name: "Pasta", qty: "1 lb", exp: "120 days", status: "ok", icon: "🍝" },
  { name: "Olive oil", qty: "500 ml", exp: "180 days", status: "ok", icon: "🫒" },
  { name: "Flour", qty: "2 lb", exp: "60 days", status: "ok", icon: "🌾" },
  { name: "Sugar", qty: "1 lb", exp: "1 day", status: "urgent", icon: "🧂" },
  { name: "Salt", qty: "500 g", exp: "365 days", status: "ok", icon: "🧂", img: "/pantry/salt.jpg" },
  { name: "Canned beans", qty: "3 cans", exp: "200 days", status: "ok", icon: "🥫" },

  // Snacks
  { name: "Mixed nuts", qty: "12 oz", exp: "40 days", status: "ok", icon: "🥜" },
  { name: "Granola bars", qty: "6 bars", exp: "3 days", status: "soon", icon: "🍫" },
  { name: "Tortilla chips", qty: "1 bag", exp: "10 days", status: "ok", icon: "🌽" },
  { name: "Popcorn", qty: "3 bags", exp: "50 days", status: "ok", icon: "🍿" },
];

export const STORES: Store[] = [
  { name: "Costco", total: 17.98, badge: "Cheapest", eta: "45 min", color: "green" },
  { name: "Walmart", total: 18.42, badge: null, eta: "35 min", color: "gray" },
  { name: "Kroger", total: 21.31, badge: null, eta: "30 min", color: "gray" },
  { name: "Amazon Fresh", total: 19.6, badge: "Fastest delivery", eta: "22 min", color: "blue" },
];

export const CHAT_SEED: ChatMessage[] = [
  {
    role: "user",
    text: "My wife is diabetic and my son's allergic to peanuts. We only have chicken tonight, feed 5 of us, I get paid tomorrow.",
  },
  {
    role: "nyvo",
    text: "Got it — here's tonight's plan for 5, built around what's on hand.",
    card: {
      title: "Herb-Roasted Chicken & Veg Traybake",
      why: [
        "Avoided peanuts — Daniel's allergy",
        "Reduced carbs — Sarah's diabetes plan",
        "Used your chicken — expires tomorrow",
        "Kept dinner under $25 until payday",
      ],
      cost: "$14.20",
      time: "35 min",
      img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=600&auto=format&fit=crop",
    },
  },
];