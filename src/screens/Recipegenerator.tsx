// src/screens/Recipegenerator.tsx
import { useRef, useState } from "react";
import {
  Bell,
  Bookmark,
  Play,
  Clock,
  Users,
  Beef,
  Star,
  ChefHat,
  Repeat,
  Minus,
  Plus,
  ShoppingCart,
  LayoutList,
  ListChecks,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Sun,
  Sunrise,
  Moon,
  Apple,
  Sparkles,
  Bot,
  CheckCircle2,
  Circle,
  MoreHorizontal,
  Mic,
} from "lucide-react";
import { FEATURED_RECIPE } from "../data/recipe";
import { MEALS } from "../data";

/* ------------------------------------------------------------------ */
/* Design tokens                                                      */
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

const FILTER_PILLS = ["High Protein", "Low Carb", "Vegetarian", "Nigerian", "Indian", "Asian", "Italian"];

/* Full-bleed background clip for the hero — plays muted + looped,
   Netflix-style, behind the title/stats/buttons. Leave blank ("") to
   fall back to the static image with no video controls shown. */
const HERO_VIDEO_SRC = "/videos/16148793_3840_2160_24fps.mp4";

/* Today's plan timeline — reuses existing MEALS seed data so nothing new
   is invented; the featured recipe below is slotted in as "Lunch". */
