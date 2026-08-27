// src/screens/Recommendations.tsx
import { useMemo, useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Star,
  Users,
  History,
  Layers,
  Crown,
  ArrowRight,
  Sparkles,
  Clock,
  Flame,
  Mic,
  Camera,
  Share2,
  ChefHat,
  Heart,
  CheckCircle2,
  X,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Design tokens — matches the rest of the app (Meals/Nutrition/etc.)  */
/* ------------------------------------------------------------------ */
const C = {
  primary: "#1F5D37",
  primarySoft: "#EAF3EC",
  bg: "#FAFAF8",
  card: "#FFFFFF",
  border: "#ECECEC",
  text: "#111827",
  textSoft: "#6B7280",
};

/* ------------------------------------------------------------------ */
/* Presentation-only content for this screen. This is purely a UI      */
/* redesign — none of this replaces or touches real recommendation,    */
/* search, filtering, or personalization logic; wire these arrays up   */
/* to the existing data/backend calls in place of the static seed data */
/* below when integrating.                                             */
/* ------------------------------------------------------------------ */

const FILTERS = [
  { id: "for-you", label: "For You" },
  { id: "trending", label: "Trending" },
  { id: "new", label: "New" },
  { id: "top-rated", label: "Top Rated" },
  { id: "quick", label: "Quick & Easy" },
  { id: "healthy", label: "Healthy" },
  { id: "budget", label: "Budget Friendly" },
];

const HERO_SLIDES = [
  {
    eyebrow: "Today's Inspiration",
    title: "Flavors of West Africa 🇳🇬",
    sub: "Bold spices, rich culture and unforgettable taste.",
    img: "/recommendations/hero-west-africa.jpg",
    mealTitle: "Jollof Rice with Suya Chicken",
    rating: 4.9,
    reviews: "1.6k",
  },
  {
    eyebrow: "Weekend Pick",
    title: "Comfort Food, Italian Style 🇮🇹",
    sub: "Slow sauces, fresh pasta, and Sunday-dinner energy.",
    img: "/recommendations/hero-italian.jpg",
    mealTitle: "Creamy Garlic Chicken Pasta",
    rating: 4.8,
    reviews: "980",
  },
  {
    eyebrow: "Trending Now",
    title: "Korean Street Food Night 🇰🇷",
    sub: "Spicy, sticky, and endlessly shareable.",
    img: "/recommendations/hero-korean.jpg",
    mealTitle: "Spicy Korean Ramen",
    rating: 4.8,
    reviews: "3.2k",
  },
];

/* Creator avatars use real stock headshots (Unsplash) — swap the `previews`
   paths below with your own dish photography at the exact filenames shown. */
const CREATORS = [
  {
    name: "Chef Tolu",
    cuisine: "Nigerian Home Kitchen",
    followers: "2.4M followers",
    flag: "🇳🇬",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    previews: [
      "/recommendations/creators/fwef.jpg",
      "/recommendations/creators/vewjhv.jpg",
      "/recommendations/creators/fwew.jpg",
    ],
  },
  {
    name: "Healthy Mom",
    cuisine: "Healthy & Balanced",
    followers: "812K followers",
    flag: "🇺🇸",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    previews: [
      "/recommendations/creators/kjnb.jpg",
      "/recommendations/creators/jjtnbk.jpg",
      "/recommendations/creators/xASx.jpg",
    ],
  },
  {
    name: "Protein Kitchen",
    cuisine: "High Protein Meals",
    followers: "1.1M followers",
    flag: "🇺🇸",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    previews: [
      "/recommendations/creators/oinj.jpg",
      "/recommendations/creators/jhbj.jpg",
      "/recommendations/creators/kjhn.jpg",
    ],
  },
  {
    name: "Italian Grandma",
    cuisine: "Italian Classics",
    followers: "1.6M followers",
    flag: "🇮🇹",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    previews: [
      "/recommendations/creators/asd.jpg",
      "/recommendations/creators/klmbl.jpg",
      "/recommendations/creators/vdf.jpg",
    ],
  },
  {
    name: "Spice Route",
    cuisine: "Indian Flavors",
    followers: "1.3M followers",
    flag: "🇮🇳",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    previews: [
      "/recommendations/creators/vdfv.jpg",
      "/recommendations/creators/xaSxw.jpg",
      "/recommendations/creators/xASxx.jpg",
    ],
  },
];

const CUISINES = [
  { label: "African", icon: "🍲", img: "/recommendations/cuisines/Afri.jpg" },
  { label: "Asian", icon: "🍜", img: "/recommendations/cuisines/asia.jpg" },
  { label: "European", icon: "🥐", img: "/recommendations/cuisines/Euro.jpg" },
  { label: "Middle Eastern", icon: "🫓", img: "/recommendations/cuisines/middl.jpg" },
  { label: "North American", icon: "🍔", img: "/recommendations/cuisines/north.jpg" },
  { label: "South American", icon: "🌮", img: "/recommendations/cuisines/south.jpg" },
];

const POPULAR = [
  { title: "Creamy Tuscan Chicken Pasta", rating: 4.7, reviews: "1.9k", img: "/recommendations/popular/tursan.jpg" },
  { title: "Spicy Korean Ramen", rating: 4.8, reviews: "3.2k", img: "/recommendations/popular/korean_spicy_ramen.jpg" },
  { title: "Moroccan Chicken Tagine", rating: 4.9, reviews: "2.1k", img: "/recommendations/popular/moro.jpg" },
  { title: "Thai Green Curry", rating: 4.7, reviews: "1.6k", img: "/recommendations/popular/thai.jpg" },
  { title: "Mexican Street Tacos", rating: 4.8, reviews: "2.7k", img: "/recommendations/popular/mexican.jpg" },
  { title: "Teriyaki Salmon Bowl", rating: 4.7, reviews: "1.3k", img: "/recommendations/popular/salmon.jpg" },
];

const ACTIVITY = [
  { icon: Users, label: "Following", value: "12 Kitchens" },
  { icon: Bookmark, label: "Saved Recipes", value: "36 Recipes" },
  { icon: History, label: "Recently Viewed", value: "12 Recipes" },
  { icon: Layers, label: "Collections", value: "8 Collections" },
];

const TRENDING_KITCHENS = CREATORS.map((c) => ({ name: c.name, followers: c.followers, avatar: c.avatar }));

const ORIGINALS = [
  { title: "30 Meals Under $50", icon: "💰", bg: "#EAF3EC", fg: "#1F5D37" },
  { title: "7-Day High Protein", icon: "💪", bg: "#FDF0E0", fg: "#C98A2C" },
  { title: "Family Dinner Ideas", icon: "👨‍👩‍👧", bg: "#E9F1FB", fg: "#3D6FB4" },
  { title: "Meals in 20 Minutes", icon: "⏱️", bg: "#FBEAE6", fg: "#C2503B" },
];

/* ------------------------------------------------------------------ */
/* MOBILE-ONLY seed content                                           */
/* Nothing here changes desktop data above — these are separate arrays */
/* scoped to the new mobile discovery experience.                     */
/* ------------------------------------------------------------------ */

// Mobile hero slides - using the same images but with mobile-optimized content
const MOBILE_HERO_SLIDES = [
  {
    img: "/recommendations/hero-west-africa.jpg",
    title: "Jollof Rice with Suya Chicken",
    desc: "Bold spices, rich culture, and unforgettable taste.",
    time: "35 mins",
    cal: 520,
    match: 98,
    rating: 4.9,
    reviews: "1.6k",
    cuisine: "West African",
  },
  {
    img: "/recommendations/hero-italian.jpg",
    title: "Creamy Garlic Chicken Pasta",
    desc: "Slow sauces, fresh pasta, and Sunday-dinner energy.",
    time: "25 mins",
    cal: 610,
    match: 95,
    rating: 4.8,
    reviews: "980",
    cuisine: "Italian",
  },
  {
    img: "/recommendations/hero-korean.jpg",
    title: "Spicy Korean Ramen",
    desc: "Spicy, sticky, and endlessly shareable.",
    time: "22 mins",
    cal: 480,
    match: 92,
    rating: 4.8,
    reviews: "3.2k",
    cuisine: "Korean",
  },
];

interface MRecipe {
  id: string;
  title: string;
  emoji: string;
  img: string;
  time: string;
  match: number;
  cuisine: string;
  cal?: number;
  reason?: string;
}

const M_FOR_YOU: MRecipe[] = [
  { id: "fy1", title: "Garlic Alfredo", emoji: "🍝", img: "/recommendations/popular/tursan.jpg", time: "20 mins", match: 95, cuisine: "Italian", cal: 610, reason: "Similar to meals you've liked" },
  { id: "fy2", title: "Moroccan Tagine", emoji: "🍲", img: "/recommendations/popular/moro.jpg", time: "35 mins", match: 92, cuisine: "African", cal: 480, reason: "Fits your calorie goal" },
  { id: "fy3", title: "Teriyaki Salmon Bowl", emoji: "🐟", img: "/recommendations/popular/salmon.jpg", time: "18 mins", match: 97, cuisine: "Asian", cal: 540, reason: "High protein" },
  { id: "fy4", title: "Thai Green Curry", emoji: "🌶️", img: "/recommendations/popular/thai.jpg", time: "25 mins", match: 90, cuisine: "Thai", cal: 460, reason: "Ready in under 20 minutes" },
];

const M_TRENDING: MRecipe[] = [
  { id: "tr1", title: "Chicken Teriyaki", emoji: "🔥", img: "/recommendations/popular/tursan.jpg", time: "30 mins", match: 94, cuisine: "Asian" },
  { id: "tr2", title: "Spicy Korean Ramen", emoji: "🍜", img: "/recommendations/popular/korean_spicy_ramen.jpg", time: "22 mins", match: 91, cuisine: "Korean" },
  { id: "tr3", title: "Street Tacos", emoji: "🌮", img: "/recommendations/popular/mexican.jpg", time: "20 mins", match: 89, cuisine: "Mexican" },
];

const M_TRENDING_SAVES = ["14k", "9.2k", "11k"];

const M_CUISINE_CHIPS = [
  "Italian",
  "Nigerian",
  "Chinese",
  "Indian",
  "Mediterranean",
  "Mexican",
  "American",
  "Healthy",
  "Quick Meals",
];

interface PantryMeal {
  id: string;
  title: string;
  img: string;
  matchPct: number;
  missing: string[];
  time: string;
}

const M_PANTRY_MEALS: PantryMeal[] = [
  { id: "pm1", title: "Chicken Fried Rice", img: "/mealplan/fried-rice-pan.jpg", matchPct: 92, missing: ["Soy sauce"], time: "22 mins" },
  { id: "pm2", title: "Garlic Salmon & Greens", img: "/mealplan/blackened-salmon-greens.jpg", matchPct: 88, missing: ["Parmesan"], time: "20 mins" },
  { id: "pm3", title: "Spiced Chickpea Bowl", img: "/mealplan/chickpea-rice-peach-bowl.jpg", matchPct: 100, missing: [], time: "18 mins" },
];

const M_COLLECTIONS = [
  { title: "High Protein", emoji: "💪", bg: "#EAF3EC", fg: "#1F5D37", img: "/recommendations/popular/salmon.jpg" },
  { title: "Under 20 Minutes", emoji: "⏱️", bg: "#FDF0E0", fg: "#C98A2C", img: "/recommendations/popular/mexican.jpg" },
  { title: "Budget Meals", emoji: "💰", bg: "#E9F1FB", fg: "#3D6FB4", img: "/mealplan/fried-rice-pan.jpg" },
  { title: "Family Favorites", emoji: "👨‍👩‍👧", bg: "#FBEAE6", fg: "#C2503B", img: "/mealplan/roast-chicken-whole-tray.jpg" },
  { title: "Weight Loss", emoji: "🌿", bg: "#EAF3EC", fg: "#1F5D37", img: "/mealplan/greek-yogurt-berries-granola.jpg" },
  { title: "Kid Friendly", emoji: "🧒", bg: "#FDF0E0", fg: "#C98A2C", img: "/mealplan/pancakes-stack-syrup.jpg" },
  { title: "Meal Prep", emoji: "📦", bg: "#E9F1FB", fg: "#3D6FB4", img: "/mealplan/chickpea-rice-peach-bowl.jpg" },
  { title: "Summer Recipes", emoji: "☀️", bg: "#FBEAE6", fg: "#C2503B", img: "/recommendations/popular/thai.jpg" },
];

const M_SEASONAL = [
  { title: "Summer BBQ", sub: "Smoky, charred, made for the backyard.", img: "/mealplan/grilled-chicken-veg-cookout.jpg" },
  { title: "Back to School", sub: "Fast mornings, happy lunchboxes.", img: "/mealplan/egg-heart-toast.jpg" },
  { title: "Christmas Dinner", sub: "A table worth gathering around.", img: "/mealplan/roast-chicken-whole-tray.jpg" },
  { title: "Ramadan Meals", sub: "Nourishing plates for iftar and suhoor.", img: "/mealplan/soup-cheese-toast.jpg" },
];

/* ------------------------------------------------------------------ */
/* Small shared building blocks                                       */
/* ------------------------------------------------------------------ */

function Img({
  src,
  alt,
  className,
  style,
}: {
  src?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  if (!src) {
    return <div className={className} style={{ background: "#EAF3EC", ...style }} aria-label={alt} />;
  }
  return <img src={src} alt={alt} className={className} style={style} loading="lazy" />;
}

function SidebarCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="p-5"
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 20,
        boxShadow: "0 1px 2px rgba(16,24,40,0.04), 0 10px 28px -20px rgba(16,24,40,0.12)",
      }}
    >
      {children}
    </div>
  );
}

