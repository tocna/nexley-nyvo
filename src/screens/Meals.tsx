// src/screens/Meals.tsx
import { useMemo, useState, useRef, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  SlidersHorizontal,
  LayoutGrid,
  List,
  RotateCw,
  Download,
  MoreHorizontal,
  Sun,
  Sunrise,
  Moon,
  Apple,
  Home,
  Flame,
  Dumbbell,
  Leaf,
  CheckCircle2,
  ShoppingCart,
  Sparkles,
  CalendarClock,
  ChevronRight as ChevronRightSmall,
  Crown,
  Clock,
  Heart,
  RefreshCw,
  Edit3,
  Bookmark,
  Share2,
  AlertCircle,
  AlertTriangle,
  Plus,
  X,
  Utensils,
  ChefHat,
  Timer,
  Award,
  Zap,
  Coffee,
  Search,
} from "lucide-react";
import CircleProgress from "../components/nutrition/CircleProgress";
import { MEALS } from "../data";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import type { ScreenId } from "../types";

/* ------------------------------------------------------------------ */
/* Design tokens — editorial / mono-label desktop aesthetic, matching  */
/* the redesigned Home & Chat screens (flat cards, monospace labels).  */
/* ------------------------------------------------------------------ */
const C = {
  primary: "#1F5D37",
  primarySoft: "#EAF3EC",
  bg: "#FAFAF8",
  card: "#FFFFFF",
  border: "#ECECEC",
  text: "#111827",
  textSoft: "#6B7280",
  primaryLight: "#4A8C5A",
  ink: "#141A12",
  inkSoft: "#4B564A",
};

const FLAT_CARD: React.CSSProperties = {
  background: "#FFFFFF",
  border: "1px solid #E7E7E0",
  borderRadius: 14,
  boxShadow: "none",
};

function MonoLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`uppercase tracking-widest text-[10.5px] font-semibold ${className}`}
      style={{ color: "#8A9188", fontFamily: "monospace", letterSpacing: "0.08em" }}
    >
      {children}
    </span>
  );
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const FULL_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const MEAL_SLOTS: { id: "breakfast" | "lunch" | "dinner" | "snack"; label: string; icon: typeof Sunrise; emoji: string; color: string }[] = [
  { id: "breakfast", label: "Breakfast", icon: Sunrise, emoji: "", color: "#F4A460" },
  { id: "lunch", label: "Lunch", icon: Sun, emoji: "", color: "#F4C542" },
  { id: "dinner", label: "Dinner", icon: Moon, emoji: "", color: "#6C5B7B" },
  { id: "snack", label: "Snack", icon: Apple, emoji: "", color: "#E8734A" },
];

const MEAL_IMAGES: Record<string, string> = {
  "Overnight Oats": "/mealplan/oats-banana-berries-drizzle.jpg",
  "Chicken Fried Rice": "/mealplan/fried-rice-pan.jpg",
  "Salmon & Greens": "/mealplan/salmon-asparagus-rice.jpg",
  "Apple & Almonds": "/mealplan/apple-slices-pb-nuts-chocolate.jpg",
  "Greek Yogurt Bowl": "/mealplan/greek-yogurt-berries-granola.jpg",
  "Chickpea Bowl": "/mealplan/chickpea-rice-peach-bowl.jpg",
  "Traybake Chicken": "/mealplan/traybake-chicken-drumsticks.jpg",
  "Mixed Nuts": "/mealplan/mixed-nuts.jpg",
  "Oats & Berries": "/mealplan/oats-blueberry-strawberry.jpg",
  "Leftover Bowl": "/mealplan/poke-bowl-tuna-rice.jpg",
  "Garlic Salmon": "/mealplan/blackened-salmon-greens.jpg",
  "Greek Yogurt": "/mealplan/yogurt-banana-blueberry-pb-granola.jpg",
  "Smoothie Bowl": "/mealplan/berry-smoothie-glass.jpg",
  "Fried Rice": "/mealplan/fried-rice-pan.jpg",
  "Carrots & Hummus": "/mealplan/hummus-pita.jpg",
  "Eggs & Toast": "/mealplan/egg-heart-toast.jpg",
  "Quick Wrap": "/mealplan/chicken-wrap.jpg",
  "Family Pizza Night": "/mealplan/pizza-slices.jpg",
  "Protein Shake": "/mealplan/berry-smoothie-glass.jpg",
  "Pancakes": "/mealplan/pancakes-stack-syrup.jpg",
  "Grill Out": "/mealplan/grilled-chicken-veg-cookout.jpg",
  "Pasta Primavera": "/mealplan/gnocchi-peas-egg.jpg",
  "Popcorn": "/mealplan/popcorn-snack-mix.jpg",
  "Brunch Bowl": "/mealplan/brunch-bowl-eggs-bacon-potato.jpg",
  "Roast Chicken": "/mealplan/roast-chicken-whole-tray.jpg",
  "Soup & Bread": "/mealplan/soup-cheese-toast.jpg",
};

const FALLBACK_IMG = "/mealplan/salmon-asparagus-rice.jpg";

const PLAN: Record<string, string[]> = {
  Mon: ["Overnight Oats", "Chicken Fried Rice", "Salmon & Greens", "Apple & Almonds"],
  Tue: ["Greek Yogurt Bowl", "Chickpea Bowl", "Traybake Chicken", "Mixed Nuts"],
  Wed: ["Oats & Berries", "Leftover Bowl", "Garlic Salmon", "Greek Yogurt"],
  Thu: ["Smoothie Bowl", "Fried Rice", "Chickpea Bowl", "Carrots & Hummus"],
  Fri: ["Eggs & Toast", "Quick Wrap", "Family Pizza Night", "Protein Shake"],
  Sat: ["Pancakes", "Grill Out", "Pasta Primavera", "Popcorn"],
  Sun: ["Brunch Bowl", "Roast Chicken", "Soup & Bread", "Banana"],
};

/* Per-meal fulfillment status, purely presentational — mirrors the
   "100% Stock" / "Miss 1 Item" / "Waste Opt." tags in the reference
   design. Deterministic per title so it stays stable across renders. */
