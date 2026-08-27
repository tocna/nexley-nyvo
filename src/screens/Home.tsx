// src/screens/Home.tsx
import { Bell, Flame, Leaf, Droplets, Target, Sparkles, ChevronRight, Clock, Heart, Check, Circle, ShoppingBag, Package, Utensils, MoreHorizontal, AlertTriangle, Droplet, Search as SearchIcon, PenLine } from "lucide-react";
import CircleProgress from "../components/nutrition/CircleProgress";
import MobileHeader from "../components/MobileHeader";
import { MobileStatBarCard, MobileGoalRingCard } from "../components/MobileStatCard";
import { MEALS, PANTRY_ITEMS } from "../data";
import { GOALS, TOTALS } from "../data/nutrition";
import type { ScreenId } from "../types";
import { Search } from "lucide-react";

interface Props {
  name: string;
  go: (id: ScreenId) => void;
}

/* ============================================================
   MOBILE HOME — COMPLETE REDESIGN
   ============================================================ */

// src/screens/Home.tsx - Updated MobileHome component only
// Replace the MobileHome component with this version

function MobileHome({ name, go }: Props) {
  const firstName = name.split(" ")[0];
  const featuredMeal = MEALS[0];
  const nextMeal = MEALS[1];
  
  // Nutrition data
  const calPct = Math.min(100, Math.round((TOTALS.calories / GOALS.calories) * 100));
  const proteinPct = Math.min(100, Math.round((TOTALS.protein / GOALS.protein) * 100));
  const waterPct = Math.min(100, Math.round((TOTALS.water / GOALS.water) * 100));
  
  // Daily goal percentage (overall progress)
  const dailyGoalPct = Math.round((TOTALS.calories / GOALS.calories) * 100);
  
  // Today's meal plan (simplified)
  const todayPlan = [
    { label: "Breakfast", meal: MEALS[2], done: true },
    { label: "Lunch", meal: MEALS[1], done: false, current: true },
    { label: "Dinner", meal: MEALS[0], done: false },
  ];
  
  // Pantry preview
  const pantryPreview = PANTRY_ITEMS.slice(0, 6);
  const missingItems = ["Soy sauce", "Parmesan"];
  
  // Grocery items
  const groceryItems = ["Chicken", "Quinoa", "Spinach", "Yogurt", "Bell Peppers"];

  return (
    <div className="md:hidden">
      {/* ===== HEADER ===== */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-7 w-auto">
              <img 
                src="/src/assets/nexley-logo.png" 
                alt="NEXLEY" 
                className="h-7 w-auto object-contain"
                onError={(e) => {
                  const el = e.currentTarget;
                  el.style.display = 'none';
                  el.parentElement!.innerHTML = '<span style="font-size:20px;font-weight:800;color:#1F5C2E;letter-spacing:-0.02em;">NEXLEY</span>';
                }}
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              aria-label="Notifications"
              className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-[#F0F0EB]"
              style={{ background: "transparent", border: "none" }}
            >
              <Bell size={18} style={{ color: "#4B564A" }} strokeWidth={1.5} />
            </button>
            <button 
              aria-label="Profile"
              className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors hover:bg-[#F0F0EB]"
              style={{ borderColor: "#E7E7E0" }}
            >
              <span style={{ fontSize: 12, fontWeight: 600, color: "#4B564A" }}>
                {firstName.slice(0, 2).toUpperCase()}
              </span>
            </button>
          </div>
        </div>
        
        <div className="mt-5">
          <h1 className="font-display text-[26px] font-extrabold leading-tight" style={{ color: "#141A12", letterSpacing: "-0.02em" }}>
            Good morning, {firstName}.
          </h1>
          <p className="text-[13px] mt-1" style={{ color: "#4B564A", fontWeight: 400 }}>
            Here's what's worth knowing today.
          </p>
        </div>
      </div>

      {/* ===== TODAY'S OVERVIEW ===== */}
      <div className="px-5 mt-5">
        <div 
          className="rounded-2xl p-5 cursor-pointer transition-all active:scale-[0.99]"
          style={{ 
            background: "#FFFFFF",
            border: "1px solid #F0F0EB",
            boxShadow: "0 2px 12px -8px rgba(20,26,18,0.06)"
          }}
          onClick={() => go("nutrition")}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ color: "#4B564A" }}>
                Today
              </span>
              <span className="text-[11px]" style={{ color: "#4B564A" }}>
                {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold" style={{ color: "#1F5C2E" }}>
                {dailyGoalPct}%
              </span>
              {/* Small daily goal ring */}
              <div className="relative" style={{ width: 32, height: 32 }}>
                <svg width={32} height={32} viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="13" fill="none" stroke="#F0F0EB" strokeWidth={3} />
                  <circle
                    cx="16"
                    cy="16"
                    r="13"
                    fill="none"
                    stroke="#1F5C2E"
                    strokeWidth={3}
                    strokeDasharray={2 * Math.PI * 13}
                    strokeDashoffset={2 * Math.PI * 13 * (1 - dailyGoalPct / 100)}
                    strokeLinecap="round"
                    transform="rotate(-90 16 16)"
                  />
                </svg>
              </div>
            </div>
          </div>
          
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="font-display text-[32px] font-extrabold leading-none" style={{ color: "#141A12" }}>
              {TOTALS.calories.toLocaleString()}
            </span>
            <span className="text-[15px] font-medium" style={{ color: "#4B564A" }}>
              / {GOALS.calories.toLocaleString()} kcal
            </span>
          </div>
          
          <div className="mt-2.5 h-1.5 w-full rounded-full overflow-hidden" style={{ background: "#F0F0EB" }}>
            <div 
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${calPct}%`, background: "#1F5C2E" }}
            />
          </div>
          
          <div className="mt-4 flex items-center justify-between text-[13px]">
            <div className="flex items-center gap-4">
              <span style={{ color: "#141A12" }}>
                Protein <span className="font-semibold">{TOTALS.protein}g</span>
                <span style={{ color: "#4B564A" }}> / {GOALS.protein}g</span>
              </span>
              <span style={{ color: "#141A12" }}>
                Water <span className="font-semibold">{TOTALS.water}L</span>
                <span style={{ color: "#4B564A" }}> / {GOALS.water}L</span>
              </span>
            </div>
            <span className="flex items-center gap-0.5 text-[12px] font-semibold" style={{ color: "#1F5C2E" }}>
              View nutrition
              <ChevronRight size={13} />
            </span>
          </div>
        </div>
      </div>

      {/* ===== NYVO RECOMMENDATION ===== */}
      <div className="px-5 mt-6">
        <div className="flex items-center gap-2 mb-2.5">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#1F5C2E" }} />
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ color: "#1F5C2E" }}>
            NYVO Insight
          </span>
        </div>
        
        <div 
          className="rounded-2xl overflow-hidden cursor-pointer transition-all active:scale-[0.99]"
          style={{ 
            background: "#FFFFFF",
            border: "1px solid #F0F0EB",
            boxShadow: "0 2px 12px -8px rgba(20,26,18,0.06)"
          }}
          onClick={() => go("recipes")}
        >
          <div className="relative h-48 w-full overflow-hidden" style={{ background: "#F5F6F1" }}>
            <img 
              src={featuredMeal.img} 
              alt={featuredMeal.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.92)", color: "#1F5C2E" }}>
                Recommended for you
              </span>
            </div>
          </div>
          
          <div className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-[17px] font-extrabold leading-snug" style={{ color: "#141A12" }}>
                  {featuredMeal.title}
                </h3>
                <div className="flex items-center gap-3 mt-1.5 text-[12px]" style={{ color: "#4B564A" }}>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {featuredMeal.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full" style={{ background: "#4B564A" }} />
                    {featuredMeal.cal} kcal
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full" style={{ background: "#4B564A" }} />
                    {featuredMeal.protein}g protein
                  </span>
                </div>
              </div>
            </div>
            
            <p className="text-[12.5px] mt-2 leading-relaxed" style={{ color: "#4B564A" }}>
              Uses <span className="font-semibold" style={{ color: "#141A12" }}>{featuredMeal.have.length} ingredients</span> already in your pantry.
            </p>
            
            <button 
              className="w-full rounded-xl py-3 mt-3.5 text-[13px] font-bold transition-all active:scale-[0.98]"
              style={{ 
                background: "#1F5C2E", 
                color: "#FFFFFF",
                boxShadow: "0 4px 16px -6px rgba(31,92,46,0.3)"
              }}
              onClick={(e) => {
                e.stopPropagation();
                go("recipes");
              }}
            >
              View recipe
            </button>
          </div>
        </div>
      </div>

      {/* ===== NEXT MEAL ===== */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ color: "#4B564A" }}>
              Next Meal
            </span>
            <span className="text-[11px]" style={{ color: "#4B564A" }}>
              Dinner · 7:00 PM
            </span>
          </div>
          <button 
            className="text-[12px] font-semibold" 
            style={{ color: "#1F5C2E" }}
            onClick={() => go("meals")}
          >
            View full plan
          </button>
        </div>
        
        <div 
          className="rounded-2xl overflow-hidden cursor-pointer transition-all active:scale-[0.99]"
          style={{ 
            background: "#FFFFFF",
            border: "1px solid #F0F0EB",
            boxShadow: "0 2px 12px -8px rgba(20,26,18,0.06)"
          }}
          onClick={() => go("recipes")}
        >
          <div className="flex flex-col">
            <div className="relative h-40 w-full overflow-hidden" style={{ background: "#F5F6F1" }}>
              <img 
                src={nextMeal.img} 
                alt={nextMeal.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3">
                <span className="inline-block text-[10px] font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.92)", color: "#1F5C2E" }}>
                  Up next
                </span>
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="font-display text-[16px] font-extrabold leading-snug" style={{ color: "#141A12" }}>
                {nextMeal.title}
              </h3>
              
              <div className="flex items-center gap-3 mt-1.5 text-[12px]" style={{ color: "#4B564A" }}>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {nextMeal.time}
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full" style={{ background: "#4B564A" }} />
                  {nextMeal.cal} kcal
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full" style={{ background: "#4B564A" }} />
                  {nextMeal.protein}g protein
                </span>
              </div>
              
              <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                {nextMeal.have.slice(0, 3).map((item) => (
                  <span 
                    key={item}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                    style={{ background: "#F0F5ED", color: "#1F5C2E" }}
                  >
                    {item}
                  </span>
                ))}
                {nextMeal.missing.length > 0 && (
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full" style={{ background: "#FBF0DD", color: "#C98A2C" }}>
                    +{nextMeal.missing.length} missing
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== TODAY'S PLAN ===== */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ color: "#4B564A" }}>
            Today's Plan
          </span>
          <button 
            className="text-[12px] font-semibold" 
            style={{ color: "#1F5C2E" }}
            onClick={() => go("meals")}
          >
            View all
          </button>
        </div>
        
        <div 
          className="rounded-2xl p-4"
          style={{ 
            background: "#FFFFFF",
            border: "1px solid #F0F0EB",
            boxShadow: "0 2px 12px -8px rgba(20,26,18,0.06)"
          }}
        >
          {todayPlan.map((item, index) => (
            <div 
              key={item.label}
              className={`flex items-center justify-between py-2.5 ${index < todayPlan.length - 1 ? 'border-b' : ''}`}
              style={{ borderColor: "#F0F0EB" }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex-shrink-0">
                  {item.done ? (
                    <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#EEF7EA" }}>
                      <Check size={12} style={{ color: "#1F5C2E" }} strokeWidth={3} />
                    </div>
                  ) : item.current ? (
                    <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ border: "2px solid #1F5C2E" }}>
                      <div className="w-2 h-2 rounded-full" style={{ background: "#1F5C2E" }} />
                    </div>
                  ) : (
                    <div className="w-5 h-5 rounded-full" style={{ border: "2px solid #D9DAD4" }} />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-medium" style={{ color: "#4B564A" }}>
                    {item.label}
                  </div>
                  <div className="text-[13px] font-semibold truncate" style={{ color: item.done ? "#4B564A" : "#141A12" }}>
                    {item.meal.title}
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0">
                {item.done ? (
                  <span className="text-[11px] font-medium" style={{ color: "#4B564A" }}>Done</span>
                ) : item.current ? (
                  <span className="text-[11px] font-medium" style={{ color: "#1F5C2E" }}>Now</span>
                ) : (
                  <span className="text-[11px]" style={{ color: "#4B564A" }}>{item.label === "Dinner" ? "7:00 PM" : "12:30 PM"}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== PANTRY INTELLIGENCE ===== */}
      <div className="px-5 mt-6">
        <div className="flex items-center gap-2 mb-2.5">
          <Package size={14} style={{ color: "#4B564A" }} strokeWidth={1.5} />
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ color: "#4B564A" }}>
            From Your Pantry
          </span>
        </div>
        
        <div 
          className="rounded-2xl p-4 cursor-pointer transition-all active:scale-[0.99]"
          style={{ 
            background: "#FFFFFF",
            border: "1px solid #F0F0EB",
            boxShadow: "0 2px 12px -8px rgba(20,26,18,0.06)"
          }}
          onClick={() => go("pantry")}
        >
          <p className="text-[13px] leading-relaxed" style={{ color: "#4B564A" }}>
            You already have most of what you need for tonight's dinner.
          </p>
          
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            {pantryPreview.slice(0, 4).map((item) => (
              <div 
                key={item.name}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full"
                style={{ background: "#F5F7F2" }}
              >
                {item.img ? (
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-4 h-4 rounded-full object-cover"
                  />
                ) : (
                  <span className="text-[12px]">{item.icon}</span>
                )}
                <span className="text-[11px] font-medium" style={{ color: "#141A12" }}>
                  {item.name.split(" ")[0]}
                </span>
              </div>
            ))}
          </div>
          
          {missingItems.length > 0 && (
            <div className="mt-3 pt-3" style={{ borderTop: "1px solid #F0F0EB" }}>
              <span className="text-[12px]" style={{ color: "#4B564A" }}>
                Missing: <span className="font-medium" style={{ color: "#C98A2C" }}>{missingItems.join(", ")}</span>
              </span>
            </div>
          )}
          
          <button 
            className="w-full rounded-xl py-2.5 mt-3 text-[12px] font-semibold transition-all active:scale-[0.98]"
            style={{ 
              background: "#F5F7F2", 
              color: "#141A12",
            }}
            onClick={(e) => {
              e.stopPropagation();
              go("pantry");
            }}
          >
            View full pantry
          </button>
        </div>
      </div>

      {/* ===== GROCERY ===== */}
      <div className="px-5 mt-4 pb-6">
        <div 
          className="rounded-2xl p-4 cursor-pointer transition-all active:scale-[0.99]"
          style={{ 
            background: "#FFFFFF",
            border: "1px solid #F0F0EB",
            boxShadow: "0 2px 12px -8px rgba(20,26,18,0.06)"
          }}
          onClick={() => go("grocery")}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag size={14} style={{ color: "#4B564A" }} strokeWidth={1.5} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ color: "#4B564A" }}>
                Grocery
              </span>
            </div>
            <span className="text-[11px] font-semibold" style={{ color: "#1F5C2E" }}>
              ${(42).toFixed(0)} estimated
            </span>
          </div>
          
          <div className="flex items-center gap-2 mt-2.5 flex-wrap">
            {groceryItems.map((item) => (
              <span 
                key={item}
                className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                style={{ background: "#F5F7F2", color: "#141A12" }}
              >
                {item}
              </span>
            ))}
            <span className="text-[11px] font-medium" style={{ color: "#4B564A" }}>
              +{3} more
            </span>
          </div>
          
          <button 
            className="w-full rounded-xl py-2.5 mt-3 text-[12px] font-semibold transition-all active:scale-[0.98]"
            style={{ 
              background: "#1F5C2E", 
              color: "#FFFFFF",
              boxShadow: "0 4px 16px -6px rgba(31,92,46,0.3)"
            }}
            onClick={(e) => {
              e.stopPropagation();
              go("grocery");
            }}
          >
            Review grocery list
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   DESKTOP HOME — REDESIGNED (editorial / mono-label layout)
   ============================================================ */

function MonoLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="uppercase tracking-widest text-[10.5px] font-semibold"
      style={{ color: "#8A9188", fontFamily: "monospace", letterSpacing: "0.08em" }}
    >
      {children}
    </span>
  );
}

const FLAT_CARD: React.CSSProperties = {
  background: "#FFFFFF",
  border: "1px solid #E7E7E0",
  borderRadius: 14,
  boxShadow: "none",
};

function BriefCard() {
  const items = [
    {
      icon: AlertTriangle,
      iconColor: "#B4553E",
      title: "Chicken expires tomorrow",
      sub: "Suggesting a roast for tonight.",
    },
    {
      icon: Droplet,
      iconColor: "#3D6FB4",
      title: "Hydration deficit detected",
      sub: "-0.6L from daily target.",
    },
  ];
  return (
    <div className="p-5 w-full lg:w-[300px] flex-shrink-0" style={FLAT_CARD}>
      <div className="flex items-center justify-between mb-4">
        <MonoLabel>NYVO Intelligence Brief</MonoLabel>
        <MoreHorizontal size={15} className="text-ink-soft" />
      </div>
      <div className="space-y-4">
        {items.map((it, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <it.icon size={14} style={{ color: it.iconColor, marginTop: 2 }} className="flex-shrink-0" />
            <div>
              <div className="text-[13px] font-bold leading-snug">{it.title}</div>
              <div className="text-[11.5px] text-ink-soft mt-0.5 leading-snug">{it.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DailyMetricsCard() {
  const calPct = Math.round((TOTALS.calories / GOALS.calories) * 100);
  const macros = [
    { label: "Protein", value: TOTALS.protein, goal: GOALS.protein, color: "#1F5C2E" },
    { label: "Carbs", value: TOTALS.carbs, goal: GOALS.carbs, color: "#1F5C2E" },
    { label: "Fats", value: TOTALS.fat, goal: GOALS.fat, color: "#1F5C2E" },
  ];
  return (
    <div className="space-y-4">
      <div className="p-5" style={FLAT_CARD}>
        <MonoLabel>Calories</MonoLabel>
        <div className="flex items-end justify-between mt-2">
          <div className="font-display text-[32px] font-extrabold leading-none">
            {TOTALS.calories.toLocaleString()}{" "}
            <span className="text-[15px] font-semibold text-ink-soft">/ {GOALS.calories.toLocaleString()}</span>
          </div>
          <CircleProgress percent={calPct} size={44} stroke={5} color="#1F5C2E" trackColor="#EFEFE9" />
        </div>
      </div>
      <div className="p-5" style={FLAT_CARD}>
        <MonoLabel>Macro Balance</MonoLabel>
        <div className="space-y-3 mt-3">
          {macros.map((m) => (
            <div key={m.label}>
              <div className="flex items-center justify-between text-[12.5px] mb-1">
                <span className="font-semibold">{m.label}</span>
                <span className="text-ink-soft font-mono text-[11.5px]">
                  {m.value}g / {m.goal}g
                </span>
              </div>
              <div className="h-[5px] w-full rounded-full bg-[#EFEFE9] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${Math.min(100, (m.value / m.goal) * 100)}%`, background: m.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TonightsFocusCard({ meal, go }: { meal: (typeof MEALS)[number]; go: (id: ScreenId) => void }) {
  return (
    <div className="overflow-hidden" style={FLAT_CARD}>
      <div className="flex items-center justify-between px-5 pt-5">
        <MonoLabel>Tonight's Focus</MonoLabel>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] mt-4">
        <div className="relative h-48 sm:h-full">
          <img src={meal.img} alt={meal.title} className="w-full h-full object-cover" />
          <span
            className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold uppercase tracking-wide"
            style={{ background: "rgba(255,255,255,0.95)", color: "#1F5C2E", fontFamily: "monospace" }}
          >
            AI-Optimized
          </span>
        </div>
        <div className="p-5 flex flex-col">
          <div className="flex items-center gap-2 text-[11px] text-ink-soft mb-1.5">
            <span
              className="rounded-md px-2 py-0.5 uppercase font-semibold"
              style={{ background: "#141A12", color: "#fff", fontFamily: "monospace", fontSize: 10 }}
            >
              Dinner
            </span>
            <span className="flex items-center gap-1">
              <Clock size={11} />
              {meal.time}
            </span>
          </div>
          <div className="font-display text-[24px] font-extrabold leading-tight mb-3">{meal.title}</div>
          <MonoLabel>NYVO Rationale</MonoLabel>
          <div className="space-y-1.5 mt-2 mb-5">
            {meal.reasons.slice(0, 2).map((r, i) => (
              <div key={i} className="flex items-start gap-2 text-[12.5px] leading-snug">
                <Check size={13} className="text-green-700 flex-shrink-0 mt-0.5" />
                {r}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 mt-auto">
            <button
              onClick={() => go("recipes")}
              className="rounded-full px-5 py-2.5 text-[13px] font-bold flex items-center gap-1.5"
              style={{ background: "#141A12", color: "#fff" }}
            >
              Start Cooking
            </button>
            <button className="w-10 h-10 rounded-full border border-line flex items-center justify-center">
              <Heart size={15} className="text-ink-soft" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PantryEfficiencyCard({ go }: { go: (id: ScreenId) => void }) {
  const low = PANTRY_ITEMS.filter((i) => i.status === "soon" || i.status === "urgent").slice(0, 3);
  return (
    <div className="p-6" style={FLAT_CARD}>
      <div className="flex items-center justify-between mb-1">
        <span className="font-display text-[18px] font-extrabold">Pantry Efficiency</span>
        <span className="font-display text-[30px] font-extrabold">
          92<span className="text-[16px] text-ink-soft">%</span>
        </span>
      </div>
      <div className="text-[12px] text-ink-soft mb-5">Resource utilization score</div>
      <MonoLabel>Critical Low Inventory</MonoLabel>
      <div className="divide-y divide-line mt-2">
        {low.map((item) => (
          <div key={item.name} className="flex items-center justify-between py-2.5 text-[13px]">
            <span className="flex items-center gap-2 font-semibold">
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: item.status === "urgent" ? "#C2503B" : "#C98A2C" }}
              />
              {item.name}
            </span>
            <span className="text-ink-soft text-[11.5px] font-mono">{item.exp}</span>
          </div>
        ))}
      </div>
      <button
        onClick={() => go("pantry")}
        className="text-[12.5px] font-semibold text-green-700 mt-5 flex items-center gap-1"
      >
        View Full Inventory <ChevronRight size={13} />
      </button>
    </div>
  );
}

function ListOptimizationCard({ go }: { go: (id: ScreenId) => void }) {
  return (
    <div className="p-6 text-white" style={{ background: "#141A12", borderRadius: 14 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="font-display text-[18px] font-extrabold">List Optimization</div>
          <div className="text-[11px] flex items-center gap-1 mt-0.5" style={{ color: "#8FBF95" }}>
            <Sparkles size={11} /> NYVO Active
          </div>
        </div>
        <ShoppingBag size={18} className="text-white/70" />
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="rounded-2xl p-3.5" style={{ background: "rgba(255,255,255,0.06)" }}>
          <div className="text-[10px] uppercase tracking-wide" style={{ color: "#8A9188" }}>
            Current Cart
          </div>
          <div className="font-display text-[22px] font-extrabold mt-1">$142.50</div>
          <div className="text-[10.5px] text-white/50 mt-0.5">24 Items</div>
        </div>
        <div className="rounded-2xl p-3.5" style={{ background: "rgba(255,255,255,0.06)" }}>
          <div className="text-[10px] uppercase tracking-wide" style={{ color: "#8A9188" }}>
            NYVO Savings
          </div>
          <div className="font-display text-[22px] font-extrabold mt-1" style={{ color: "#8FBF95" }}>
            -$18.20
          </div>
          <div className="text-[10.5px] text-white/50 mt-0.5">Brand Swaps & Bulk</div>
        </div>
      </div>
      <div className="text-[10px] uppercase tracking-wide mb-2" style={{ color: "#8A9188" }}>
        Proposed Adjustments
      </div>
      <div className="space-y-2 text-[12.5px] mb-6">
        <div className="flex items-center justify-between">
          <span className="text-white/85">Swap: Brand Milk to Store Brand</span>
          <span style={{ color: "#8FBF95" }}>-$1.20</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-white/85">Drop: Pasta (found in pantry)</span>
          <span style={{ color: "#8FBF95" }}>-$4.50</span>
        </div>
      </div>
      <button
        onClick={() => go("grocery")}
        className="w-full rounded-2xl py-3 text-[13.5px] font-bold"
        style={{ background: "#EEF7EA", color: "#141A12" }}
      >
        Apply NYVO Adjustments
      </button>
    </div>
  );
}

function DesktopHome({ name, go }: Props) {
  const firstName = name.split(" ")[0];
  const featuredMeal = MEALS[0];

  return (
    <div className="hidden md:block space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
        <div>
          <h1 className="font-display text-[32px] md:text-[38px] font-extrabold leading-tight tracking-tight">
            Good Morning, {firstName}.
          </h1>
          <p className="text-ink-soft text-[14px] mt-1.5 max-w-md">
            The kitchen is calibrated. You have 3 optimal meal options based on current inventory and goals.
          </p>
        </div>
        <BriefCard />
      </div>

      {/* Metrics + Focus */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5 items-start">
        <DailyMetricsCard />
        <TonightsFocusCard meal={featuredMeal} go={go} />
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <PantryEfficiencyCard go={go} />
        <ListOptimizationCard go={go} />
      </div>
    </div>
  );
}

/* ---------- Main screen ---------- */

export default function Home({ name, go }: Props) {
  return (
    <>
      <MobileHome name={name} go={go} />
      <DesktopHome name={name} go={go} />
    </>
  );
}