const TODAY_PLAN = [
  { slot: "Breakfast", icon: Sunrise, title: MEALS[2].title, done: true },
  { slot: "Lunch", icon: Sun, title: FEATURED_RECIPE.title, done: false, active: true },
  { slot: "Dinner", icon: Moon, title: MEALS[1].title, done: false },
  { slot: "Snack", icon: Apple, title: MEALS[3].title, done: false },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                              */
/* ------------------------------------------------------------------ */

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

function ActionButton({
  children,
  icon: Icon,
  primary,
  light,
  onClick,
  className,
}: {
  children: React.ReactNode;
  icon?: typeof ChefHat;
  primary?: boolean;
  light?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-150 active:scale-[0.98] ${className || ""}`}
      style={{
        borderRadius: 15,
        padding: "13px 20px",
        fontSize: 14,
        fontWeight: 700,
        border: `1px solid ${primary ? C.primary : light ? "rgba(255,255,255,0.5)" : C.border}`,
        background: primary ? C.primary : light ? "rgba(255,255,255,0.12)" : C.card,
        color: primary ? "#fff" : light ? "#fff" : C.text,
        backdropFilter: light && !primary ? "blur(4px)" : undefined,
        boxShadow: primary ? "0 8px 20px -10px rgba(31,93,55,0.55)" : "0 1px 2px rgba(16,24,40,0.03)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.02)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      {Icon && <Icon size={15} />}
      {children}
    </button>
  );
}

function StatBlock({
  icon: Icon,
  label,
  value,
  light,
  compact,
}: {
  icon: typeof Clock;
  label: string;
  value: React.ReactNode;
  light?: boolean;
  compact?: boolean;
}) {
  const isCompact = compact || false;
  return (
    <div className={`flex items-center gap-2 ${isCompact ? "gap-1.5" : "gap-2.5"}`}>
      <div
        className={`rounded-full flex items-center justify-center flex-shrink-0 ${isCompact ? "w-7 h-7" : "w-9 h-9"}`}
        style={{
          background: light ? "rgba(255,255,255,0.16)" : C.primarySoft,
          color: light ? "#fff" : C.primary,
        }}
      >
        <Icon size={isCompact ? 13 : 15} />
      </div>
      <div>
        <div style={{ fontSize: isCompact ? 12 : 13.5, fontWeight: 700, color: light ? "#fff" : C.text, lineHeight: 1.2 }}>
          {value}
        </div>
        <div style={{ fontSize: isCompact ? 9 : 11, color: light ? "rgba(255,255,255,0.7)" : C.textSoft }}>{label}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main screen                                                        */
/* ------------------------------------------------------------------ */

export default function RecipeGenerator() {
  const r = FEATURED_RECIPE;

  const [servings, setServings] = useState(r.facts.servings);
  const [generating, setGenerating] = useState(false);
  const [stepsTab, setStepsTab] = useState<"steps" | "list">("steps");
  const [activeStep, setActiveStep] = useState(0);
  const [cookingMode, setCookingMode] = useState(true);
  const [checked, setChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(r.ingredients.map((i) => [i.id, i.inPantry]))
  );
  const [activePill, setActivePill] = useState<string | null>(null);
  const [dayOffset, setDayOffset] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleVideo = () => {
    if (!HERO_VIDEO_SRC) return;
    const v = videoRef.current;
    if (!v) return;
    if (videoPlaying) {
      v.pause();
    } else {
      v.play();
    }
  };

  const scale = servings / r.facts.servings;
  const scaledQty = (qty: string) => {
    const match = qty.match(/^([\d.\/\s]+)(.*)$/);
    if (!match) return qty;
    const [, numPart, rest] = match;
    const num = numPart.includes("/")
      ? numPart.split("/").reduce((acc: number, part: string, i: number) => (i === 0 ? Number(part) : acc / Number(part)), 0)
      : parseFloat(numPart);
    if (isNaN(num)) return qty;
    const scaled = num * scale;
    const rounded = Math.round(scaled * 100) / 100;
    return `${rounded % 1 === 0 ? rounded : rounded.toFixed(2)}${rest}`;
  };

  const runRegenerate = (pill?: string) => {
    setActivePill(pill ?? null);
    setGenerating(true);
    window.setTimeout(() => setGenerating(false), 1200);
  };

  const toggleIngredient = (id: string) => setChecked((c) => ({ ...c, [id]: !c[id] }));

  // Grouped ingredients — "For the Chicken" / "For the Bowl" split preserved
  // from the original data by simple index heuristic (first 4 = protein/marinade).
  const groupA = r.ingredients.slice(0, 4);
  const groupB = r.ingredients.slice(4);

  return (
    <div style={{ background: C.bg }}>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 items-start">
        {/* ============================== CENTER ============================== */}
        <div className="space-y-5 min-w-0">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1
                className="font-display tracking-tight"
                style={{ fontSize: "clamp(24px, 4vw, 32px)", fontWeight: 800, color: C.text, lineHeight: 1.1 }}
              >
                Recipe Generator
              </h1>
              <p style={{ fontSize: "clamp(12px, 1.5vw, 14px)", color: C.textSoft, marginTop: 5, maxWidth: 460 }}>
                NYVO created this recipe using your meal plan and pantry ingredients.
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                className="w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center relative transition-all duration-150 hover:-translate-y-0.5"
                style={{ background: C.card, border: `1px solid ${C.border}` }}
              >
                <Bell size={15} style={{ color: C.text }} />
                <span
                  className="absolute top-2 right-2.5 w-2 h-2 rounded-full"
                  style={{ background: C.primary, boxShadow: "0 0 0 2px #fff" }}
                />
              </button>
              <button
                className="w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5"
                style={{ background: C.card, border: `1px solid ${C.border}` }}
              >
                <Bookmark size={15} style={{ color: C.text }} />
              </button>
            </div>
          </div>

          {/* Hero — full-bleed video background, Netflix-style */}
          <div
            className="relative overflow-hidden w-full"
            style={{
              borderRadius: 22,
              border: `1px solid ${C.border}`,
              boxShadow: "0 1px 2px rgba(16,24,40,0.03), 0 24px 56px -32px rgba(16,24,40,0.12)",
              aspectRatio: "16 / 10",
              height: "clamp(280px, 46vw, 520px)",
              background: C.primarySoft,
            }}
          >
            {/* Background media */}
            <div className="absolute inset-0">
              {HERO_VIDEO_SRC ? (
                <video
                  ref={videoRef}
                  src={HERO_VIDEO_SRC}
                  poster={r.img}
                  muted
                  loop
                  playsInline
                  autoPlay
                  onPlay={() => setVideoPlaying(true)}
                  onPause={() => setVideoPlaying(false)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={r.img}
                  alt={r.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              )}
              {/* Scrim so white text stays readable over any footage */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.55) 30%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.05) 70%, rgba(0,0,0,0.35) 100%), linear-gradient(0deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%)",
                }}
              />
            </div>

            {/* Top-right controls */}
            <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
              {HERO_VIDEO_SRC && (
                <button
                  onClick={toggleVideo}
                  className="w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center transition-all duration-150 hover:scale-105"
                  style={{ background: "rgba(255,255,255,0.9)", color: C.text }}
                >
                  {videoPlaying ? (
                    <span style={{ width: 12, height: 12, display: "flex", gap: 3 }}>
                      <span style={{ width: 4, height: 12, background: C.text, borderRadius: 1 }} />
                      <span style={{ width: 4, height: 12, background: C.text, borderRadius: 1 }} />
                    </span>
                  ) : (
                    <Play size={14} fill={C.text} />
                  )}
                </button>
              )}
              <button
                className="w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center transition-all duration-150 hover:scale-105"
                style={{ background: "rgba(255,255,255,0.9)", color: C.text }}
              >
                <MoreHorizontal size={14} />
              </button>
            </div>

            {/* Foreground content */}
            <div className="relative z-10 h-full p-4 sm:p-5 md:p-10 flex flex-col justify-end">
              <span
                className="inline-flex items-center gap-1.5 self-start rounded-full font-semibold"
                style={{ background: "rgba(255,255,255,0.92)", color: C.primary, fontSize: "clamp(10px, 1.2vw, 12px)", padding: "4px 10px md:6px 12px" }}
              >
                <Calendar size={12} />
                From Your Meal Plan
              </span>
              <div style={{ fontSize: "clamp(11px, 1.2vw, 12.5px)", color: "rgba(255,255,255,0.75)", marginTop: 10, fontWeight: 600 }}>
                Today · Lunch
              </div>
              <h2
                className="font-display tracking-tight"
                style={{
                  fontSize: "clamp(20px, 3.5vw, 40px)",
                  fontWeight: 800,
                  color: "#fff",
                  lineHeight: 1.1,
                  marginTop: 2,
                  maxWidth: 560,
                }}
              >
                {r.title}
              </h2>
              <p
                className="hidden sm:block"
                style={{ fontSize: "clamp(12px, 1.4vw, 14.5px)", color: "rgba(255,255,255,0.85)", marginTop: 8, lineHeight: 1.6, maxWidth: 420 }}
              >
                Juicy garlic chicken, fluffy rice and veggies tossed in a savory sauce. Balanced,
                satisfying, and high in protein.
              </p>

              {/* Stats - responsive grid for mobile */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-x-3 gap-y-2 sm:gap-x-4 sm:gap-y-3 mt-3 sm:mt-5">
                <StatBlock icon={Clock} label="Total Time" value={r.facts.time} light compact />
                <StatBlock icon={Users} label="Serves" value={servings} light compact />
                <StatBlock icon={Beef} label="per serving" value={`High Protein · ${r.facts.protein}g`} light compact />
                <StatBlock
                  icon={Star}
                  label="Ratings"
                  value={
                    <span className="flex items-center gap-1 text-sm">
                      4.8 <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 500, fontSize: 11 }}>(1.2k)</span>
                    </span>
                  }
                  light
                  compact
                />
              </div>

              {/* Action buttons - responsive */}
              <div className="flex flex-wrap gap-2 mt-4 sm:mt-7">
                <ActionButton icon={ChefHat} primary className="flex-1 sm:flex-initial">
                  Start Cooking
                </ActionButton>
                <ActionButton icon={Users} onClick={() => {}} light className="flex-1 sm:flex-initial">
                  Adjust
                </ActionButton>
                <ActionButton icon={Repeat} onClick={() => runRegenerate()} light className="flex-1 sm:flex-initial">
                  Swap
                </ActionButton>
              </div>
            </div>
          </div>

          {/* Two-column: Ingredients + Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
            {/* Ingredients */}
            <div
              className="p-4 md:p-6"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 20,
                boxShadow: "0 1px 2px rgba(16,24,40,0.03)",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-display" style={{ fontSize: "clamp(17px, 2vw, 19px)", fontWeight: 700, color: C.text }}>
                  Ingredients
                </span>
                <div
                  className="flex items-center gap-1 px-1.5 py-1"
                  style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 12 }}
                >
                  <button
                    onClick={() => setServings((s) => Math.max(1, s - 1))}
                    className="w-7 h-7 rounded-[8px] flex items-center justify-center transition-colors duration-150"
                    style={{ color: C.text }}
                  >
                    <Minus size={13} />
                  </button>
                  <span style={{ fontSize: "clamp(11px, 1.2vw, 12.5px)", fontWeight: 700, color: C.text, minWidth: 60, textAlign: "center" }}>
                    {servings}
                  </span>
                  <button
                    onClick={() => setServings((s) => s + 1)}
                    className="w-7 h-7 rounded-[8px] flex items-center justify-center transition-colors duration-150"
                    style={{ color: C.text }}
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 mb-4">
                <div style={{ fontSize: "clamp(11px, 1.1vw, 12px)", fontWeight: 700, color: C.textSoft, textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
                  For the Chicken
                </div>
                {groupA.map((ing) => (
                  <button
                    key={ing.id}
                    onClick={() => toggleIngredient(ing.id)}
                    className="w-full flex items-center justify-between py-2 -mx-1 px-1 rounded-lg transition-colors duration-150 text-left group"
                  >
                    <span className="flex items-center gap-2.5">
                      {checked[ing.id] ? (
                        <CheckCircle2
                          size={17}
                          style={{ color: C.primary }}
                          className="transition-transform duration-150 group-active:scale-90 flex-shrink-0"
                        />
                      ) : (
                        <Circle size={17} style={{ color: C.textSoft }} className="transition-transform duration-150 group-active:scale-90 flex-shrink-0" />
                      )}
                      <span
                        style={{
                          fontSize: "clamp(12px, 1.3vw, 13.5px)",
                          color: checked[ing.id] ? C.textSoft : C.text,
                          textDecoration: checked[ing.id] ? "line-through" : "none",
                        }}
                      >
                        {ing.name}
                      </span>
                    </span>
                    <span style={{ fontSize: "clamp(11px, 1.2vw, 13px)", color: C.textSoft, fontWeight: 500, flexShrink: 0, marginLeft: 8 }}>
                      {scaledQty(ing.qty)}
                    </span>
                  </button>
                ))}
              </div>

              <div className="space-y-1.5">
                <div style={{ fontSize: "clamp(11px, 1.1vw, 12px)", fontWeight: 700, color: C.textSoft, textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
                  For the Bowl
                </div>
                {groupB.map((ing) => (
                  <button
                    key={ing.id}
                    onClick={() => toggleIngredient(ing.id)}
                    className="w-full flex items-center justify-between py-2 -mx-1 px-1 rounded-lg transition-colors duration-150 text-left group"
                  >
                    <span className="flex items-center gap-2.5">
                      {checked[ing.id] ? (
                        <CheckCircle2 size={17} style={{ color: C.primary }} className="transition-transform duration-150 group-active:scale-90 flex-shrink-0" />
                      ) : (
                        <Circle size={17} style={{ color: C.textSoft }} className="transition-transform duration-150 group-active:scale-90 flex-shrink-0" />
                      )}
                      <span
                        style={{
                          fontSize: "clamp(12px, 1.3vw, 13.5px)",
                          color: checked[ing.id] ? C.textSoft : C.text,
                          textDecoration: checked[ing.id] ? "line-through" : "none",
                        }}
                      >
                        {ing.name}
                        {ing.substitute && (
                          <span style={{ color: C.textSoft, fontSize: "clamp(10px, 1vw, 12px)" }}> (sub: {ing.substitute})</span>
                        )}
                      </span>
                    </span>
                    <span style={{ fontSize: "clamp(11px, 1.2vw, 13px)", color: C.textSoft, fontWeight: 500, flexShrink: 0, marginLeft: 8 }}>
                      {scaledQty(ing.qty)}
                    </span>
                  </button>
                ))}
              </div>

              <button
                className="w-full flex items-center justify-center gap-2 mt-5 transition-all duration-150 hover:scale-[1.01] active:scale-[0.99]"
                style={{
                  background: C.bg,
                  border: `1px solid ${C.border}`,
                  borderRadius: 14,
                  padding: "12px 16px",
                  fontSize: "clamp(12px, 1.3vw, 13.5px)",
                  fontWeight: 700,
                  color: C.text,
                }}
              >
                <ShoppingCart size={15} style={{ color: C.primary }} />
                Add missing items to grocery list
              </button>
            </div>

            {/* Steps */}
            <div
              className="p-4 md:p-6"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 20,
                boxShadow: "0 1px 2px rgba(16,24,40,0.03)",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-display" style={{ fontSize: "clamp(17px, 2vw, 19px)", fontWeight: 700, color: C.text }}>
                  Step-by-Step
                </span>
                <div className="flex items-center gap-1 p-1" style={{ background: C.bg, borderRadius: 12 }}>
                  <button
                    onClick={() => setStepsTab("steps")}
                    className="inline-flex items-center gap-1.5 rounded-[9px] transition-all duration-150"
                    style={{
                      padding: "5px 10px",
                      fontSize: "clamp(10px, 1.1vw, 12.5px)",
                      fontWeight: 700,
                      background: stepsTab === "steps" ? C.primary : "transparent",
                      color: stepsTab === "steps" ? "#fff" : C.textSoft,
                    }}
                  >
                    <ListChecks size={12} />
                    Steps
                  </button>
                  <button
                    onClick={() => setStepsTab("list")}
                    className="inline-flex items-center gap-1.5 rounded-[9px] transition-all duration-150"
                    style={{
                      padding: "5px 10px",
                      fontSize: "clamp(10px, 1.1vw, 12.5px)",
                      fontWeight: 700,
                      background: stepsTab === "list" ? C.primary : "transparent",
                      color: stepsTab === "list" ? "#fff" : C.textSoft,
                    }}
                  >
                    <LayoutList size={12} />
                    List
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {r.steps.map((s, i) => {
                  const active = activeStep === i;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setActiveStep(i)}
                      className="w-full flex items-start gap-3 text-left transition-all duration-200"
                    >
                      {stepsTab === "steps" && (
                        <div className="relative flex-shrink-0">
                          <img
                            src={s.img ?? r.img}
                            alt={s.title}
                            className="rounded-2xl object-cover"
                            style={{
                              width: "clamp(64px, 8vw, 92px)",
                              height: "clamp(64px, 8vw, 92px)",
                              background: C.bg,
                              border: active ? `2px solid ${C.primary}` : "2px solid transparent",
                            }}
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
                            }}
                          />
                          <span
                            className="absolute -top-2 -left-2 w-6 h-6 rounded-full flex items-center justify-center font-bold"
                            style={{
                              background: C.primary,
                              color: "#fff",
                              fontSize: "clamp(10px, 1.1vw, 12.5px)",
                              boxShadow: "0 2px 6px rgba(31,93,55,0.4)",
                            }}
                          >
                            {s.step}
                          </span>
                        </div>
                      )}
                      <div className="min-w-0 flex-1 pt-0.5">
                        <div className="flex items-start justify-between gap-2">
                          <span style={{ fontSize: "clamp(13px, 1.4vw, 15px)", fontWeight: 700, color: C.text }}>
                            {s.title}
                          </span>
                          <span
                            className="flex-shrink-0 rounded-full font-semibold"
                            style={{ background: C.bg, color: C.textSoft, fontSize: "clamp(9px, 1vw, 11px)", padding: "2px 8px" }}
                          >
                            {s.time}
                          </span>
                        </div>
                        <p style={{ fontSize: "clamp(11px, 1.2vw, 13px)", color: C.textSoft, lineHeight: 1.55, marginTop: 3 }}>
                          Uses {s.usesIngredients.join(", ")}
                          {s.tip ? `. ${s.tip}` : "."}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                className="flex items-center justify-between gap-4 mt-5 p-3 md:p-4"
                style={{ background: C.bg, borderRadius: 16 }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "#fff", color: C.primary }}
                  >
                    <ChefHat size={14} />
                  </div>
                  <div className="min-w-0">
                    <div style={{ fontSize: "clamp(12px, 1.3vw, 13px)", fontWeight: 700, color: C.text }}>Cooking Mode</div>
                    <div style={{ fontSize: "clamp(10px, 1vw, 11.5px)", color: C.textSoft }}>Step-by-step guidance with timers.</div>
                  </div>
                </div>
                <button
                  onClick={() => setCookingMode((v) => !v)}
                  className="flex-shrink-0 relative transition-colors duration-200"
                  style={{ width: 40, height: 24, borderRadius: 999, background: cookingMode ? C.primary : "#D9DAD4" }}
                >
                  <span
                    className="absolute top-[2px] rounded-full bg-white transition-all duration-200"
                    style={{ width: 18, height: 18, left: cookingMode ? 19 : 2 }}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ============================== RIGHT SIDEBAR ============================== */}
        <div className="hidden xl:block space-y-5">
          {/* Today's Meal Plan */}
          <SidebarCard>
            <div className="flex items-center justify-between mb-3.5">
              <span className="font-display" style={{ fontSize: 15.5, fontWeight: 700, color: C.text }}>
                Your Meal Plan
              </span>
              <button style={{ fontSize: 12.5, fontWeight: 600, color: C.primary }}>View Plan</button>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => setDayOffset((d) => d - 1)}
                className="w-8 h-8 rounded-[10px] flex items-center justify-center flex-shrink-0 transition-all duration-150 hover:-translate-y-0.5"
                style={{ background: C.bg, border: `1px solid ${C.border}` }}
              >
                <ChevronLeft size={13} style={{ color: C.text }} />
              </button>
              <div
                className="flex-1 flex items-center justify-center gap-1.5 py-2"
                style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 12, fontSize: 12.5, fontWeight: 700, color: C.text }}
              >
                <Calendar size={12} style={{ color: C.primary }} />
                {dayOffset === 0 ? "Today, May 19" : `May ${19 + dayOffset}`}
              </div>
              <button
                onClick={() => setDayOffset((d) => d + 1)}
                className="w-8 h-8 rounded-[10px] flex items-center justify-center flex-shrink-0 transition-all duration-150 hover:-translate-y-0.5"
                style={{ background: C.bg, border: `1px solid ${C.border}` }}
              >
                <ChevronRight size={13} style={{ color: C.text }} />
              </button>
            </div>

            <div className="space-y-1">
              {TODAY_PLAN.map((m) => (
                <div
                  key={m.slot}
                  className="flex items-center gap-3 p-2.5 rounded-2xl transition-colors duration-150"
                  style={{ background: m.active ? C.primarySoft : "transparent" }}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: m.active ? C.primary : C.bg, color: m.active ? "#fff" : C.textSoft }}
                  >
                    <m.icon size={14} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div style={{ fontSize: 12, fontWeight: 600, color: C.textSoft }}>{m.slot}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.text }} className="truncate">
                      {m.title}
                    </div>
                  </div>
                  {m.done ? (
                    <CheckCircle2 size={17} style={{ color: C.primary }} className="flex-shrink-0" />
                  ) : (
                    <Circle size={17} style={{ color: C.textSoft }} className="flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>

            <button
              className="w-full flex items-center justify-between mt-4 pt-4 transition-colors duration-150"
              style={{ borderTop: `1px solid ${C.border}`, fontSize: 13, fontWeight: 700, color: C.text }}
            >
              Prepare Next Meal
              <span className="flex items-center gap-1" style={{ color: C.primary }}>
                Dinner
                <ChevronRight size={14} />
              </span>
            </button>
          </SidebarCard>

          {/* Need a Change */}
          <SidebarCard>
            <div className="font-display mb-1" style={{ fontSize: 15.5, fontWeight: 700, color: C.text }}>
              Need a Change?
            </div>
            <p style={{ fontSize: 12.5, color: C.textSoft, marginBottom: 12 }}>
              Regenerate this meal with a different style.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {FILTER_PILLS.map((f) => {
                const active = activePill === f;
                return (
                  <button
                    key={f}
                    onClick={() => runRegenerate(f)}
                    className="rounded-full transition-all duration-150"
                    style={{
                      padding: "7px 13px",
                      fontSize: 12,
                      fontWeight: 600,
                      border: `1px solid ${active ? C.primary : C.border}`,
                      background: active ? C.primarySoft : C.card,
                      color: active ? C.primary : C.text,
                    }}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => runRegenerate()}
              disabled={generating}
              className="w-full flex items-center justify-center gap-2 transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: C.primary,
                color: "#fff",
                borderRadius: 14,
                padding: "12px 16px",
                fontSize: 13.5,
                fontWeight: 700,
                opacity: generating ? 0.75 : 1,
              }}
            >
              <Sparkles size={15} className={generating ? "animate-pulse" : ""} />
              {generating ? "Regenerating..." : "Surprise Me"}
            </button>
          </SidebarCard>

          {/* Smart Tips */}
          <SidebarCard>
            <div className="flex items-center gap-2 mb-3.5">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: C.primarySoft, color: C.primary }}
              >
                <Bot size={15} />
              </div>
              <span className="font-display" style={{ fontSize: 15.5, fontWeight: 700, color: C.text }}>
                Smart Tips from NYVO
              </span>
            </div>
            <div className="space-y-2.5">
              {[
                "Add a squeeze of lemon for extra flavor.",
                "Leftovers can be stored in the fridge for up to 3 days.",
                "Pair with a light cucumber salad for added freshness.",
              ].map((tip, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-[7px]"
                    style={{ background: C.primary }}
                  />
                  <span style={{ fontSize: 13, color: C.text, lineHeight: 1.5 }}>{tip}</span>
                </div>
              ))}
            </div>
          </SidebarCard>

          {/* Save for Later */}
          <button
            className="w-full flex items-center justify-between p-5 text-left transition-all duration-150 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(155deg, #EAF3EC 0%, #FFFFFF 70%)",
              border: "1px solid #D5E7DA",
              borderRadius: 20,
            }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "#fff", color: C.primary }}
              >
                <Bookmark size={16} />
              </div>
              <div className="min-w-0">
                <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, color: C.text }}>
                  Save for Later
                </div>
                <div style={{ fontSize: 12, color: C.textSoft }}>Save this recipe to your favorites.</div>
              </div>
            </div>
            <ChevronRight size={16} style={{ color: C.textSoft }} className="flex-shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}