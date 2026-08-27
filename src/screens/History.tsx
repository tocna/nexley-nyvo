import { useMemo, useState } from "react";
import {
  Search,
  Bell,
  Calendar,
  SlidersHorizontal,
  Grid3x3,
  Utensils,
  ShoppingBag,
  Bookmark,
  Trophy,
  ChevronRight,
  Flame,
  Star,
  Package,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Design tokens — per brief                                          */
/* ------------------------------------------------------------------ */
const C = {
  primary: "#1F5C2E",
  bg: "#FCFCFA",
  card: "#FFFFFF",
  border: "rgba(0,0,0,0.06)",
  text: "#1A1A1A",
  textSoft: "#6B7280",
  success: "#EEF7EA",
  warning: "#FFF6E8",
  gold: "#F4C542",
};

/* ------------------------------------------------------------------ */
/* Seed data — presentation-only, mirrors the app's existing content   */
/* (meals, grocery, recipes, achievements) without inventing new       */
/* backend contracts.                                                  */
/* ------------------------------------------------------------------ */
type EventType = "meal" | "grocery" | "recipe" | "achievement";

interface TimelineEvent {
  id: string;
  type: EventType;
  time: string;
  title: string;
  description: string;
  meta: string;
  img?: string;
  badge?: string;
  amount?: string;
}

interface TimelineGroup {
  label: string;
  date: string;
  events: TimelineEvent[];
}

const TYPE_META: Record<EventType, { icon: typeof Utensils; bg: string; c: string }> = {
  meal: { icon: Utensils, bg: C.success, c: C.primary },
  grocery: { icon: ShoppingBag, bg: "#E9F1FB", c: "#3D6FB4" },
  recipe: { icon: Bookmark, bg: "#F3EEFB", c: "#7C4FD1" },
  achievement: { icon: Trophy, bg: C.warning, c: "#C98A2C" },
};

const TIMELINE: TimelineGroup[] = [
  {
    label: "Today",
    date: "May 19, 2025",
    events: [
      {
        id: "t1",
        type: "meal",
        time: "8:15 AM",
        title: "Breakfast Completed",
        description: "Overnight Oats with Berries",
        meta: "420 kcal  ·  Meal Plan",
        img: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=200&auto=format&fit=crop",
      },
      {
        id: "t2",
        type: "grocery",
        time: "2:43 PM",
        title: "Grocery Order Delivered",
        description: "Walmart  ·  24 items",
        meta: "Delivered at 2:43 PM",
        amount: "$92.50",
        img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=200&auto=format&fit=crop",
      },
      {
        id: "t3",
        type: "achievement",
        time: "7:30 PM",
        title: "Achievement Unlocked",
        description: "7-Day Healthy Eating Streak",
        meta: "",
        badge: "🔥",
      },
    ],
  },
  {
    label: "Yesterday",
    date: "May 18, 2025",
    events: [
      {
        id: "y1",
        type: "recipe",
        time: "11:20 AM",
        title: "Recipe Saved",
        description: "Mediterranean Chicken Bowl",
        meta: "Added to Favorites",
        img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=200&auto=format&fit=crop",
      },
      {
        id: "y2",
        type: "meal",
        time: "6:45 PM",
        title: "Dinner Completed",
        description: "Grilled Salmon with Vegetables",
        meta: "550 kcal  ·  Meal Plan",
        img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=200&auto=format&fit=crop",
      },
    ],
  },
];

interface SummaryRow {
  id: string;
  type: EventType;
  title: string;
  sub: string;
  date: string;
  amount?: string;
}

const LAST_WEEK: SummaryRow[] = [
  { id: "w1", type: "grocery", title: "Grocery Order Delivered", sub: "Walmart  ·  32 items", date: "May 16, 2025", amount: "$105.30" },
  { id: "w2", type: "recipe", title: "4 Recipes Saved", sub: "", date: "May 14 – May 16, 2025" },
  { id: "w3", type: "achievement", title: "Weekly Meal Plan Completed", sub: "", date: "May 12 – May 18, 2025" },
  { id: "w4", type: "achievement", title: "Protein Goal Hit 5 Days in a Row", sub: "", date: "May 12 – May 16, 2025" },
];

const FILTERS: { id: string; label: string; icon: typeof Grid3x3 }[] = [
  { id: "all", label: "All", icon: Grid3x3 },
  { id: "meal", label: "Meals", icon: Utensils },
  { id: "grocery", label: "Grocery Orders", icon: ShoppingBag },
  { id: "recipe", label: "Recipes Saved", icon: Bookmark },
  { id: "achievement", label: "Achievements", icon: Trophy },
];

const MONTH_STATS = [
  { icon: Utensils, bg: C.success, c: C.primary, label: "Meals Completed", value: "48" },
  { icon: ShoppingBag, bg: "#E9F1FB", c: "#3D6FB4", label: "Grocery Orders", value: "6" },
  { icon: Bookmark, bg: "#F3EEFB", c: "#7C4FD1", label: "Recipes Saved", value: "18" },
  { icon: Trophy, bg: C.warning, c: "#C98A2C", label: "Achievements Earned", value: "5" },
];

const ACHIEVEMENTS = [
  { emoji: "🔥", bg: C.success, title: "7-Day Healthy Eating Streak", sub: "Completed 7 days in a row", date: "May 19, 2025" },
  { emoji: "🛍️", bg: "#E9F1FB", title: "First Grocery Order", sub: "Placed your first order", date: "May 10, 2025" },
  { emoji: "👨‍🍳", bg: "#F3EEFB", title: "Recipe Explorer", sub: "Saved 10 recipes", date: "May 8, 2025" },
  { emoji: "🎯", bg: C.warning, title: "Protein Goal Champion", sub: "Hit your protein goal 5 times", date: "May 5, 2025" },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                              */
/* ------------------------------------------------------------------ */

function EventIcon({ type }: { type: EventType }) {
  const meta = TYPE_META[type];
  const Icon = meta.icon;
  return (
    <div
      className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
      style={{ background: meta.bg, color: meta.c }}
    >
      <Icon size={18} />
    </div>
  );
}

function TimelineCard({ event, isLast }: { event: TimelineEvent; isLast: boolean }) {
  return (
    <div className="relative flex gap-4">
      {/* connector */}
      <div className="flex flex-col items-center flex-shrink-0" style={{ width: 14 }}>
        <span
          className="w-3 h-3 rounded-full flex-shrink-0 mt-6"
          style={{ background: C.primary, boxShadow: "0 0 0 3px #fff, 0 0 0 4px " + C.border }}
        />
        {!isLast && <span className="flex-1 w-px mt-1" style={{ background: C.border }} />}
      </div>

      <div className="flex-1 min-w-0 pb-4">
        <div style={{ fontSize: 12, color: C.textSoft, fontWeight: 600, marginBottom: 8 }}>{event.time}</div>
        <div
          className="flex items-center gap-4 p-4 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          style={{
            background: C.card,
            borderRadius: 20,
            boxShadow: "0 1px 2px rgba(16,24,40,0.03), 0 10px 24px -18px rgba(16,24,40,0.14)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 14px 32px -16px rgba(16,24,40,0.2)")}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 1px 2px rgba(16,24,40,0.03), 0 10px 24px -18px rgba(16,24,40,0.14)")}
        >
          <EventIcon type={event.type} />

          <div className="min-w-0 flex-1">
            <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{event.title}</div>
            <div style={{ fontSize: 13, color: C.text, marginTop: 2 }}>{event.description}</div>
            {event.meta && (
              <div style={{ fontSize: 12, color: C.primary, fontWeight: 600, marginTop: 4 }}>{event.meta}</div>
            )}
          </div>

          {event.amount && (
            <div style={{ fontSize: 16, fontWeight: 800, color: C.text }} className="font-display flex-shrink-0">
              {event.amount}
            </div>
          )}

          {event.badge ? (
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: C.primary }}
            >
              <span style={{ fontSize: 22 }}>{event.badge}</span>
            </div>
          ) : event.img ? (
            <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0" style={{ background: "#F5F6F1" }}>
              <img src={event.img} alt={event.title} className="w-full h-full object-cover" />
            </div>
          ) : null}

          <ChevronRight size={16} style={{ color: C.textSoft }} className="flex-shrink-0" />
        </div>
      </div>
    </div>
  );
}