function SectionHeader({ title, action }: { title: string; action?: string }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <span className="w-1 h-4 rounded-full" style={{ background: C.primary }} />
        <span className="font-display" style={{ fontSize: 19, fontWeight: 800, color: C.text }}>
          {title}
        </span>
      </div>
      {action && (
        <button
          className="flex-shrink-0 transition-colors duration-150"
          style={{ fontSize: 13, fontWeight: 700, color: C.primary }}
        >
          {action}
        </button>
      )}
    </div>
  );
}

/* ==================================================================== */
/* ============================ MOBILE ONLY ============================ */
/* ==================================================================== */

function MatchBadge({ pct, size = "md" }: { pct: number; size?: "sm" | "md" }) {
  const small = size === "sm";
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full font-bold"
      style={{
        background: "rgba(31,93,55,0.94)",
        color: "#fff",
        fontSize: small ? 10 : 11.5,
        padding: small ? "3px 8px" : "4px 10px",
        backdropFilter: "blur(4px)",
      }}
    >
      <Sparkles size={small ? 9 : 11} />
      {pct}% Match
    </span>
  );
}

function MobileSkeletonImg({
  src,
  alt,
  className,
  style,
}: {
  src?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      {!loaded && (
        <div
          className="skeleton absolute inset-0"
          style={{ borderRadius: (style as any)?.borderRadius ?? 0 }}
        />
      )}
      {src && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="w-full h-full object-cover"
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 300ms ease" }}
        />
      )}
    </div>
  );
}