type CellStatus = "full" | "missing" | "waste";
const STATUS_BY_TITLE: Record<string, CellStatus> = {
  "Overnight Oats": "full",
  "Oats & Berries": "full",
  "Chickpea Bowl": "full",
  "Traybake Chicken": "full",
  "Salmon & Greens": "waste",
  "Roasted Root Bowl": "waste",
  "Roast Chicken": "waste",
  "Garlic Salmon": "missing",
  "Family Pizza Night": "missing",
};
function statusFor(title: string): CellStatus {
  if (STATUS_BY_TITLE[title]) return STATUS_BY_TITLE[title];
  // simple deterministic fallback based on string hash
  let h = 0;
  for (let i = 0; i < title.length; i++) h = (h * 31 + title.charCodeAt(i)) % 97;
  if (h % 5 === 0) return "missing";
  if (h % 7 === 0) return "waste";
  return "full";
}
const STATUS_META: Record<CellStatus, { label: string; color: string; icon: typeof CheckCircle2 }> = {
  full: { label: "100% Stock", color: "#1F5D37", icon: CheckCircle2 },
  missing: { label: "Miss 1 Item", color: "#C2503B", icon: AlertTriangle },
  waste: { label: "Waste Opt.", color: "#C98A2C", icon: Leaf },
};

function getDateLabel(offsetDays: number) {
  const start = new Date(2025, 4, 19);
  start.setDate(start.getDate() + offsetDays);
  return start.getDate();
}

function getDateObj(offsetDays: number) {
  const start = new Date(2025, 4, 19);
  start.setDate(start.getDate() + offsetDays);
  return start;
}

function isToday(offsetDays: number) {
  const today = new Date();
  const d = getDateObj(offsetDays);
  return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
}

function enrichFor(day: string, slotIndex: number) {
  const title = PLAN[day][slotIndex];
  const img = MEAL_IMAGES[title] ?? FALLBACK_IMG;
  const idx = (DAYS.indexOf(day) * 4 + slotIndex) % MEALS.length;
  const base = MEALS[idx];
  return { img, cal: base.cal, protein: base.protein, title };
}

/* ------------------------------------------------------------------ */
/* Mobile-Only Meal Plan                                              */
/* ------------------------------------------------------------------ */

// Mock data for meal details
const MEAL_DETAILS: Record<string, { tags: string[]; match: number; reasons: string[]; missing?: string[]; prepTime?: string; difficulty?: string }> = {
  "Overnight Oats": {
    tags: ["High Fiber", "Quick", "Vegetarian"],
    match: 98,
    prepTime: "5 min",
    difficulty: "Easy",
    reasons: ["Uses ingredients already in your pantry", "Matches today's calorie target", "Ready in under 5 minutes"],
  },
  "Chicken Fried Rice": {
    tags: ["High Protein", "Kid Friendly", "Quick"],
    match: 95,
    prepTime: "28 min",
    difficulty: "Medium",
    reasons: ["Uses chicken expiring tomorrow", "Kid approved · 5 & 7 yo", "Fits tonight's $25 budget"],
  },
  "Salmon & Greens": {
    tags: ["High Protein", "Keto", "Healthy"],
    match: 92,
    prepTime: "22 min",
    difficulty: "Medium",
    reasons: ["Matches today's protein goal", "Reduced carbs for Sarah's diabetes plan", "Reduces food waste — 3 items expiring"],
  },
  "Apple & Almonds": {
    tags: ["Vegan", "Gluten Free", "Quick"],
    match: 85,
    prepTime: "2 min",
    difficulty: "Easy",
    reasons: ["No cooking required", "Great for afternoon energy", "Uses pantry staples"],
  },
  "Greek Yogurt Bowl": {
    tags: ["High Protein", "Vegetarian", "Quick"],
    match: 90,
    prepTime: "8 min",
    difficulty: "Easy",
    reasons: ["High protein for your fitness goal", "Similar to recipes you've enjoyed", "Ready in under 10 minutes"],
  },
  "Chickpea Bowl": {
    tags: ["High Fiber", "Vegan", "Healthy"],
    match: 93,
    prepTime: "18 min",
    difficulty: "Easy",
    reasons: ["Avoided peanuts — Daniel's allergy", "Plant-forward, meets weekly veg goal", "Uses pantry spinach before it wilts"],
  },
  "Traybake Chicken": {
    tags: ["High Protein", "Family Friendly", "Budget"],
    match: 96,
    prepTime: "35 min",
    difficulty: "Easy",
    reasons: ["Feeds the whole family", "Uses ingredients you already have", "One-pan cleanup"],
  },
  "Mixed Nuts": {
    tags: ["Vegan", "Gluten Free", "Quick"],
    match: 82,
    prepTime: "1 min",
    difficulty: "Easy",
    reasons: ["Great snack for energy", "Healthy fats for brain health", "No preparation needed"],
  },
  "Oats & Berries": {
    tags: ["High Fiber", "Vegan", "Quick"],
    match: 97,
    prepTime: "5 min",
    difficulty: "Easy",
    reasons: ["Zero missing ingredients", "Under your 450 kcal breakfast target", "Prepped for tomorrow's rush morning"],
  },
  "Leftover Bowl": {
    tags: ["Waste Saving", "Quick", "Budget"],
    match: 88,
    prepTime: "10 min",
    difficulty: "Easy",
    reasons: ["Uses leftovers from yesterday", "Minimizes food waste", "Ready in under 10 minutes"],
  },
  "Garlic Salmon": {
    tags: ["High Protein", "Keto", "Healthy"],
    match: 94,
    prepTime: "22 min",
    difficulty: "Medium",
    reasons: ["Matches today's protein goal", "Heart-healthy omega-3s", "Ready in under 25 minutes"],
  },
  "Greek Yogurt": {
    tags: ["High Protein", "Vegetarian", "Quick"],
    match: 86,
    prepTime: "3 min",
    difficulty: "Easy",
    reasons: ["Great post-workout snack", "Probiotics for gut health", "Ready in under 5 minutes"],
  },
  "Smoothie Bowl": {
    tags: ["High Fiber", "Vegan", "Quick"],
    match: 91,
    prepTime: "8 min",
    difficulty: "Easy",
    reasons: ["Great for hot mornings", "Packed with antioxidants", "Ready in under 10 minutes"],
  },
  "Fried Rice": {
    tags: ["Quick", "Budget", "Kid Friendly"],
    match: 89,
    prepTime: "15 min",
    difficulty: "Easy",
    reasons: ["Uses leftover rice", "Quick weekday dinner", "Customizable with any veggies"],
  },
  "Carrots & Hummus": {
    tags: ["Vegan", "Gluten Free", "Quick"],
    match: 84,
    prepTime: "3 min",
    difficulty: "Easy",
    reasons: ["Great for snacking", "High in fiber", "No cooking required"],
  },
  "Eggs & Toast": {
    tags: ["High Protein", "Quick", "Vegetarian"],
    match: 92,
    prepTime: "8 min",
    difficulty: "Easy",
    reasons: ["Protein-packed start to the day", "Uses pantry staples", "Ready in under 10 minutes"],
  },
  "Quick Wrap": {
    tags: ["Quick", "Kid Friendly", "Portable"],
    match: 87,
    prepTime: "12 min",
    difficulty: "Easy",
    reasons: ["Great for busy days", "Packable for lunch", "Uses ingredients you have"],
  },
  "Family Pizza Night": {
    tags: ["Family Friendly", "Vegetarian", "Fun"],
    match: 94,
    prepTime: "30 min",
    difficulty: "Medium",
    reasons: ["Kids' favorite", "Customizable toppings", "Great for family bonding"],
  },
  "Protein Shake": {
    tags: ["High Protein", "Quick", "Post-Workout"],
    match: 90,
    prepTime: "3 min",
    difficulty: "Easy",
    reasons: ["Perfect post-workout", "Quick protein boost", "Ready in under 5 minutes"],
  },
  "Pancakes": {
    tags: ["Kid Friendly", "Vegetarian", "Weekend"],
    match: 95,
    prepTime: "15 min",
    difficulty: "Easy",
    reasons: ["Kids' favorite weekend breakfast", "Uses pantry staples", "Customizable with toppings"],
  },
  "Grill Out": {
    tags: ["High Protein", "Family Friendly", "Summer"],
    match: 93,
    prepTime: "25 min",
    difficulty: "Medium",
    reasons: ["Great for outdoor cooking", "Feeds the whole family", "Summer classic"],
  },
  "Pasta Primavera": {
    tags: ["Vegetarian", "Healthy", "Quick"],
    match: 88,
    prepTime: "20 min",
    difficulty: "Easy",
    reasons: ["Packed with vegetables", "Quick weeknight dinner", "Family favorite"],
  },
  "Popcorn": {
    tags: ["Quick", "Vegan", "Snack"],
    match: 80,
    prepTime: "5 min",
    difficulty: "Easy",
    reasons: ["Perfect movie night snack", "Whole grain snack", "Quick and easy"],
  },
  "Brunch Bowl": {
    tags: ["High Protein", "Kid Friendly", "Hearty"],
    match: 91,
    prepTime: "20 min",
    difficulty: "Easy",
    reasons: ["All-in-one meal", "Keeps you full all morning", "Uses ingredients you have"],
  },
  "Roast Chicken": {
    tags: ["High Protein", "Family Friendly", "Waste Saving"],
    match: 97,
    prepTime: "40 min",
    difficulty: "Medium",
    reasons: ["Uses chicken before it expires", "Feeds the whole family", "Leftovers for tomorrow"],
  },
  "Soup & Bread": {
    tags: ["Vegetarian", "Comfort", "Budget"],
    match: 86,
    prepTime: "25 min",
    difficulty: "Easy",
    reasons: ["Comfort food classic", "Uses pantry staples", "Stretches ingredients"],
  },
  "Banana": {
    tags: ["Vegan", "Gluten Free", "Quick"],
    match: 78,
    prepTime: "1 min",
    difficulty: "Easy",
    reasons: ["Perfect on-the-go snack", "Natural energy boost", "No preparation needed"],
  },
};