function SummaryListRow({ row }: { row: SummaryRow }) {
  const meta = TYPE_META[row.type];
  const Icon = meta.icon;
  return (
    <div
      className="flex items-center gap-4 py-3.5 px-1 transition-colors duration-150 cursor-pointer"
      style={{ borderBottom: `1px solid ${C.border}` }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "#FAFAF8")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: meta.bg, color: meta.c }}
      >
        <Icon size={15} />
      </div>
      <div className="min-w-0 flex-1">
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text }} className="truncate">
          {row.title}
        </div>
        {row.sub && <div style={{ fontSize: 12, color: C.textSoft, marginTop: 1 }}>{row.sub}</div>}
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        <span style={{ fontSize: 12.5, color: C.textSoft, fontWeight: 500 }}>{row.date}</span>
        {row.amount && <span style={{ fontSize: 13.5, fontWeight: 700, color: C.text }}>{row.amount}</span>}
        <ChevronRight size={15} style={{ color: C.textSoft }} />
      </div>
    </div>
  );
}

function MonthStatCard({ icon: Icon, bg, c, label, value }: (typeof MONTH_STATS)[number]) {
  return (
    <button
      className="w-full flex items-center gap-3.5 p-4 text-left transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 18,
        boxShadow: "0 1px 2px rgba(16,24,40,0.03)",
      }}
    >
      <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: bg, color: c }}>
        <Icon size={19} />
      </div>
      <div className="min-w-0 flex-1">
        <div style={{ fontSize: 13, color: C.textSoft, fontWeight: 500 }}>{label}</div>
        <div className="font-display" style={{ fontSize: 24, fontWeight: 800, color: C.text, lineHeight: 1.15 }}>
          {value}
        </div>
      </div>
      <ChevronRight size={16} style={{ color: C.textSoft }} className="flex-shrink-0" />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Main screen                                                        */