/* ---------------- Mobile Hero Carousel (peeks / guarded transitions) --- */

/* ---------------- Mobile Hero Carousel (peeks / guarded transitions) --- */

function MobileHero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState(false);
  const slide = MOBILE_HERO_SLIDES[currentIndex];

  const go = (dir: 1 | -1) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((i) => (i + dir + MOBILE_HERO_SLIDES.length) % MOBILE_HERO_SLIDES.length);
    setSaved(false);
    window.setTimeout(() => setIsTransitioning(false), 450);
  };

  const arrowBtnStyle: React.CSSProperties = {
    top: "50%",
    transform: "translateY(-50%)",
    width: 30,
    height: 30,
    borderRadius: "50%",
    background: "rgba(10,18,13,0.4)",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    padding: 0,
    margin: 0,
    border: "none",
    lineHeight: 1,
    flexShrink: 0,
  };

  return (
    <div className="px-4">
      <div
        className="relative overflow-hidden"
        style={{
          borderRadius: 26,
          boxShadow: "0 1px 2px rgba(16,24,40,0.03), 0 20px 40px -18px rgba(16,24,40,0.28)",
          height: 300,
          background: C.primarySoft,
        }}
      >
        {/* ---- Image layer ---- */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {!loaded[currentIndex] && !failed[currentIndex] && (
            <div className="skeleton absolute inset-0" />
          )}
          {failed[currentIndex] ? (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: C.primarySoft, color: C.primary }}
            >
              <ChefHat size={40} />
            </div>
          ) : (
            <img
              src={slide.img}
              alt={slide.title}
              className="w-full h-full object-cover"
              style={{
                objectPosition: "center 65%",
                opacity: loaded[currentIndex] ? 1 : 0,
                transition: "opacity 300ms ease",
              }}
              onLoad={() => setLoaded((l) => ({ ...l, [currentIndex]: true }))}
              onError={() => setFailed((f) => ({ ...f, [currentIndex]: true }))}
            />
          )}
        </motion.div>

        {/* ---- Bottom gradient — taller ramp so text always sits on a dark base ---- */}
        <div
          className="absolute inset-x-0 bottom-0 pointer-events-none"
          style={{
            height: "68%",
            background:
              "linear-gradient(180deg, rgba(8,16,11,0) 0%, rgba(8,16,11,0.22) 30%, rgba(8,16,11,0.62) 60%, rgba(8,16,11,0.9) 100%)",
          }}
        />

        {/* ---- Top-left: match badge (small, non-dominant) ---- */}
        <div className="absolute top-3.5 left-3.5 z-10">
          <span
            className="inline-flex items-center gap-1 rounded-full font-semibold"
            style={{
              background: "rgba(10,18,13,0.55)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              color: "#fff",
              fontSize: 11,
              padding: "5px 10px",
              border: "1px solid rgba(255,255,255,0.14)",
            }}
          >
            <Sparkles size={10} style={{ color: "#8FE3A6" }} />
            {slide.match}% Match
          </span>
        </div>

        {/* ---- Top-right: floating action button ---- */}
        <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
          <button
            onClick={() => setSaved((v) => !v)}
            className="flex items-center justify-center transition-transform duration-150 active:scale-90"
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "rgba(10,18,13,0.4)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.14)",
              padding: 0,
              lineHeight: 1,
              flexShrink: 0,
            }}
          >
            <Bookmark
              size={14}
              style={{ color: saved ? "#8FE3A6" : "#fff" }}
              className={saved ? "fill-current" : ""}
            />
          </button>
        </div>

        {/* ---- Subtle nav arrows, close to edges, true circles ---- */}
        <button
          onClick={() => go(-1)}
          aria-label="Previous"
          className="absolute z-10 flex items-center justify-center transition-opacity duration-150 active:scale-90"
          style={{ ...arrowBtnStyle, left: 10 }}
        >
          <ChevronLeft size={14} style={{ color: "rgba(255,255,255,0.85)" }} />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Next"
          className="absolute z-10 flex items-center justify-center transition-opacity duration-150 active:scale-90"
          style={{ ...arrowBtnStyle, right: 10 }}
        >
          <ChevronRight size={14} style={{ color: "rgba(255,255,255,0.85)" }} />
        </button>

        {/* ---- Bottom content stack ---- */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4"
          style={{ paddingBottom: "max(14px, env(safe-area-inset-bottom))" }}
        >
          {/* Title — single line, ellipsis instead of wrapping to 2 lines */}
          <h3
            className="font-display text-white truncate"
            style={{
              fontSize: 17,
              fontWeight: 800,
              lineHeight: 1.25,
              marginTop: 0,
            }}
          >
            {slide.title}
          </h3>

          {/* Description */}
          <p
            className="truncate"
            style={{
              fontSize: 11.5,
              fontWeight: 500,
              color: "#F3F3F3",
              marginTop: 4,
              lineHeight: 1.4,
            }}
          >
            {slide.desc}
          </p>

          {/* Metadata pills */}
          <div className="flex items-center gap-1.5" style={{ marginTop: 9 }}>
            <span
              className="inline-flex items-center gap-1 rounded-full flex-shrink-0"
              style={{
                background: "rgba(255,255,255,0.16)",
                backdropFilter: "blur(6px)",
                color: "#fff",
                fontSize: 10,
                fontWeight: 600,
                padding: "4px 9px",
              }}
            >
              <Clock size={9} />
              {slide.time}
            </span>
            <span
              className="inline-flex items-center gap-1 rounded-full flex-shrink-0"
              style={{
                background: "rgba(255,255,255,0.16)",
                backdropFilter: "blur(6px)",
                color: "#fff",
                fontSize: 10,
                fontWeight: 600,
                padding: "4px 9px",
              }}
            >
              <Flame size={9} />
              {slide.cal} kcal
            </span>
            <span
              className="inline-flex items-center gap-1 rounded-full flex-shrink-0 truncate"
              style={{
                background: "rgba(255,255,255,0.16)",
                backdropFilter: "blur(6px)",
                color: "#fff",
                fontSize: 10,
                fontWeight: 600,
                padding: "4px 9px",
                minWidth: 0,
              }}
            >
              {slide.cuisine}
            </span>
          </div>

          {/* CTA */}
          <button
            className="w-full flex items-center justify-center gap-2 transition-transform duration-150 active:scale-[0.98]"
            style={{
              marginTop: 12,
              height: 42,
              background: "linear-gradient(135deg, #2D7A45, #1F5D37)",
              color: "#fff",
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 700,
              boxShadow: "0 8px 20px -8px rgba(31,93,55,0.55)",
              border: "none",
            }}
          >
            <ChefHat size={14} />
            Cook Tonight
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Personalized recipe card (fixed emoji/title, "why" line) --- */

function MRecipeCard({ r, compact }: { r: MRecipe; compact?: boolean }) {
  const [saved, setSaved] = useState(false);
  const width = compact ? 156 : 176;
  return (
    <div
      className="flex-shrink-0 snap-start transition-transform duration-150 active:scale-[0.97]"
      style={{ width }}
    >
      <div
        className="relative overflow-hidden"
        style={{ 
          borderRadius: 16, 
          height: compact ? 110 : 126, 
          boxShadow: "0 1px 2px rgba(16,24,40,0.05)",
          background: C.primarySoft,
        }}
      >
        <MobileSkeletonImg 
          src={r.img} 
          alt={r.title} 
          className="absolute inset-0 w-full h-full" 
          style={{ borderRadius: 16 }} 
        />
        <div className="absolute top-2 left-2">
          <MatchBadge pct={r.match} size="sm" />
        </div>
        <button
          onClick={() => setSaved((v) => !v)}
          className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-150 active:scale-90"
          style={{ background: "rgba(255,255,255,0.92)", color: saved ? "#C2503B" : C.textSoft }}
        >
          <Heart size={12} className={saved ? "fill-current" : ""} />
        </button>
      </div>
      <div className="pt-2.5 px-0.5">
        <div className="flex items-start gap-1.5">
          <span style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }}>{r.emoji}</span>
          <span 
            style={{ 
              fontSize: 13, 
              fontWeight: 700, 
              color: C.text, 
              lineHeight: 1.25 
            }} 
            className="line-clamp-2"
          >
            {r.title}
          </span>
        </div>
        <div className="flex items-center gap-1.5 mt-1.5">
          <span
            className="inline-block rounded-full font-semibold"
            style={{ background: C.primarySoft, color: C.primary, padding: "2px 8px", fontSize: 10 }}
          >
            {r.cuisine}
          </span>
          <span style={{ fontSize: 10, color: C.textSoft }}>· {r.time}</span>
        </div>
        {r.reason && (
          <div className="flex items-center gap-1 mt-1.5" style={{ fontSize: 10.5, color: C.primary }}>
            <Sparkles size={9} className="flex-shrink-0" />
            <span className="truncate">{r.reason}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Trending card ---------------- */

function MTrendingCard({ r, saves }: { r: MRecipe; saves: string }) {
  return (
    <div className="flex-shrink-0 snap-start transition-transform duration-150 active:scale-[0.97]" style={{ width: 138 }}>
      <div
        className="relative overflow-hidden"
        style={{ borderRadius: 20, height: 96, boxShadow: "0 1px 2px rgba(16,24,40,0.05)" }}
      >
        <MobileSkeletonImg src={r.img} alt={r.title} className="absolute inset-0 w-full h-full" style={{ borderRadius: 20 }} />
        <div
          className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full font-bold"
          style={{ background: "rgba(226,74,50,0.92)", color: "#fff", fontSize: 9.5, padding: "3px 7px" }}
        >
          🔥 Trending
        </div>
      </div>
      <div className="pt-2 px-0.5">
        <div style={{ fontSize: 12.5, fontWeight: 700, color: C.text }} className="truncate">
          {r.title}
        </div>
        <div className="flex items-center gap-2 mt-1" style={{ fontSize: 10.5, color: C.textSoft }}>
          <span>{saves} saves</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock size={9} />
            {r.time}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Cuisine chips ---------------- */

function MobileCuisineChips({ active, onSelect }: { active: string | null; onSelect: (c: string | null) => void }) {
  return (
    <div>
      <SectionHeader title="Browse by Cuisine" />
      <div className="flex gap-2 overflow-x-auto fade-scroll pb-1 snap-x snap-mandatory">
        {M_CUISINE_CHIPS.map((c) => {
          const isActive = active === c;
          return (
            <button
              key={c}
              onClick={() => onSelect(isActive ? null : c)}
              className="flex-shrink-0 snap-start transition-all duration-150 active:scale-95"
              style={{
                borderRadius: 999,
                padding: "9px 16px",
                fontSize: 13,
                fontWeight: 600,
                background: isActive ? C.primary : C.card,
                color: isActive ? "#fff" : C.text,
                border: `1px solid ${isActive ? C.primary : C.border}`,
              }}
            >
              {c}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Pantry section (ready-now vs missing states) --- */

function PantryMealCard({ m }: { m: PantryMeal }) {
  const ready = m.missing.length === 0;
  return (
    <div
      className="flex-shrink-0 snap-start p-3 transition-transform duration-150 active:scale-[0.97]"
      style={{
        width: 208,
        background: C.card,
        border: `1px solid ${ready ? "#CDE3D2" : C.border}`,
        borderRadius: 22,
        boxShadow: "0 1px 2px rgba(16,24,40,0.04)",
      }}
    >
      <div className="relative overflow-hidden" style={{ borderRadius: 16, height: 110 }}>
        <MobileSkeletonImg src={m.img} alt={m.title} className="absolute inset-0 w-full h-full" style={{ borderRadius: 16 }} />
        <div
          className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full font-bold"
          style={{ background: ready ? C.primary : "#C98A2C", color: "#fff", fontSize: 10.5, padding: "3px 8px" }}
        >
          {ready ? <CheckCircle2 size={10} /> : <Sparkles size={10} />}
          {ready ? "Ready now" : `${m.matchPct}% match`}
        </div>
      </div>
      <div className="pt-2.5 px-0.5">
        <div style={{ fontSize: 13.5, fontWeight: 700, color: C.text }} className="truncate">
          {m.title}
        </div>
        <div style={{ fontSize: 11, color: C.textSoft, marginTop: 3 }}>
          {ready ? (
            <span style={{ color: C.primary, fontWeight: 600 }}>You have everything!</span>
          ) : (
            <>Missing: {m.missing.join(", ")}</>
          )}
        </div>
        <button
          className="w-full flex items-center justify-center gap-1.5 mt-2.5 transition-transform duration-150 active:scale-95"
          style={{
            background: C.primarySoft,
            color: C.primary,
            borderRadius: 12,
            padding: "8px 0",
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          Quick Start
          <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}

/* ---------------- Collections ---------------- */

function CollectionCard({ c }: { c: (typeof M_COLLECTIONS)[number] }) {
  return (
    <div
      className="relative overflow-hidden flex-shrink-0 transition-transform duration-150 active:scale-[0.96]"
      style={{ width: 148, height: 130, borderRadius: 22 }}
    >
      <MobileSkeletonImg src={c.img} alt={c.title} className="absolute inset-0 w-full h-full" style={{ borderRadius: 22 }} />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(0deg, rgba(17,24,39,0.72) 0%, rgba(17,24,39,0.1) 55%)" }}
      />
      <div className="absolute inset-x-0 bottom-0 p-3">
        <span style={{ fontSize: 16 }}>{c.emoji}</span>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: "#fff", marginTop: 3, lineHeight: 1.25 }}>
          {c.title}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Creator card ---------------- */

function MCreatorCard({ c }: { c: (typeof CREATORS)[number] }) {
  const [following, setFollowing] = useState(false);
  return (
    <div
      className="flex-shrink-0 p-3.5 transition-transform duration-150 active:scale-[0.97]"
      style={{
        width: 172,
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 20,
        boxShadow: "0 1px 2px rgba(16,24,40,0.04)",
      }}
    >
      <Img src={c.avatar} alt={c.name} className="w-14 h-14 rounded-full object-cover" />
      <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginTop: 8 }} className="truncate">
        {c.name} {c.flag}
      </div>
      <div style={{ fontSize: 11, color: C.textSoft, marginTop: 1 }} className="truncate">
        {c.cuisine}
      </div>
      <button
        onClick={() => setFollowing((v) => !v)}
        className="w-full rounded-xl mt-3 transition-all duration-150 active:scale-95"
        style={{
          padding: "8px 0",
          fontSize: 12,
          fontWeight: 700,
          background: following ? C.primarySoft : C.primary,
          color: following ? C.primary : "#fff",
        }}
      >
        {following ? "Following" : "Follow"}
      </button>
    </div>
  );
}

/* ---------------- Seasonal card ---------------- */

function SeasonalCard({ s }: { s: (typeof M_SEASONAL)[number] }) {
  return (
    <div
      className="relative overflow-hidden flex-shrink-0 snap-start transition-transform duration-150 active:scale-[0.97]"
      style={{ width: 260, height: 160, borderRadius: 24 }}
    >
      <MobileSkeletonImg src={s.img} alt={s.title} className="absolute inset-0 w-full h-full" style={{ borderRadius: 24 }} />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(0deg, rgba(17,24,39,0.78) 0%, rgba(17,24,39,0.05) 60%)" }}
      />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="font-display" style={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>
          {s.title}
        </div>
        <p style={{ fontSize: 11.5, color: "rgba(255,255,255,0.85)", marginTop: 3, maxWidth: 200 }}>{s.sub}</p>
      </div>
    </div>
  );
}

/* ---------------- Main mobile screen ---------------- */

function MobileRecommendations() {
  const [activeCuisine, setActiveCuisine] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const forYou = useMemo(() => {
    if (!activeCuisine) return M_FOR_YOU;
    const filtered = M_FOR_YOU.filter((r) => r.cuisine.toLowerCase() === activeCuisine.toLowerCase());
    return filtered.length ? filtered : M_FOR_YOU;
  }, [activeCuisine]);

  const filteredForYou = useMemo(() => {
    if (!search.trim()) return forYou;
    return forYou.filter((r) => 
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(search.toLowerCase())
    );
  }, [forYou, search]);

  return (
    <div className="md:hidden space-y-8 pb-28" ref={scrollRef}>
      {/* Header - Search bar beside notification bell */}
      <div className="px-4 pt-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1">
            <h1 className="font-display font-extrabold tracking-tight text-[22px] leading-tight">
              Discover
            </h1>
            <p className="text-[12px] text-ink-soft mt-0.5">AI-picked meals, made for you.</p>
          </div>
          <button
            className="w-10 h-10 rounded-full bg-white border border-line flex items-center justify-center relative flex-shrink-0"
          >
            <Bell size={16} className="text-ink" />
            <span className="absolute top-2.5 right-3 w-1.5 h-1.5 rounded-full bg-green-600" />
          </button>
        </div>
        
        {/* Search Bar - below header */}
        <div className="mt-3">
          <div
            className="flex items-center gap-2.5 px-3.5"
            style={{
              background: C.card,
              borderRadius: 12,
              height: 42,
              border: `1px solid ${C.border}`,
              boxShadow: "0 2px 8px -6px rgba(16,24,40,0.06)",
            }}
          >
            <Search size={16} style={{ color: C.textSoft }} className="flex-shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipes, cuisines..."
              className="outline-none text-[13px] bg-transparent flex-1 min-w-0"
              style={{ color: C.text }}
            />
            {search && (
              <button onClick={() => setSearch("")} className="flex-shrink-0">
                <X size={14} style={{ color: C.textSoft }} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Hero Carousel */}
      <MobileHero />

      {/* Recommended for You */}
      <div>
        <SectionHeader title="Recommended for You" action="See all" />
        <div className="flex gap-3.5 overflow-x-auto fade-scroll pb-1 snap-x snap-mandatory -mx-4 px-4">
          {filteredForYou.map((r) => (
            <MRecipeCard key={r.id} r={r} />
          ))}
        </div>
      </div>

      {/* Trending Now */}
      <div>
        <SectionHeader title="Trending Now" action="See all" />
        <div className="flex gap-3 overflow-x-auto fade-scroll pb-1 snap-x snap-mandatory -mx-4 px-4">
          {M_TRENDING.map((r, i) => (
            <MTrendingCard key={r.id} r={r} saves={M_TRENDING_SAVES[i % M_TRENDING_SAVES.length]} />
          ))}
        </div>
      </div>

      {/* Browse by Cuisine */}
      <MobileCuisineChips active={activeCuisine} onSelect={setActiveCuisine} />

      {/* Based on Your Pantry */}
      <div
        className="p-4 -mx-4 px-4"
        style={{ background: C.primarySoft }}
      >
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={15} style={{ color: C.primary }} />
          <span className="font-display" style={{ fontSize: 17, fontWeight: 800, color: C.text }}>
            Cook With What You Have
          </span>
        </div>
        <p style={{ fontSize: 12, color: C.textSoft, marginBottom: 12 }}>
          Meals NYVO built from your pantry, ranked by ingredient match.
        </p>
        <div className="flex gap-3 overflow-x-auto fade-scroll pb-1 snap-x snap-mandatory">
          {M_PANTRY_MEALS.map((m) => (
            <PantryMealCard key={m.id} m={m} />
          ))}
        </div>
      </div>

      {/* Meal Collections */}
      <div>
        <SectionHeader title="Meal Collections" action="See all" />
        <div className="flex gap-3 overflow-x-auto fade-scroll pb-1 snap-x snap-mandatory -mx-4 px-4">
          {M_COLLECTIONS.map((c) => (
            <CollectionCard key={c.title} c={c} />
          ))}
        </div>
      </div>

      {/* Creator Spotlight */}
      <div>
        <SectionHeader title="Creator Spotlight" action="See all" />
        <div className="flex gap-3 overflow-x-auto fade-scroll pb-1 snap-x snap-mandatory -mx-4 px-4">
          {CREATORS.map((c) => (
            <MCreatorCard key={c.name} c={c} />
          ))}
        </div>
      </div>

      {/* Seasonal Picks */}
      <div>
        <SectionHeader title="Seasonal Picks" action="See all" />
        <div className="flex gap-3.5 overflow-x-auto fade-scroll pb-1 snap-x snap-mandatory -mx-4 px-4">
          {M_SEASONAL.map((s) => (
            <SeasonalCard key={s.title} s={s} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================================================================== */
/* ============================ DESKTOP ================================ */
/* ==================================================================== */

function DesktopRecommendations() {
  const [activeFilter, setActiveFilter] = useState("for-you");
  const [heroIndex, setHeroIndex] = useState(0);
  const [search, setSearch] = useState("");

  const hero = useMemo(() => HERO_SLIDES[heroIndex], [heroIndex]);
  const nextHero = () => setHeroIndex((i) => (i + 1) % HERO_SLIDES.length);
  const prevHero = () => setHeroIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div style={{ background: C.bg }} className="hidden md:block space-y-8">
      {/* ============================== HEADER ============================== */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
        <div>
          <h1
            className="font-display tracking-tight"
            style={{ fontSize: 34, fontWeight: 800, color: C.text, lineHeight: 1.15 }}
          >
            Explore. Discover. Be Inspired. <span>✨</span>
          </h1>
          <p style={{ fontSize: 15, color: C.textSoft, marginTop: 6 }}>
            Find amazing cuisines, creators, and recipes you'll love.
          </p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            className="w-11 h-11 rounded-full flex items-center justify-center relative flex-shrink-0 transition-all duration-150 hover:-translate-y-0.5"
            style={{ background: C.card, border: `1px solid ${C.border}` }}
          >
            <Bell size={17} style={{ color: C.text }} />
            <span
              className="absolute top-2.5 right-3 w-2 h-2 rounded-full"
              style={{ background: C.primary, boxShadow: "0 0 0 2px #fff" }}
            />
          </button>
          <div
            className="flex items-center gap-2.5 px-4 py-3 w-full sm:w-[340px]"
            style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 18 }}
          >
            <Search size={16} style={{ color: C.textSoft }} className="flex-shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search cuisines, creators, meals..."
              className="outline-none text-[14px] bg-transparent flex-1 min-w-0"
            />
          </div>
        </div>
      </div>

      {/* ============================== FILTER CHIPS ============================== */}
      <div className="flex items-center gap-2.5 overflow-x-auto fade-scroll pb-1">
        {FILTERS.map((f) => {
          const active = activeFilter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className="flex-shrink-0 transition-all duration-150"
              style={{
                borderRadius: 999,
                padding: "10px 18px",
                fontSize: 13.5,
                fontWeight: 600,
                background: active ? C.primary : C.card,
                color: active ? "#fff" : C.text,
                border: `1px solid ${active ? C.primary : C.border}`,
              }}
            >
              {f.label}
            </button>
          );
        })}
        <button
          className="flex-shrink-0 inline-flex items-center gap-1.5 transition-all duration-150"
          style={{
            borderRadius: 999,
            padding: "10px 18px",
            fontSize: 13.5,
            fontWeight: 600,
            background: C.card,
            color: C.text,
            border: `1px solid ${C.border}`,
          }}
        >
          <SlidersHorizontal size={14} />
          Filters
        </button>
      </div>

      {/* ============================== FEATURED HERO ============================== */}
      <style>{`
        @keyframes heroImageIn {
          from { opacity: 0; transform: scale(1.0); }
          to   { opacity: 1; transform: scale(1.05); }
        }
        @keyframes heroTextIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroCardIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
      <div
        className="relative overflow-hidden"
        style={{
          borderRadius: 24,
          boxShadow: "0 1px 2px rgba(16,24,40,0.04), 0 24px 64px -28px rgba(16,24,40,0.28)",
          height: "clamp(340px, 40vw, 420px)",
        }}
      >
        <Img
          key={heroIndex}
          src={hero.img}
          alt={hero.mealTitle}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ animation: "heroImageIn 6s ease-out forwards" }}
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(10,20,14,0.88) 0%, rgba(10,20,14,0.68) 32%, rgba(10,20,14,0.28) 58%, rgba(10,20,14,0.05) 78%)",
          }}
        />

        <div
          key={`text-${heroIndex}`}
          className="relative z-10 h-full px-7 md:px-10 flex flex-col justify-center max-w-[440px]"
          style={{ color: "#fff", animation: "heroTextIn 500ms ease-out" }}
        >
          <span
            className="inline-flex self-start rounded-full font-semibold"
            style={{
              background: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.2)",
              fontSize: 14.5,
              padding: "7px 16px",
              letterSpacing: 0.2,
            }}
          >
            {hero.eyebrow}
          </span>
          <h2
            className="font-display tracking-tight"
            style={{
              fontSize: "clamp(24px, 2.6vw, 34px)",
              fontWeight: 800,
              lineHeight: 1.18,
              marginTop: 12,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {hero.title}
          </h2>
          <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.82)", marginTop: 8, maxWidth: 320, lineHeight: 1.5 }}>
            {hero.sub}
          </p>
          <button
            className="inline-flex items-center gap-2 self-start mt-5 transition-all duration-200 hover:scale-[1.03] hover:shadow-lg"
            style={{
              background: "#fff",
              color: C.text,
              borderRadius: 14,
              padding: "11px 20px",
              fontSize: 13.5,
              fontWeight: 700,
            }}
          >
            Explore Now
            <ArrowRight size={14} />
          </button>
        </div>

        <button
          onClick={prevHero}
          aria-label="Previous"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 hover:scale-110 z-20"
          style={{ background: "#fff", boxShadow: "0 4px 14px -4px rgba(16,24,40,0.35)", color: C.text }}
        >
          <ChevronLeft size={15} />
        </button>
        <button
          onClick={nextHero}
          aria-label="Next"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 hover:scale-110 z-20"
          style={{ background: "#fff", boxShadow: "0 4px 14px -4px rgba(16,24,40,0.35)", color: C.text }}
        >
          <ChevronRight size={15} />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="rounded-full transition-all duration-200"
              style={{
                width: i === heroIndex ? 18 : 6,
                height: 6,
                background: i === heroIndex ? C.primary : "rgba(255,255,255,0.55)",
              }}
            />
          ))}
        </div>

        <div
          key={`card-${heroIndex}`}
          className="absolute bottom-5 right-5 flex items-center gap-3 px-4 py-3 z-20"
          style={{
            background: "rgba(20,26,18,0.45)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1px solid rgba(255,255,255,0.18)",
            borderRadius: 16,
            boxShadow: "0 8px 28px -10px rgba(0,0,0,0.35)",
            animation: "heroCardIn 500ms ease-out",
          }}
        >
          <div className="min-w-0">
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }} className="truncate">
              {hero.mealTitle}
            </div>
            <div className="flex items-center gap-1 mt-1" style={{ fontSize: 11.5, color: "rgba(255,255,255,0.85)" }}>
              <Star size={11} style={{ color: "#E8A93A" }} className="fill-current" />
              {hero.rating} ({hero.reviews})
            </div>
          </div>
          <button
            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-150 hover:bg-white/20"
            style={{ background: "rgba(255,255,255,0.16)", color: "#fff" }}
          >
            <Bookmark size={13} />
          </button>
        </div>
      </div>

      {/* ============================== MAIN GRID ============================== */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 items-start">
        {/* ---------------- CENTER ---------------- */}
        <div className="space-y-9 min-w-0">
          {/* Top Creators */}
          <div>
            <SectionHeader title="Follow Top NYVO Kitchens" action="See all" />
            <div className="flex gap-4 overflow-x-auto fade-scroll pb-2">
              {CREATORS.map((c) => (
                <div
                  key={c.name}
                  className="flex-shrink-0 w-[220px] p-4 transition-all duration-200 hover:-translate-y-1"
                  style={{
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    borderRadius: 20,
                    boxShadow: "0 1px 2px rgba(16,24,40,0.03)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Img
                      src={c.avatar}
                      alt={c.name}
                      className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span style={{ fontSize: 13.5, fontWeight: 700, color: C.text }} className="truncate">
                          {c.name}
                        </span>
                        <span style={{ fontSize: 12 }}>{c.flag}</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: C.textSoft }} className="truncate">
                        {c.cuisine}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: 11.5, color: C.textSoft, marginBottom: 10 }}>{c.followers}</div>
                  <button
                    className="w-full rounded-xl py-2 transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
                    style={{ background: C.primary, color: "#fff", fontSize: 12.5, fontWeight: 700 }}
                  >
                    Follow
                  </button>
                  <div className="grid grid-cols-3 gap-1.5 mt-3">
                    {c.previews.map((p, i) => (
                      <Img
                        key={i}
                        src={p}
                        alt={`${c.name} preview ${i + 1}`}
                        className="w-full aspect-square object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Explore by cuisine */}
          <div>
            <SectionHeader title="Explore by Cuisine" action="See all cuisines" />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {CUISINES.map((c) => (
                <div
                  key={c.label}
                  className="relative overflow-hidden group cursor-pointer"
                  style={{ borderRadius: 20, height: 132, border: `1px solid ${C.border}` }}
                >
                  <Img
                    src={c.img}
                    alt={c.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(0deg, rgba(17,24,39,0.65) 0%, rgba(17,24,39,0.05) 55%)" }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-2" style={{ color: "#fff" }}>
                      <span style={{ fontSize: 18 }}>{c.icon}</span>
                      <span style={{ fontSize: 13.5, fontWeight: 700 }}>{c.label}</span>
                    </div>
                    <span
                      className="rounded-full font-semibold"
                      style={{ background: "rgba(255,255,255,0.92)", color: C.text, fontSize: 10.5, padding: "3px 9px" }}
                    >
                      Explore
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular right now */}
          <div>
            <SectionHeader title="Popular Right Now" action="See all" />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {POPULAR.map((r) => (
                <div
                  key={r.title}
                  className="group transition-all duration-200 hover:-translate-y-1"
                  style={{
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    borderRadius: 20,
                    overflow: "hidden",
                    boxShadow: "0 1px 2px rgba(16,24,40,0.03)",
                  }}
                >
                  <div className="relative h-32 w-full overflow-hidden">
                    <Img
                      src={r.img}
                      alt={r.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <button
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ background: "rgba(255,255,255,0.92)", color: C.textSoft }}
                    >
                      <Bookmark size={13} />
                    </button>
                  </div>
                  <div className="p-3.5">
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: C.text, lineHeight: 1.3 }}>{r.title}</div>
                    <div className="flex items-center gap-1 mt-1.5" style={{ fontSize: 12, color: C.textSoft }}>
                      <Star size={12} style={{ color: "#E8A93A" }} className="fill-current" />
                      {r.rating} ({r.reviews})
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---------------- RIGHT SIDEBAR ---------------- */}
        <div className="space-y-5">
          {/* Your activity */}
          <SidebarCard>
            <div className="flex items-center justify-between mb-3.5">
              <span className="font-display" style={{ fontSize: 15.5, fontWeight: 700, color: C.text }}>
                Your Activity
              </span>
              <button style={{ fontSize: 12.5, fontWeight: 600, color: C.primary }}>View all</button>
            </div>
            <div className="divide-y" style={{ borderColor: C.border }}>
              {ACTIVITY.map((a) => (
                <button key={a.label} className="w-full flex items-center gap-3 py-2.5 text-left group">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: C.primarySoft, color: C.primary }}
                  >
                    <a.icon size={15} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{a.label}</div>
                    <div style={{ fontSize: 11.5, color: C.textSoft }}>{a.value}</div>
                  </div>
                  <ChevronRight
                    size={15}
                    style={{ color: C.textSoft }}
                    className="flex-shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </button>
              ))}
            </div>
          </SidebarCard>

          {/* Premium banner */}
          <div
            className="p-5"
            style={{
              background: "linear-gradient(155deg, #EAF3EC 0%, #FFFFFF 70%)",
              border: "1px solid #D5E7DA",
              borderRadius: 20,
            }}
          >
            <div className="flex items-center gap-1.5 mb-1.5">
              <Crown size={15} style={{ color: "#C98A2C" }} />
              <span className="font-display" style={{ fontSize: 15, fontWeight: 700, color: C.text }}>
                Try Premium
              </span>
            </div>
            <p style={{ fontSize: 12.5, color: C.textSoft, lineHeight: 1.5, marginBottom: 14 }}>
              Unlock exclusive recipes, meal plans and ad-free experience.
            </p>
            <button
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl py-3 text-[13.5px] font-bold transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: C.primary, color: "#fff", boxShadow: "0 8px 20px -10px rgba(31,93,55,0.55)" }}
            >
              Start 7-Day Free Trial
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Trending Kitchens */}
          <SidebarCard>
            <div className="flex items-center justify-between mb-3.5">
              <span className="font-display" style={{ fontSize: 15.5, fontWeight: 700, color: C.text }}>
                Trending Kitchens
              </span>
              <button style={{ fontSize: 12.5, fontWeight: 600, color: C.primary }}>View all</button>
            </div>
            <div className="space-y-3">
              {TRENDING_KITCHENS.map((k, i) => (
                <div key={k.name} className="flex items-center gap-3">
                  <span
                    className="w-5 flex-shrink-0 text-center"
                    style={{ fontSize: 12.5, fontWeight: 800, color: i < 3 ? C.primary : C.textSoft }}
                  >
                    {i + 1}
                  </span>
                  <Img src={k.avatar} alt={k.name} className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.text }} className="truncate">
                      {k.name}
                    </div>
                    <div style={{ fontSize: 11.5, color: C.textSoft }}>{k.followers}</div>
                  </div>
                </div>
              ))}
            </div>
          </SidebarCard>

          {/* NYVO Originals */}
          <SidebarCard>
            <div className="flex items-center justify-between mb-3.5">
              <span className="font-display" style={{ fontSize: 15.5, fontWeight: 700, color: C.text }}>
                NYVO Originals
              </span>
              <button style={{ fontSize: 12.5, fontWeight: 600, color: C.primary }}>View all</button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {ORIGINALS.map((o) => (
                <button
                  key={o.title}
                  className="flex flex-col items-start gap-2.5 p-3.5 rounded-2xl text-left transition-all duration-150 hover:-translate-y-0.5"
                  style={{ background: o.bg }}
                >
                  <span style={{ fontSize: 18 }}>{o.icon}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: o.fg, lineHeight: 1.3 }}>{o.title}</span>
                </button>
              ))}
            </div>
          </SidebarCard>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main export — routes to mobile or desktop layout via Tailwind's md: */
/* breakpoint, same pattern used elsewhere in the app (see Home.tsx).  */
/* ------------------------------------------------------------------ */

export default function Recommendations() {
  return (
    <>
      <MobileRecommendations />
      <DesktopRecommendations />
    </>
  );
}