const COMPLETED_MEALS: Record<string, boolean[]> = {
  Mon: [true, true, false, false],
  Tue: [true, false, false, false],
  Wed: [false, false, false, false],
  Thu: [false, false, false, false],
  Fri: [false, false, false, false],
  Sat: [false, false, false, false],
  Sun: [false, false, false, false],
};

function getMealDetails(title: string) {
  return MEAL_DETAILS[title] || {
    tags: ["Healthy", "Balanced"],
    match: 85,
    prepTime: "20 min",
    difficulty: "Medium",
    reasons: ["Personalized for your preferences", "Balanced nutrition profile"],
  };
}

function MobileMealCard({
  title,
  type,
  img,
  cal,
  protein,
  time,
  onSwipe,
  index,
  total,
  isActive,
  onCookNow,
}: {
  title: string;
  type: string;
  img: string;
  cal: number;
  protein: number;
  time: string;
  onSwipe: (direction: "left" | "right") => void;
  index: number;
  total: number;
  isActive: boolean;
  onCookNow: () => void;
}) {
  const details = getMealDetails(title);
  const slot = MEAL_SLOTS[index];
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragX, setDragX] = useState(0);

  const handleDrag = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setDragX(info.offset.x);
    setIsDragging(true);
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    if (Math.abs(info.offset.x) > 80) {
      if (info.offset.x > 0 && index > 0) {
        onSwipe("right");
      } else if (info.offset.x < 0 && index < total - 1) {
        onSwipe("left");
      }
    }
    setDragX(0);
  };

  return (
    <motion.div
      className="flex-shrink-0 w-full px-4"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.3}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      animate={{ 
        scale: isActive ? 1 : 0.95,
        opacity: isActive ? 1 : 0.5,
      }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 30,
        duration: 0.3 
      }}
      style={{
        touchAction: "pan-y",
        cursor: "grab",
      }}
    >
      <motion.div
        className="relative overflow-hidden"
        style={{
          borderRadius: 28,
          boxShadow: "0 2px 4px rgba(16,24,40,0.04), 0 20px 48px -16px rgba(16,24,40,0.2)",
          background: "#fff",
        }}
        animate={{
          scale: isDragging ? 0.98 : 1,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        {/* Image with gradient overlay */}
        <div className="relative w-full" style={{ aspectRatio: "16/10", background: "#F5F6F1" }}>
          <img src={img} alt={title} className="w-full h-full object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.4) 100%)",
            }}
          />
          
          {/* Meal type badge with emoji */}
          <div
            className="absolute top-4 left-4 rounded-2xl px-3.5 py-2 flex items-center gap-2"
            style={{
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <span style={{ fontSize: 16 }}>{slot.emoji}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.text }}>{type}</span>
          </div>
          
          {/* AI Match badge with glow */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
            className="absolute top-4 right-4 rounded-2xl px-3.5 py-2 flex items-center gap-1.5"
            style={{
              background: "rgba(31,93,55,0.92)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 0 20px rgba(31,93,55,0.3)",
            }}
          >
            <Sparkles size={14} style={{ color: "#fff" }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>{details.match}% Match</span>
          </motion.div>

          {/* Swipe indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {MEAL_SLOTS.map((_, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === index ? 24 : 6,
                  height: 4,
                  background: i === index ? "#fff" : "rgba(255,255,255,0.4)",
                  boxShadow: i === index ? "0 0 12px rgba(255,255,255,0.3)" : "none",
                }}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: C.text, lineHeight: 1.2 }} className="font-display">
                {title}
              </h3>
              <div className="flex items-center gap-3 mt-1.5">
                <div className="flex items-center gap-1">
                  <Timer size={13} style={{ color: C.textSoft }} />
                  <span style={{ fontSize: 12, color: C.textSoft }}>{details.prepTime || time}</span>
                </div>
                <div className="flex items-center gap-1">
                  <ChefHat size={13} style={{ color: C.textSoft }} />
                  <span style={{ fontSize: 12, color: C.textSoft }}>{details.difficulty || "Medium"}</span>
                </div>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={() => setIsLiked(!isLiked)}
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: isLiked ? "rgba(31,93,55,0.1)" : "#F5F6F1",
                border: "none",
              }}
            >
              <Heart 
                size={18} 
                style={{ 
                  color: isLiked ? C.primary : C.textSoft,
                  fill: isLiked ? C.primary : "none",
                }} 
              />
            </motion.button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {details.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-full px-3 py-1"
                style={{
                  background: C.primarySoft,
                  color: C.primary,
                  fontSize: 10.5,
                  fontWeight: 600,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Stats with icons */}
          <div className="grid grid-cols-3 gap-2 mt-4 p-3 rounded-2xl" style={{ background: C.bg }}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(232,115,74,0.15)" }}>
                <Flame size={14} style={{ color: "#E8734A" }} />
              </div>
              <div>
                <div style={{ fontSize: 10, color: C.textSoft }}>Calories</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{cal}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(31,93,55,0.15)" }}>
                <Dumbbell size={14} style={{ color: C.primary }} />
              </div>
              <div>
                <div style={{ fontSize: 10, color: C.textSoft }}>Protein</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{protein}g</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(192,192,192,0.15)" }}>
                <Clock size={14} style={{ color: C.textSoft }} />
              </div>
              <div>
                <div style={{ fontSize: 10, color: C.textSoft }}>Time</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{time}</div>
              </div>
            </div>
          </div>

          {/* AI Reasons with animated entrance */}
          <motion.div 
            className="mt-4 pt-4" 
            style={{ borderTop: `1px solid ${C.border}` }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-1.5 mb-2.5">
              <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: C.primarySoft }}>
                <Sparkles size={12} style={{ color: C.primary }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.textSoft }}>Why NYVO chose this</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {details.reasons.slice(0, 3).map((reason, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="rounded-full px-3 py-1.5"
                  style={{
                    background: C.primarySoft,
                    color: C.primary,
                    fontSize: 11,
                    fontWeight: 500,
                  }}
                >
                  {reason}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 mt-5">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onCookNow}
              className="flex-1 rounded-2xl py-3.5 text-[14px] font-bold flex items-center justify-center gap-2"
              style={{
                background: C.primary,
                color: "#fff",
                boxShadow: "0 8px 20px -10px rgba(31,93,55,0.5)",
              }}
            >
              <Utensils size={16} />
              Cook Now
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsSaved(!isSaved)}
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{
                background: isSaved ? C.primarySoft : "#fff",
                border: `1px solid ${isSaved ? C.primary : C.border}`,
              }}
            >
              <Bookmark size={18} style={{ color: isSaved ? C.primary : C.textSoft }} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{
                background: "#fff",
                border: `1px solid ${C.border}`,
              }}
            >
              <Share2 size={18} style={{ color: C.textSoft }} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function MobileNutritionSummary() {
  const goals = { calories: 2200, protein: 150, carbs: 250, fat: 70, water: 8 };
  const totals = { calories: 1650, protein: 115, carbs: 180, fat: 52, water: 6 };

  const items = [
    { label: "Calories", value: totals.calories, goal: goals.calories, unit: "kcal", color: "#E8734A", icon: Flame },
    { label: "Protein", value: totals.protein, goal: goals.protein, unit: "g", color: C.primary, icon: Dumbbell },
    { label: "Carbs", value: totals.carbs, goal: goals.carbs, unit: "g", color: "#3D6FB4", icon: Leaf },
    { label: "Fat", value: totals.fat, goal: goals.fat, unit: "g", color: "#C98A2C", icon: Award },
    { label: "Water", value: totals.water, goal: goals.water, unit: "glasses", color: "#5BA3D9", icon: Droplets },
  ];

  return (
    <div className="px-4 mt-6">
      <motion.div 
        className="rounded-3xl p-5" 
        style={{ background: "#fff", border: `1px solid ${C.border}` }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: C.primarySoft }}>
              <Award size={16} style={{ color: C.primary }} />
            </div>
            <span className="font-display" style={{ fontSize: 17, fontWeight: 800, color: C.text }}>
              Today's Nutrition
            </span>
          </div>
          <span 
            className="rounded-full px-3 py-1 font-bold"
            style={{ 
              background: C.primarySoft, 
              color: C.primary,
              fontSize: 12,
            }}
          >
            {Math.round((totals.calories / goals.calories) * 100)}%
          </span>
        </div>

        <div className="space-y-4">
          {items.map((item) => {
            const pct = Math.min(100, Math.round((item.value / item.goal) * 100));
            const Icon = item.icon;
            return (
              <div key={item.label}>
                <div className="flex items-center justify-between text-[12.5px]">
                  <div className="flex items-center gap-2">
                    <Icon size={14} style={{ color: item.color }} />
                    <span style={{ color: C.textSoft }}>{item.label}</span>
                  </div>
                  <span style={{ fontWeight: 700, color: C.text }}>
                    {item.value} / {item.goal} {item.unit}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full mt-1.5" style={{ background: "#F0F0EB" }}>
                  <motion.div
                    className="h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ background: item.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

function MobileGroceryReminder({ missing }: { missing: string[] }) {
  if (missing.length === 0) return null;

  return (
    <div className="px-4 mt-5">
      <motion.div 
        className="rounded-3xl p-5" 
        style={{ background: "#FFF6E8", border: "1px solid #FDE8D0" }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(201,138,44,0.15)" }}>
            <AlertCircle size={16} style={{ color: "#C98A2C" }} />
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>
            You're missing {missing.length} ingredient{missing.length > 1 ? "s" : ""}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {missing.map((item) => (
            <span
              key={item}
              className="rounded-full px-3 py-1.5 flex items-center gap-1.5"
              style={{ background: "#fff", border: `1px solid ${C.border}`, fontSize: 12, color: C.text }}
            >
              <span style={{ fontSize: 10, color: C.textSoft }}>•</span>
              {item}
            </span>
          ))}
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="w-full rounded-2xl py-3.5 text-[14px] font-bold flex items-center justify-center gap-2"
          style={{ background: C.primary, color: "#fff", boxShadow: "0 8px 20px -10px rgba(31,93,55,0.5)" }}
        >
          <ShoppingCart size={16} />
          Generate Grocery List
        </motion.button>
      </motion.div>
    </div>
  );
}

function MobileTimeline({ day }: { day: string }) {
  const completed = COMPLETED_MEALS[day] || [false, false, false, false];

  return (
    <div className="px-4 mt-5 pb-8">
      <motion.div 
        className="rounded-3xl p-5" 
        style={{ background: "#fff", border: `1px solid ${C.border}` }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: C.primarySoft }}>
            <CheckCircle2 size={16} style={{ color: C.primary }} />
          </div>
          <span className="font-display" style={{ fontSize: 17, fontWeight: 800, color: C.text }}>
            Today's Progress
          </span>
        </div>
        <div className="mt-3 space-y-3">
          {MEAL_SLOTS.map((slot, i) => {
            const isDone = completed[i];
            return (
              <motion.div 
                key={slot.id} 
                className="flex items-center gap-3 p-2 rounded-xl"
                style={{
                  background: isDone ? C.primarySoft : "transparent",
                }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: isDone ? C.primary : "#F5F6F1",
                    color: isDone ? "#fff" : C.textSoft,
                  }}
                >
                  {isDone ? <CheckCircle2 size={18} /> : <slot.icon size={16} />}
                </div>
                <div className="flex-1">
                  <span style={{ fontSize: 13.5, fontWeight: isDone ? 700 : 500, color: isDone ? C.primary : C.textSoft }}>
                    {slot.label}
                  </span>
                </div>
                {isDone && (
                  <span 
                    className="rounded-full px-3 py-1 text-[11px] font-bold flex items-center gap-1"
                    style={{ background: C.primarySoft, color: C.primary }}
                  >
                    <CheckCircle2 size={11} />
                    Done
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

function MobileEmptyState({ onGenerate }: { onGenerate: () => void }) {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center px-8 py-16 text-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center mb-5"
        style={{ background: C.primarySoft }}
      >
        <Utensils size={36} style={{ color: C.primary }} />
      </div>
      <h4 style={{ fontSize: 22, fontWeight: 800, color: C.text }} className="font-display">
        No meal planned
      </h4>
      <p style={{ fontSize: 14, color: C.textSoft, marginTop: 6, maxWidth: 260, lineHeight: 1.6 }}>
        Generate one with NYVO based on your preferences and what's in your pantry.
      </p>
      <motion.button
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        className="mt-6 rounded-2xl px-8 py-4 text-[15px] font-bold flex items-center gap-2"
        style={{
          background: C.primary,
          color: "#fff",
          boxShadow: "0 8px 24px -10px rgba(31,93,55,0.5)",
        }}
      >
        <Sparkles size={16} />
        Generate Meal
      </motion.button>
    </motion.div>
  );
}

// Droplets icon component
function Droplets(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Main Mobile Component                                              */
/* ------------------------------------------------------------------ */

function MobileMealPlan({ go }: { go?: (id: ScreenId) => void }) {
  const [weekOffset, setWeekOffset] = useState(0);
  const [dayIndex, setDayIndex] = useState(0);
  const [mealIndex, setMealIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Find today's index
  useEffect(() => {
    const today = new Date();
    const start = new Date(2025, 4, 19);
    const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    if (diff >= 0 && diff < 7) {
      setDayIndex(diff);
    }
  }, []);

  const handleDayChange = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDayIndex(index);
    setMealIndex(0);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleMealChange = (direction: "left" | "right") => {
    if (isAnimating) return;
    const max = 3;
    if (direction === "left" && mealIndex < max) {
      setIsAnimating(true);
      setMealIndex(mealIndex + 1);
      setTimeout(() => setIsAnimating(false), 300);
    } else if (direction === "right" && mealIndex > 0) {
      setIsAnimating(true);
      setMealIndex(mealIndex - 1);
      setTimeout(() => setIsAnimating(false), 300);
    }
  };

  const handleCookNow = () => {
    if (go) {
      go("recipes");
    }
  };

  const currentDay = DAYS[dayIndex];
  const currentMealTitle = PLAN[currentDay]?.[mealIndex] || "";
  const currentMealSlot = MEAL_SLOTS[mealIndex];
  const mealData = enrichFor(currentDay, mealIndex);
  const details = getMealDetails(currentMealTitle);

  // Collect missing ingredients for the day
  const allMissing = MEAL_SLOTS.map((_, i) => {
    const title = PLAN[currentDay]?.[i];
    return getMealDetails(title || "").missing || [];
  }).flat();
  const uniqueMissing = [...new Set(allMissing)];

  const handleGenerate = () => {
    // Placeholder for generation
  };

  return (
    <div className="md:hidden pb-6" ref={containerRef}>
      {/* Header */}
      <div className="px-4 pt-1 pb-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display" style={{ fontSize: 24, fontWeight: 800, color: C.text }}>
              Meal Plan
            </h1>
            <p style={{ fontSize: 13, color: C.textSoft, marginTop: 2 }}>
              {isToday(dayIndex) ? "Today" : FULL_DAYS[dayIndex]}, {getDateObj(dayIndex).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "#fff", border: `1px solid ${C.border}` }}
            >
              <Calendar size={18} style={{ color: C.textSoft }} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Day Selector */}
      <div className="px-4 mt-3">
        <div className="flex gap-1.5 overflow-x-auto fade-scroll pb-1 -mx-0.5 px-0.5">
          {DAYS.map((day, i) => {
            const isActive = i === dayIndex;
            const isTodayDay = isToday(i);
            return (
              <motion.button
                key={day}
                onClick={() => handleDayChange(i)}
                className="flex-shrink-0 rounded-full px-4 py-2.5 transition-all duration-200 relative"
                style={{
                  background: isActive ? C.primary : "#fff",
                  border: isActive ? "none" : `1px solid ${C.border}`,
                }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  scale: isActive ? 1.05 : 1,
                  boxShadow: isActive ? "0 4px 16px -4px rgba(31,93,55,0.4)" : "none",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? "#fff" : isTodayDay ? C.primary : C.textSoft,
                  }}
                >
                  {day}
                  {isTodayDay && (
                    <span 
                      style={{ 
                        fontSize: 7, 
                        display: "block", 
                        color: isActive ? "#fff" : C.primary, 
                        fontWeight: 700,
                        letterSpacing: 0.5,
                        marginTop: 1,
                      }}
                    >
                      TODAY
                    </span>
                  )}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="dayIndicator"
                    className="absolute inset-0 rounded-full"
                    style={{ 
                      background: C.primary,
                      zIndex: -1,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Meal Carousel */}
      <div className="mt-4">
        {currentMealTitle ? (
          <>
            <div className="relative">
              <div className="flex flex-col items-center">
                {/* Meal counter */}
                <div className="flex items-center gap-2 mb-3">
                  <span style={{ fontSize: 12, color: C.textSoft, fontWeight: 600 }}>
                    {mealIndex + 1} / {MEAL_SLOTS.length}
                  </span>
                  <div className="h-px w-6" style={{ background: C.border }} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: C.primary }}>
                    {currentMealSlot.label}
                  </span>
                </div>

                <MobileMealCard
                  key={`${currentDay}-${mealIndex}`}
                  title={currentMealTitle}
                  type={currentMealSlot.label}
                  img={mealData.img}
                  cal={mealData.cal}
                  protein={mealData.protein}
                  time={MEALS.find((m) => m.title === currentMealTitle)?.time || "25 min"}
                  onSwipe={handleMealChange}
                  index={mealIndex}
                  total={4}
                  isActive={true}
                  onCookNow={handleCookNow}
                />

                {/* Navigation arrows */}
                <div className="flex items-center gap-4 mt-4">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => mealIndex > 0 && handleMealChange("right")}
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{
                      background: mealIndex > 0 ? "#fff" : "#F5F6F1",
                      border: `1px solid ${mealIndex > 0 ? C.border : "#F0F0EB"}`,
                      opacity: mealIndex > 0 ? 1 : 0.4,
                    }}
                  >
                    <ChevronLeft size={20} style={{ color: mealIndex > 0 ? C.text : C.textSoft }} />
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => mealIndex < 3 && handleMealChange("left")}
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{
                      background: mealIndex < 3 ? "#fff" : "#F5F6F1",
                      border: `1px solid ${mealIndex < 3 ? C.border : "#F0F0EB"}`,
                      opacity: mealIndex < 3 ? 1 : 0.4,
                    }}
                  >
                    <ChevronRight size={20} style={{ color: mealIndex < 3 ? C.text : C.textSoft }} />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Nutrition Summary */}
            <MobileNutritionSummary />

            {/* Grocery Reminder */}
            <MobileGroceryReminder missing={uniqueMissing} />

            {/* Timeline */}
            <MobileTimeline day={currentDay} />
          </>
        ) : (
          <MobileEmptyState onGenerate={handleGenerate} />
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop Component — editorial / mono-label redesign                */
/* Matches reference: mono uppercase KPI cards, day-of-week tabs with  */
/* an underlined "Today", and a table grid of meal cells each carrying */
/* a photo, title, macros and a fulfillment tag (100% Stock / Miss 1   */
/* Item / Waste Opt.).                                                 */
/* ------------------------------------------------------------------ */

function KpiCard({
  label,
  value,
  unit,
  pct,
  barColor,
}: {
  label: string;
  value: string;
  unit?: string;
  pct: number;
  barColor: string;
}) {
  return (
    <div className="relative overflow-hidden p-5" style={FLAT_CARD}>
      <div
        className="absolute -right-6 -top-6 w-24 h-24 rounded-full pointer-events-none"
        style={{ background: "#F5F6F1" }}
      />
      <MonoLabel>{label}</MonoLabel>
      <div className="flex items-baseline gap-1.5 mt-2 relative z-10">
        <span className="font-display" style={{ fontSize: 30, fontWeight: 800, color: C.ink, lineHeight: 1 }}>
          {value}
        </span>
        {unit && <span style={{ fontSize: 13, fontWeight: 600, color: C.textSoft }}>{unit}</span>}
      </div>
      <div className="h-[5px] w-full rounded-full mt-4 overflow-hidden" style={{ background: "#EFEFE9" }}>
        <div
          className="h-full rounded-full"
          style={{ width: `${Math.min(100, pct)}%`, background: barColor, transition: "width 700ms ease" }}
        />
      </div>
    </div>
  );
}

function EditorialMealCell({
  title,
  img,
  cal,
  protein,
  today,
}: {
  title: string;
  img: string;
  cal: number;
  protein: number;
  today: boolean;
}) {
  const status = statusFor(title);
  const meta = STATUS_META[status];
  const StatusIcon = meta.icon;

  return (
    <div
      className="relative group cursor-pointer transition-all duration-200 h-full flex flex-col"
      style={{
        background: C.card,
        border: `1px solid ${today ? C.ink : "#E7E7E0"}`,
        borderRadius: 14,
        padding: 8,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 12px 26px -16px rgba(16,24,40,0.22)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div className="relative">
        <img src={img} alt={title} className="w-full rounded-[9px] object-cover" style={{ height: 78 }} />
        {today && (
          <span
            className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
            style={{ background: "#fff", boxShadow: "0 2px 6px rgba(16,24,40,0.18)" }}
          >
            <Sparkles size={10} style={{ color: C.primary }} />
          </span>
        )}
      </div>
      <div className="pt-2.5 px-0.5 flex-1 flex flex-col">
        <div className="leading-snug" style={{ fontSize: 12.5, fontWeight: 700, color: C.ink }}>
          {title}
        </div>
        <div className="flex items-center gap-1.5 mt-1" style={{ fontSize: 10.5, color: "#8A9188" }}>
          <span>{cal} KCAL</span>
          <span>·</span>
          <span>{protein}G P</span>
        </div>
        <div className="mt-auto pt-2">
          <span
            className="inline-flex items-center gap-1 rounded-full font-semibold"
            style={{
              fontSize: 10,
              padding: "3px 8px",
              background: `${meta.color}14`,
              color: meta.color,
            }}
          >
            <StatusIcon size={10} />
            {meta.label}
          </span>
        </div>
      </div>
    </div>
  );
}

function EmptySlotCell() {
  return (
    <div
      className="h-full flex items-center justify-center"
      style={{ border: "1px dashed #E7E7E0", borderRadius: 14, minHeight: 150 }}
    >
      <button
        className="w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-150"
        style={{ background: "#F5F6F1", color: C.textSoft }}
      >
        <Plus size={13} />
      </button>
    </div>
  );
}

function DesktopMealPlan() {
  const [changed, setChanged] = useState(false);
  const [view, setView] = useState<"week" | "list">("week");
  const [weekOffset, setWeekOffset] = useState(0);
  const [activeDayIdx, setActiveDayIdx] = useState(() => {
    const today = new Date();
    const start = new Date(2025, 4, 19);
    const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff >= 0 && diff < 7 ? diff : 2;
  });
  const [search, setSearch] = useState("");

  const weekLabel = useMemo(() => {
    const start = new Date(2025, 4, 19 + weekOffset * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    const fmt = (d: Date) => d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    return `${fmt(start)} – ${fmt(end)}, ${start.getFullYear()}`;
  }, [weekOffset]);

  const regenerate = () => {
    setChanged(true);
    window.setTimeout(() => setChanged(false), 4000);
  };

  // KPI figures — derived from the existing meal-plan seed data, kept
  // presentation-only (no new backend contract).
  const avgCalories = 2150;
  const proteinTarget = 145;
  const proteinGoal = 150;
  const avgCarbs = 210;

  return (
    <div style={{ background: C.bg }} className="hidden md:block -m-0 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
        <div>
          <h1
            className="font-display tracking-tight"
            style={{ fontSize: 34, fontWeight: 800, color: C.ink, lineHeight: 1.1 }}
          >
            Intelligent Meal Plan
          </h1>
          <p style={{ fontSize: 14, color: C.textSoft, marginTop: 6 }}>
            Week of {weekLabel.split("–")[0].trim()} — Balanced Nutrition Focus
          </p>
        </div>
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <div
            className="hidden xl:flex items-center gap-2.5 px-4"
            style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, height: 44 }}
          >
            <Search size={14} style={{ color: C.textSoft }} className="flex-shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search meals, ingredients..."
              className="outline-none text-[13px] bg-transparent w-48"
              style={{ fontFamily: "monospace" }}
            />
          </div>
          <button
            onClick={regenerate}
            className="inline-flex items-center gap-2 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
            style={{
              background: C.ink,
              color: "#fff",
              borderRadius: 999,
              padding: "11px 20px",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            <Sparkles size={14} />
            Regenerate Plan
          </button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard
          label="Daily Avg Calories"
          value={avgCalories.toLocaleString()}
          unit="kcal"
          pct={(avgCalories / 2500) * 100}
          barColor={C.ink}
        />
        <KpiCard
          label="Protein Target"
          value={`${proteinTarget}g`}
          unit={`/ ${proteinGoal}g`}
          pct={(proteinTarget / proteinGoal) * 100}
          barColor="#C98A2C"
        />
        <KpiCard
          label="Carbohydrates"
          value={avgCarbs.toString()}
          unit="g avg"
          pct={(avgCarbs / 260) * 100}
          barColor={C.primary}
        />
      </div>

      {changed && (
        <div
          className="flex items-center gap-2.5 px-4 py-3 animate-[fadeIn_0.3s_ease]"
          style={{ background: C.primarySoft, border: `1px solid #D5E7DA`, borderRadius: 14, color: C.primary }}
        >
          <Sparkles size={15} />
          <span style={{ fontSize: 13, fontWeight: 500 }}>
            Plan regenerated — Wednesday's dinner moved earlier to use spinach before it expires.
          </span>
        </div>
      )}

      {/* Toolbar: view toggle + week nav */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <ToolbarButton icon={LayoutGrid} active={view === "week"} onClick={() => setView("week")}>
            Week View
          </ToolbarButton>
          <ToolbarButton icon={List} active={view === "list"} onClick={() => setView("list")}>
            List View
          </ToolbarButton>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setWeekOffset((w) => w - 1)}
            className="w-9 h-9 rounded-[12px] flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5"
            style={{ background: C.card, border: `1px solid ${C.border}` }}
          >
            <ChevronLeft size={15} style={{ color: C.text }} />
          </button>
          <div
            className="inline-flex items-center gap-2 px-4 py-2"
            style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, fontSize: 13, fontWeight: 600, color: C.text }}
          >
            <Calendar size={13} style={{ color: C.primary }} />
            {weekLabel}
          </div>
          <button
            onClick={() => setWeekOffset((w) => w + 1)}
            className="w-9 h-9 rounded-[12px] flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5"
            style={{ background: C.card, border: `1px solid ${C.border}` }}
          >
            <ChevronRight size={15} style={{ color: C.text }} />
          </button>
        </div>
      </div>

      {view === "week" ? (
        <div style={FLAT_CARD}>
          {/* Day-of-week tabs — mono labels, underlined "Today" */}
          <div className="overflow-x-auto">
            <div style={{ minWidth: 900 }}>
              <div
                className="grid"
                style={{ gridTemplateColumns: "108px repeat(7, 1fr)", borderBottom: "1px solid #E7E7E0" }}
              >
                <div />
                {DAYS.map((d, i) => {
                  const today = i === activeDayIdx;
                  return (
                    <button
                      key={d}
                      onClick={() => setActiveDayIdx(i)}
                      className="py-4 text-center transition-colors duration-150"
                      style={{ borderLeft: i === 0 ? "none" : "1px solid #E7E7E0" }}
                    >
                      <div
                        className="uppercase tracking-widest"
                        style={{
                          fontSize: 11,
                          fontWeight: today ? 800 : 700,
                          color: today ? C.ink : "#8A9188",
                          fontFamily: "monospace",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {d}
                      </div>
                      {today ? (
                        <div
                          className="inline-block mt-1"
                          style={{ fontSize: 10.5, color: C.primary, fontWeight: 700, borderBottom: `2px solid ${C.ink}`, paddingBottom: 2 }}
                        >
                          Today
                        </div>
                      ) : (
                        <div style={{ fontSize: 10.5, color: "#8A9188", marginTop: 3 }}>
                          May {getDateLabel(i + weekOffset * 7)}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {MEAL_SLOTS.map((slot, slotIdx) => {
                const Icon = slot.icon;
                return (
                  <div
                    key={slot.id}
                    className="grid"
                    style={{
                      gridTemplateColumns: "108px repeat(7, 1fr)",
                      borderBottom: slotIdx === MEAL_SLOTS.length - 1 ? "none" : "1px solid #E7E7E0",
                    }}
                  >
                    <div className="flex flex-col items-center justify-center gap-1.5 py-4">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ background: "#F5F6F1", color: C.ink }}
                      >
                        <Icon size={14} />
                      </div>
                      <span
                        className="uppercase"
                        style={{ fontSize: 10, fontWeight: 700, color: "#8A9188", fontFamily: "monospace", letterSpacing: "0.05em" }}
                      >
                        {slot.label}
                      </span>
                    </div>
                    {DAYS.map((d, i) => {
                      const title = PLAN[d][slotIdx];
                      const { img, cal, protein } = enrichFor(d, slotIdx);
                      const today = i === activeDayIdx;
                      return (
                        <div
                          key={d + slot.id}
                          className="p-2.5"
                          style={{ borderLeft: i === 0 ? "none" : "1px solid #E7E7E0" }}
                        >
                          {title ? (
                            <EditorialMealCell title={title} img={img} cal={cal} protein={protein} today={today} />
                          ) : (
                            <EmptySlotCell />
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {DAYS.map((d, i) => (
            <div key={d} style={{ ...FLAT_CARD, padding: 16 }}>
              <div className="flex items-center justify-between mb-3">
                <span style={{ fontSize: 14.5, fontWeight: 700, color: C.ink }}>
                  {d} · May {getDateLabel(i + weekOffset * 7)}
                </span>
                {i === activeDayIdx && (
                  <span
                    className="rounded-full font-bold uppercase"
                    style={{ fontSize: 10, padding: "3px 9px", background: "#141A12", color: "#fff", fontFamily: "monospace" }}
                  >
                    Today
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {MEAL_SLOTS.map((slot, slotIdx) => {
                  const title = PLAN[d][slotIdx];
                  const { cal } = enrichFor(d, slotIdx);
                  const Icon = slot.icon;
                  const status = statusFor(title);
                  const meta = STATUS_META[status];
                  return (
                    <div
                      key={slot.id}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl"
                      style={{ background: C.bg }}
                    >
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: C.primarySoft, color: C.primary }}
                      >
                        <Icon size={12} />
                      </div>
                      <div className="min-w-0">
                        <div style={{ fontSize: 12, fontWeight: 600, color: C.text }} className="truncate">
                          {title}
                        </div>
                        <div style={{ fontSize: 10.5, color: C.textSoft }}>
                          {cal} kcal · <span style={{ color: meta.color }}>{meta.label}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5"
        style={{ background: C.primarySoft, border: "1px solid #D5E7DA", borderRadius: 18 }}
      >
        <div className="flex items-start gap-3">
          <Leaf size={17} style={{ color: C.primary }} className="flex-shrink-0 mt-0.5" />
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Why this plan?</div>
            <div style={{ fontSize: 13, color: C.textSoft, marginTop: 2, maxWidth: 460 }}>
              Balanced nutrition, high in protein, rich in fiber, and designed to fit your household's
              goals and pantry.
            </div>
          </div>
        </div>
        <button
          className="inline-flex items-center gap-1.5 flex-shrink-0 transition-transform duration-150 hover:translate-x-0.5"
          style={{ fontSize: 13, fontWeight: 700, color: C.primary }}
        >
          View Nutrition Summary
          <ChevronRightSmall size={14} />
        </button>
      </div>

      {/* Sidebar-equivalent row: three compact editorial cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div style={FLAT_CARD} className="p-5">
          <MonoLabel>This Week Overview</MonoLabel>
          <div className="divide-y divide-line mt-3">
            <StatRow icon={Home} label="Total Recipes" value="21" />
            <StatRow icon={Flame} label="Avg. Calories / Day" value="1,820 kcal" />
            <StatRow icon={Dumbbell} label="Protein / Day" value="112 g" />
            <StatRow icon={Leaf} label="Fiber / Day" value="28 g" />
          </div>
        </div>

        <div style={FLAT_CARD} className="p-5">
          <div className="flex items-center justify-between mb-4">
            <MonoLabel>Nutrition Goals</MonoLabel>
            <button style={{ fontSize: 11.5, fontWeight: 700, color: C.primary }}>Edit</button>
          </div>
          <div className="flex items-center gap-5">
            <CircleProgress
              percent={82}
              size={92}
              stroke={8}
              color={C.primary}
              trackColor="#EFEFE9"
              label={<span className="font-display" style={{ fontSize: 21, fontWeight: 800, color: C.ink }}>82%</span>}
              sublabel={<span style={{ fontSize: 9.5, color: C.textSoft, marginTop: 2 }}>On Track</span>}
            />
            <div className="space-y-2 flex-1 min-w-0">
              <GoalRow label="Calories" pct={82} />
              <GoalRow label="Protein" pct={90} />
              <GoalRow label="Fiber" pct={78} />
              <GoalRow label="Carbs" pct={70} />
            </div>
          </div>
        </div>

        <div style={FLAT_CARD} className="p-5">
          <div className="flex items-center justify-between mb-1">
            <MonoLabel>Smart Recommendations</MonoLabel>
            <button style={{ fontSize: 11.5, fontWeight: 700, color: C.primary }}>View all</button>
          </div>
          <div className="divide-y divide-line">
            <RecommendationRow
              icon={ShoppingCart}
              title="Add 5 missing items to your cart"
              sub="$23.45 est."
            />
            <RecommendationRow icon={Dumbbell} title="Boost your protein intake with these swaps" />
            <RecommendationRow icon={CalendarClock} title="Prep ahead: 3 meals can be meal-prepped this week" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Helper components (shared)                                         */
/* ------------------------------------------------------------------ */

function ToolbarButton({
  children,
  icon: Icon,
  active,
  onClick,
  primary,
}: {
  children: React.ReactNode;
  icon?: typeof Calendar;
  active?: boolean;
  primary?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 whitespace-nowrap transition-all duration-150 active:scale-[0.98]"
      style={{
        borderRadius: 14,
        padding: "9px 16px",
        fontSize: 13.5,
        fontWeight: 600,
        border: `1px solid ${active ? C.primary : C.border}`,
        background: primary ? C.primary : active ? C.primarySoft : C.card,
        color: primary ? "#fff" : active ? C.primary : C.text,
        boxShadow: primary ? "0 6px 16px -8px rgba(31,93,55,0.5)" : "0 1px 2px rgba(16,24,40,0.03)",
      }}
      onMouseEnter={(e) => {
        if (!primary) e.currentTarget.style.boxShadow = "0 6px 16px -10px rgba(16,24,40,0.18)";
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = primary ? "0 6px 16px -8px rgba(31,93,55,0.5)" : "0 1px 2px rgba(16,24,40,0.03)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {Icon && <Icon size={14.5} />}
      {children}
    </button>
  );
}

function StatRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Flame;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: "#F5F6F1", color: C.ink }}
        >
          <Icon size={14} />
        </div>
        <span style={{ fontSize: 13, color: C.textSoft, fontWeight: 500 }}>{label}</span>
      </div>
      <span style={{ fontSize: 15, fontWeight: 800, color: C.ink }} className="font-display">
        {value}
      </span>
    </div>
  );
}

function GoalRow({ label, pct }: { label: string; pct: number }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-1.5" style={{ fontSize: 12.5, color: C.text }}>
        <CheckCircle2 size={12} style={{ color: C.primary }} />
        {label}
      </span>
      <span style={{ fontSize: 12.5, fontWeight: 700, color: C.text }}>{pct}%</span>
    </div>
  );
}

function RecommendationRow({
  icon: Icon,
  title,
  sub,
}: {
  icon: typeof ShoppingCart;
  title: string;
  sub?: string;
}) {
  return (
    <button
      className="w-full flex items-center gap-3 py-2.5 px-1 -mx-1 rounded-xl transition-all duration-150 text-left group"
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "#FAFAF8";
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: "#F5F6F1", color: C.ink }}
      >
        <Icon size={14} />
      </div>
      <div className="min-w-0 flex-1">
        <div style={{ fontSize: 12.5, fontWeight: 600, color: C.text, lineHeight: 1.3 }}>{title}</div>
        {sub && <div style={{ fontSize: 11.5, color: C.textSoft, marginTop: 1 }}>{sub}</div>}
      </div>
      <ChevronRightSmall
        size={14}
        style={{ color: C.textSoft }}
        className="flex-shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
      />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Main export                                                       */
/* ------------------------------------------------------------------ */

export default function Meals({ go }: { go?: (id: ScreenId) => void }) {
  return (
    <>
      <MobileMealPlan go={go} />
      <DesktopMealPlan />
    </>
  );
}