/* ------------------------------------------------------------------ */

export default function History() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredTimeline = useMemo(() => {
    return TIMELINE.map((group) => ({
      ...group,
      events: group.events.filter((e) => {
        const matchesFilter = filter === "all" ? true : e.type === filter;
        const matchesSearch = search
          ? e.title.toLowerCase().includes(search.toLowerCase()) || e.description.toLowerCase().includes(search.toLowerCase())
          : true;
        return matchesFilter && matchesSearch;
      }),
    })).filter((g) => g.events.length > 0);
  }, [filter, search]);

  return (
    <div style={{ background: C.bg }}>
      {/* ============================== HEADER ============================== */}
      <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
        <div>
          <h1 className="font-display tracking-tight" style={{ fontSize: 36, fontWeight: 800, color: C.primary, lineHeight: 1.1 }}>
            History
          </h1>
          <p style={{ fontSize: 14.5, color: C.textSoft, marginTop: 6 }}>
            Review your food journey and the moments that matter.
          </p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            className="w-11 h-11 rounded-full flex items-center justify-center relative transition-all duration-150 hover:-translate-y-0.5"
            style={{ background: C.card, border: `1px solid ${C.border}` }}
          >
            <Bell size={17} style={{ color: C.text }} />
            <span className="absolute top-2.5 right-3 w-2 h-2 rounded-full" style={{ background: C.primary, boxShadow: "0 0 0 2px #fff" }} />
          </button>
          <button
            className="inline-flex items-center gap-2 transition-all duration-150 hover:-translate-y-0.5"
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 14,
              padding: "11px 16px",
              fontSize: 13.5,
              fontWeight: 600,
              color: C.text,
            }}
          >
            <Calendar size={14} style={{ color: C.primary }} />
            May 12 – May 19, 2025
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-7 items-start">
        {/* ---------------- CENTER (70%) ---------------- */}
        <div className="space-y-6 min-w-0">
          {/* Search + filter button */}
          <div className="flex items-center gap-3">
            <div
              className="flex items-center gap-3 px-4 flex-1"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                height: 52,
                boxShadow: "0 1px 2px rgba(16,24,40,0.03)",
              }}
            >
              <Search size={17} style={{ color: C.textSoft }} className="flex-shrink-0" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search meals, orders, recipes..."
                className="outline-none text-[14px] bg-transparent flex-1 min-w-0"
              />
            </div>
            <button
              className="flex items-center justify-center flex-shrink-0 transition-all duration-150 hover:-translate-y-0.5"
              style={{ width: 52, height: 52, background: C.card, border: `1px solid ${C.border}`, borderRadius: 16 }}
            >
              <SlidersHorizontal size={17} style={{ color: C.text }} />
            </button>
          </div>

          {/* Category filter pills */}
          <div className="flex gap-2.5 overflow-x-auto fade-scroll pb-1">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              const Icon = f.icon;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className="flex-shrink-0 inline-flex items-center gap-2 transition-all duration-150"
                  style={{
                    borderRadius: 999,
                    padding: "10px 16px",
                    fontSize: 13.5,
                    fontWeight: 600,
                    background: active ? C.primary : C.card,
                    color: active ? "#fff" : C.text,
                    border: `1px solid ${active ? C.primary : C.border}`,
                  }}
                >
                  <Icon size={14} />
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Timeline */}
          <div className="space-y-8">
            {filteredTimeline.map((group) => (
              <div key={group.label}>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-display" style={{ fontSize: 18, fontWeight: 800, color: C.text }}>
                    {group.label}
                  </span>
                  <span style={{ fontSize: 13, color: C.textSoft }}>· {group.date}</span>
                </div>
                <div>
                  {group.events.map((e, i) => (
                    <TimelineCard key={e.id} event={e} isLast={i === group.events.length - 1} />
                  ))}
                </div>
              </div>
            ))}
            {filteredTimeline.length === 0 && (
              <div className="text-center py-10" style={{ fontSize: 13.5, color: C.textSoft }}>
                No activity matches this view.
              </div>
            )}
          </div>

          {/* Last Week — condensed summary rows */}
          <div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="font-display" style={{ fontSize: 18, fontWeight: 800, color: C.text }}>
                Last Week
              </span>
              <span style={{ fontSize: 13, color: C.textSoft }}>· May 12 – May 17, 2025</span>
            </div>
            <div
              className="px-4"
              style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, boxShadow: "0 1px 2px rgba(16,24,40,0.03)" }}
            >
              {LAST_WEEK.map((row) => (
                <SummaryListRow key={row.id} row={row} />
              ))}
            </div>
          </div>
        </div>

        {/* ---------------- RIGHT SIDEBAR (30%) ---------------- */}
        <div className="lg:sticky lg:top-6 space-y-5">
          {/* This Month */}
          <div>
            <div className="font-display mb-3" style={{ fontSize: 17, fontWeight: 800, color: C.text }}>
              This Month
            </div>
            <div className="space-y-2.5">
              {MONTH_STATS.map((s) => (
                <MonthStatCard key={s.label} {...s} />
              ))}
            </div>
          </div>

          {/* Recent Achievements */}
          <div
            className="p-5"
            style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, boxShadow: "0 1px 2px rgba(16,24,40,0.03)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-display" style={{ fontSize: 16, fontWeight: 800, color: C.text }}>
                Recent Achievements
              </span>
              <button style={{ fontSize: 12.5, fontWeight: 700, color: C.primary }}>View All</button>
            </div>
            <div className="space-y-3.5">
              {ACHIEVEMENTS.map((a) => (
                <div key={a.title} className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: a.bg }}
                  >
                    <span style={{ fontSize: 17 }}>{a.emoji}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.text }} className="truncate">
                      {a.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: C.textSoft }} className="truncate">
                      {a.sub}
                    </div>
                  </div>
                  <span style={{ fontSize: 11, color: C.textSoft, flexShrink: 0 }}>{a.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Motivation card */}
          <div
            className="p-6"
            style={{
              background: "linear-gradient(155deg, #EAF3EC 0%, #FFFFFF 75%)",
              border: "1px solid #D5E7DA",
              borderRadius: 22,
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 10 }}>🏆</div>
            <div className="font-display" style={{ fontSize: 18, fontWeight: 800, color: C.text, lineHeight: 1.25 }}>
              Keep Building Your Healthy Habits!
            </div>
            <p style={{ fontSize: 13, color: C.textSoft, marginTop: 8, lineHeight: 1.55 }}>
              You've completed 21 meals this month and maintained a 7-day healthy eating streak.
            </p>
            <button
              className="w-full flex items-center justify-center gap-2 mt-5 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
              style={{
                background: C.primary,
                color: "#fff",
                borderRadius: 14,
                padding: "13px 0",
                fontSize: 13.5,
                fontWeight: 700,
                boxShadow: "0 10px 24px -10px rgba(31,92,46,0.5)",
              }}
            >
              View All Achievements
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
