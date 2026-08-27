import { useMemo, useState } from "react";
import {
  Search,
  Bell,
  ScanLine,
  Plus,
  ChevronRight,
  ChevronDown,
  MoreHorizontal,
  Grid3x3,
  List as ListIcon,
  Filter as FilterIcon,
  Info,
  Wheat,
  Beef,
  Carrot,
  Milk,
  Cookie,
  Bot,
  ShoppingCart,
  PackagePlus,
  Trash2,
  Sparkles,
} from "lucide-react";
import DonutChart from "../components/nutrition/DonutChart";
import { PANTRY_ITEMS } from "../data";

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

const STATUS_META: Record<string, { bg: string; c: string; label: string }> = {
  urgent: { bg: "#FDEAE6", c: "#C2503B", label: "Expired" },
  soon: { bg: "#FDF0E0", c: "#C98A2C", label: "Expiring Soon" },
  ok: { bg: "#EAF3EC", c: "#1F5D37", label: "Good" },
};

/* Local enrichment — keeps PANTRY_ITEMS in data.ts untouched.
   Adds category / storage / image / running-low flag for display only.

   IMPORTANT: `img` here is only a FALLBACK stock photo. Whenever an item
   already has a real uploaded photo (item.img from data.ts, pointing at
   /public/pantry/...), that real photo always takes priority — see
   `item.img ?? enrich?.img` below in IngredientCard and the Expiring Soon
   list. Real uploaded photos also live directly in this map when it made
   sense to reuse an existing asset (e.g. Greek yogurt below). */
const ENRICHMENT: Record<string, { category: string; storage: string; img: string; runningLow?: boolean }> = {
  // Proteins
  "Chicken breast": {
    category: "Proteins",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=300&auto=format&fit=crop",
  },
  Eggs: {
    category: "Proteins",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?q=80&w=300&auto=format&fit=crop",
  },
  "Salmon fillet": {
    category: "Proteins",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=300&auto=format&fit=crop",
  },
  "Ground beef": {
    category: "Proteins",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1551028150-64b9f398f678?q=80&w=300&auto=format&fit=crop",
  },
  Tofu: {
    category: "Proteins",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=300&auto=format&fit=crop",
    runningLow: true,
  },
  Bacon: {
    category: "Proteins",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1528607929212-2636ec44b8f8?q=80&w=300&auto=format&fit=crop",
  },

  // Fruits & Vegetables
  Spinach: {
    category: "Fruits & Vegetables",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=300&auto=format&fit=crop",
  },
  Avocado: {
    category: "Fruits & Vegetables",
    storage: "Counter",
    img: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=300&auto=format&fit=crop",
  },
  Bananas: {
    category: "Fruits & Vegetables",
    storage: "Counter",
    img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?q=80&w=300&auto=format&fit=crop",
  },
  Tomatoes: {
    category: "Fruits & Vegetables",
    storage: "Counter",
    img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=300&auto=format&fit=crop",
  },
  Broccoli: {
    category: "Fruits & Vegetables",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1584270354949-1338bd53b9dd?q=80&w=300&auto=format&fit=crop",
  },
  Carrots: {
    category: "Fruits & Vegetables",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1447175008436-054170c2e979?q=80&w=300&auto=format&fit=crop",
    runningLow: true,
  },
  "Bell peppers": {
    category: "Fruits & Vegetables",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?q=80&w=300&auto=format&fit=crop",
  },
  Onions: {
    category: "Fruits & Vegetables",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?q=80&w=300&auto=format&fit=crop",
  },
  Garlic: {
    category: "Fruits & Vegetables",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1615477550927-6ec8445fa89f?q=80&w=300&auto=format&fit=crop",
  },
  Strawberries: {
    category: "Fruits & Vegetables",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=300&auto=format&fit=crop",
  },

  // Dairy
  "Greek yogurt": {
    category: "Dairy",
    storage: "Fridge",
    img: "/mealplan/greek-yogurt-berries-granola.jpg",
  },
  "Whole milk": {
    category: "Dairy",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=300&auto=format&fit=crop",
  },
  "Cheddar cheese": {
    category: "Dairy",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=300&auto=format&fit=crop",
  },
  Butter: {
    category: "Dairy",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1589985270958-bf087b2d8ed7?q=80&w=300&auto=format&fit=crop",
  },
  "Cream cheese": {
    category: "Dairy",
    storage: "Fridge",
    img: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?q=80&w=300&auto=format&fit=crop",
  },

  // Staples
  Rice: {
    category: "Staples",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=300&auto=format&fit=crop",
    runningLow: true,
  },
  Pasta: {
    category: "Staples",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1551462147-37885acc36f1?q=80&w=300&auto=format&fit=crop",
  },
  "Olive oil": {
    category: "Staples",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=300&auto=format&fit=crop",
  },
  Flour: {
    category: "Staples",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=300&auto=format&fit=crop",
  },
  Sugar: {
    category: "Staples",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?q=80&w=300&auto=format&fit=crop",
    runningLow: true,
  },
  Salt: {
    category: "Staples",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1518110925495-7b6d6be05a2c?q=80&w=300&auto=format&fit=crop",
  },
  "Canned beans": {
    category: "Staples",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=300&auto=format&fit=crop",
  },

  // Snacks
  "Mixed nuts": {
    category: "Snacks",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=300&auto=format&fit=crop",
  },
  "Granola bars": {
    category: "Snacks",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1571748982800-fa51082c2224?q=80&w=300&auto=format&fit=crop",
    runningLow: true,
  },
  "Tortilla chips": {
    category: "Snacks",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=300&auto=format&fit=crop",
  },
  Popcorn: {
    category: "Snacks",
    storage: "Pantry",
    img: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?q=80&w=300&auto=format&fit=crop",
  },
};

const CATEGORY_ICONS: Record<string, typeof Wheat> = {
  Staples: Wheat,
  Proteins: Beef,
  "Fruits & Vegetables": Carrot,
  Dairy: Milk,
  Snacks: Cookie,
};

const CATEGORY_ORDER = ["Staples", "Proteins", "Fruits & Vegetables", "Dairy", "Snacks"];

const TABS = [
  { id: "all", label: "All Ingredients" },
  { id: "low", label: "Running Low" },
  { id: "soon", label: "Expiring Soon" },
  { id: "expired", label: "Expired" },
] as const;

/* ------------------------------------------------------------------ */
/* Small building blocks                                              */
/* ------------------------------------------------------------------ */

function ToolbarButton({
  children,
  icon: Icon,
  primary,
  onClick,
}: {
  children: React.ReactNode;
  icon?: typeof ScanLine;
  primary?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 whitespace-nowrap transition-all duration-150 active:scale-[0.98]"
      style={{
        borderRadius: 14,
        padding: "10px 18px",
        fontSize: 13.5,
        fontWeight: 600,
        border: `1px solid ${primary ? C.primary : C.border}`,
        background: primary ? C.primary : C.card,
        color: primary ? "#fff" : C.text,
        boxShadow: primary ? "0 6px 16px -8px rgba(31,93,55,0.5)" : "0 1px 2px rgba(16,24,40,0.03)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-1px)";
        if (!primary) e.currentTarget.style.boxShadow = "0 6px 16px -10px rgba(16,24,40,0.18)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = primary
          ? "0 6px 16px -8px rgba(31,93,55,0.5)"
          : "0 1px 2px rgba(16,24,40,0.03)";
      }}
    >
      {Icon && <Icon size={15} />}
      {children}
    </button>
  );
}

function SidebarCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`p-5 ${className}`}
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

function KPI({ value, label, color }: { value: string | number; label: string; color: string }) {
  return (
    <div className="px-3 sm:px-5">
      <div className="font-display leading-none" style={{ fontSize: 30, fontWeight: 800, color }}>
        {value}
      </div>
      <div style={{ fontSize: 12.5, color: C.textSoft, marginTop: 6, fontWeight: 500 }}>{label}</div>
    </div>
  );
}

function IngredientCard({
  item,
}: {
  item: (typeof PANTRY_ITEMS)[number];
}) {
  const s = STATUS_META[item.status];
  const enrich = ENRICHMENT[item.name];
  const badge = enrich?.runningLow ? { bg: "#FDF0E0", c: "#C98A2C", label: "Running Low" } : s;

  // Real uploaded photo (item.img, from data.ts / public/...) always wins
  // over the Unsplash placeholder in ENRICHMENT.
  const photo = item.img ?? enrich?.img;
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="relative group cursor-pointer transition-all duration-150"
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 18,
        padding: 14,
        boxShadow: "0 1px 2px rgba(16,24,40,0.03)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 14px 30px -16px rgba(16,24,40,0.16)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 1px 2px rgba(16,24,40,0.03)";
      }}
    >
      <button
        className="absolute top-2.5 right-2.5 w-6.5 h-6.5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-10"
        style={{ background: "rgba(255,255,255,0.92)", color: C.textSoft, width: 26, height: 26 }}
      >
        <MoreHorizontal size={13} />
      </button>

      <div
        className="w-full rounded-xl overflow-hidden flex items-center justify-center"
        style={{ height: 84, background: "#F3F6F2" }}
      >
        {photo && !imgFailed ? (
          <img
            src={photo}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span style={{ fontSize: 34 }}>{item.icon}</span>
        )}
      </div>

      <div className="flex items-start justify-between gap-2 mt-3">
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text, lineHeight: 1.25 }}>{item.name}</div>
      </div>
      <div style={{ fontSize: 12.5, color: C.textSoft, marginTop: 1 }}>{item.qty}</div>

      <div className="flex items-center justify-between mt-3">
        <span
          className="rounded-full font-semibold"
          style={{ background: badge.bg, color: badge.c, fontSize: 11, padding: "3px 9px" }}
        >
          {badge.label}
        </span>
      </div>
      <div style={{ fontSize: 11.5, color: C.textSoft, marginTop: 8 }}>Exp: {item.exp}</div>
    </div>
  );
}

/* Small standalone component for the "Expiring Soon" sidebar rows so
   each row can independently track whether its image failed to load
   without lifting state up into the parent list. */
function ExpiringSoonRow({ item }: { item: (typeof PANTRY_ITEMS)[number] }) {
  const s = STATUS_META[item.status];
  const photo = item.img ?? ENRICHMENT[item.name]?.img;
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="flex items-center gap-3 py-2.5">
      <div
        className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0"
        style={{ background: "#F3F6F2" }}
      >
        {photo && !imgFailed ? (
          <img
            src={photo}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span style={{ fontSize: 18 }}>{item.icon}</span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div style={{ fontSize: 13, fontWeight: 700, color: C.text }} className="truncate">
          {item.name}
        </div>
        <div style={{ fontSize: 11.5, color: C.textSoft }}>Exp: {item.exp}</div>
      </div>
      <span
        className="rounded-full font-semibold flex-shrink-0"
        style={{ background: s.bg, color: s.c, fontSize: 11, padding: "3px 9px" }}
      >
        {item.exp}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main screen                                                        */
/* ------------------------------------------------------------------ */

export default function Pantry() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("all");
  const [gridView, setGridView] = useState(true);
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    let items = PANTRY_ITEMS;
    if (query.trim()) {
      items = items.filter((i) => i.name.toLowerCase().includes(query.toLowerCase()));
    }
    if (tab === "low") items = items.filter((i) => ENRICHMENT[i.name]?.runningLow);
    if (tab === "soon") items = items.filter((i) => i.status === "soon");
    if (tab === "expired") items = items.filter((i) => i.status === "urgent");
    return items;
  }, [query, tab]);

  const grouped = useMemo(() => {
    const map: Record<string, typeof PANTRY_ITEMS> = {};
    filtered.forEach((item) => {
      const cat = ENRICHMENT[item.name]?.category ?? "Staples";
      if (!map[cat]) map[cat] = [];
      map[cat].push(item);
    });
    return map;
  }, [filtered]);

  const totalItems = PANTRY_ITEMS.length;
  const runningLowCount = PANTRY_ITEMS.filter((i) => ENRICHMENT[i.name]?.runningLow).length;
  const expiredCount = PANTRY_ITEMS.filter((i) => i.status === "urgent").length;
  const expiringSoonCount = PANTRY_ITEMS.filter((i) => i.status === "soon").length;

  const donutSlices = [
    { label: "Good", value: 82, color: "#1F5D37" },
    { label: "Running Low", value: 9, color: "#E8A93A" },
    { label: "Expiring Soon", value: 6, color: "#C98A2C" },
    { label: "Expired", value: 3, color: "#C2503B" },
  ];

  const expiringSoonList = PANTRY_ITEMS.filter((i) => i.status === "soon" || i.status === "urgent").slice(0, 3);

  const toggleCategory = (cat: string) => setCollapsed((c) => ({ ...c, [cat]: !c[cat] }));

  return (
    <div style={{ background: C.bg }}>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 items-start">
        {/* ============================== CENTER ============================== */}
        <div className="space-y-5 min-w-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h1
                className="font-display tracking-tight"
                style={{ fontSize: 32, fontWeight: 800, color: C.text, lineHeight: 1.1 }}
              >
                Pantry &amp; Ingredients
              </h1>
              <p style={{ fontSize: 14.5, color: C.textSoft, marginTop: 6, maxWidth: 460, lineHeight: 1.5 }}>
                Track what you have, monitor freshness, and never run out of essential ingredients.
              </p>
            </div>
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <button
                className="w-10 h-10 rounded-full flex items-center justify-center relative flex-shrink-0 transition-all duration-150 hover:-translate-y-0.5"
                style={{ background: C.card, border: `1px solid ${C.border}` }}
              >
                <Bell size={16} style={{ color: C.text }} />
                <span
                  className="absolute top-2 right-2.5 w-2 h-2 rounded-full ring-2"
                  style={{ background: C.primary, boxShadow: "0 0 0 2px #fff" }}
                />
              </button>
              <ToolbarButton icon={ScanLine}>Scan Item</ToolbarButton>
              <ToolbarButton icon={Plus} primary>
                Add Item
              </ToolbarButton>
            </div>
          </div>

          {/* Pantry Health overview */}
          <div
            className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8 p-6"
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 20,
              boxShadow: "0 1px 2px rgba(16,24,40,0.03), 0 20px 48px -32px rgba(16,24,40,0.10)",
            }}
          >
            <div className="flex items-center gap-5 flex-shrink-0">
              <svg width={92} height={92} viewBox="0 0 92 92" className="flex-shrink-0">
                <circle cx="46" cy="46" r="40" fill="none" stroke="#EFEFE9" strokeWidth={9} />
                <circle
                  cx="46"
                  cy="46"
                  r="40"
                  fill="none"
                  stroke={C.primary}
                  strokeWidth={9}
                  strokeDasharray={2 * Math.PI * 40}
                  strokeDashoffset={2 * Math.PI * 40 * (1 - 0.82)}
                  strokeLinecap="round"
                  transform="rotate(-90 46 46)"
                />
                <text x="50%" y="54%" textAnchor="middle" fontSize="20" fontWeight="800" fill={C.text}>
                  82%
                </text>
              </svg>
              <div className="min-w-0 md:max-w-[220px]">
                <div className="flex items-center gap-1.5">
                  <span className="font-display" style={{ fontSize: 16, fontWeight: 700, color: C.text }}>
                    Pantry Health Score
                  </span>
                  <Info size={13} style={{ color: C.textSoft }} />
                </div>
                <p style={{ fontSize: 12.5, color: C.textSoft, marginTop: 4, lineHeight: 1.5 }}>
                  Great job! Your pantry is well-stocked and balanced.
                </p>
                <button style={{ fontSize: 12, fontWeight: 700, color: C.primary, marginTop: 6 }}>
                  How is this calculated?
                </button>
              </div>
            </div>

            <div
              className="hidden md:block flex-shrink-0"
              style={{ width: 1, height: 64, background: C.border }}
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 flex-1">
              <KPI value={totalItems} label="Total Items" color={C.text} />
              <KPI value={runningLowCount} label="Running Low" color="#C98A2C" />
              <KPI value={expiredCount} label="Expired" color="#C2503B" />
              <KPI value={expiringSoonCount} label="Expiring Soon" color="#E8A93A" />
            </div>
          </div>

          {/* Filter bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              {TABS.map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className="transition-all duration-150"
                    style={{
                      borderRadius: 12,
                      padding: "9px 16px",
                      fontSize: 13,
                      fontWeight: 600,
                      background: active ? C.primary : "transparent",
                      color: active ? "#fff" : C.textSoft,
                    }}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2.5">
              <div
                className="flex items-center gap-1 p-1"
                style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12 }}
              >
                <button
                  onClick={() => setGridView(true)}
                  className="w-8 h-8 rounded-[9px] flex items-center justify-center transition-colors duration-150"
                  style={{ background: gridView ? C.primarySoft : "transparent", color: gridView ? C.primary : C.textSoft }}
                >
                  <Grid3x3 size={14} />
                </button>
                <button
                  onClick={() => setGridView(false)}
                  className="w-8 h-8 rounded-[9px] flex items-center justify-center transition-colors duration-150"
                  style={{ background: !gridView ? C.primarySoft : "transparent", color: !gridView ? C.primary : C.textSoft }}
                >
                  <ListIcon size={14} />
                </button>
              </div>
              <ToolbarButton icon={FilterIcon}>Filter</ToolbarButton>
            </div>
          </div>

          {/* Search (existing functionality, restyled) */}
          <div
            className="flex items-center gap-3 px-4 py-3"
            style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16 }}
          >
            <Search size={16} style={{ color: C.textSoft }} className="flex-shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ingredients..."
              className="outline-none text-[14px] bg-transparent flex-1 min-w-0"
            />
          </div>

          {/* Categories */}
          <div className="space-y-7">
            {CATEGORY_ORDER.filter((cat) => grouped[cat]?.length).map((cat) => {
              const Icon = CATEGORY_ICONS[cat] ?? Wheat;
              const items = grouped[cat];
              const isCollapsed = collapsed[cat];
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-3.5">
                    <button
                      onClick={() => toggleCategory(cat)}
                      className="flex items-center gap-2.5"
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ background: C.primarySoft, color: C.primary }}
                      >
                        <Icon size={15} />
                      </div>
                      <span className="font-display" style={{ fontSize: 17, fontWeight: 700, color: C.text }}>
                        {cat}
                      </span>
                      <ChevronDown
                        size={15}
                        style={{ color: C.textSoft }}
                        className={`transition-transform duration-200 ${isCollapsed ? "-rotate-90" : ""}`}
                      />
                    </button>
                    <button
                      className="flex items-center gap-1 flex-shrink-0"
                      style={{ fontSize: 12.5, fontWeight: 600, color: C.primary }}
                    >
                      View all ({items.length})
                      <ChevronRight size={13} />
                    </button>
                  </div>
                  {!isCollapsed && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                      {items.map((item) => (
                        <IngredientCard key={item.name} item={item} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="text-center py-12" style={{ fontSize: 13.5, color: C.textSoft }}>
                No ingredients match this view.
              </div>
            )}
          </div>

          {/* Smart suggestion */}
          <div
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5"
            style={{ background: C.primarySoft, border: "1px solid #D5E7DA", borderRadius: 18 }}
          >
            <div className="flex items-start gap-3 min-w-0">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "#fff", color: C.primary }}
              >
                <Bot size={17} />
              </div>
              <div className="min-w-0">
                <span style={{ fontSize: 13.5, fontWeight: 700, color: C.text }}>NYVO Suggests: </span>
                <span style={{ fontSize: 13.5, color: C.text }}>
                  You're running low on{" "}
                  {PANTRY_ITEMS.filter((i) => ENRICHMENT[i.name]?.runningLow)
                    .map((i) => i.name)
                    .join(", ")}
                  . Add them to your grocery list to keep meal plans on track.
                </span>
              </div>
            </div>
            <button
              className="inline-flex items-center gap-2 flex-shrink-0 transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: C.primary,
                color: "#fff",
                borderRadius: 14,
                padding: "10px 18px",
                fontSize: 13.5,
                fontWeight: 700,
                boxShadow: "0 8px 20px -10px rgba(31,93,55,0.55)",
              }}
            >
              <ShoppingCart size={14} />
              Add to Grocery List
            </button>
          </div>
        </div>

        {/* ============================== RIGHT SIDEBAR ============================== */}
        <div className="space-y-5">
          {/* Pantry Overview donut */}
          <SidebarCard>
            <div className="flex items-center justify-between mb-4">
              <span className="font-display" style={{ fontSize: 15.5, fontWeight: 700, color: C.text }}>
                Pantry Overview
              </span>
              <button style={{ fontSize: 12.5, fontWeight: 600, color: C.primary }}>View details</button>
            </div>
            <div className="flex items-center gap-5">
              <DonutChart slices={donutSlices} size={120} stroke={16} />
              <div className="space-y-2 flex-1 min-w-0">
                {donutSlices.map((s) => (
                  <div key={s.label} className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5" style={{ fontSize: 12.5, color: C.text }}>
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
                      {s.label}
                    </span>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: C.text }}>{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="flex items-center gap-2.5 mt-4 px-3.5 py-3"
              style={{ background: C.bg, borderRadius: 14 }}
            >
              <Sparkles size={14} style={{ color: C.primary }} className="flex-shrink-0" />
              <span style={{ fontSize: 12, color: C.textSoft }}>Your pantry is in great shape! Keep it up.</span>
            </div>
          </SidebarCard>

          {/* Expiring Soon */}
          <SidebarCard>
            <div className="flex items-center justify-between mb-3.5">
              <span className="font-display" style={{ fontSize: 15.5, fontWeight: 700, color: C.text }}>
                Expiring Soon
              </span>
              <button style={{ fontSize: 12.5, fontWeight: 600, color: C.primary }}>View all</button>
            </div>
            <div className="divide-y" style={{ borderColor: C.border }}>
              {expiringSoonList.map((item) => (
                <ExpiringSoonRow key={item.name} item={item} />
              ))}
              {expiringSoonList.length === 0 && (
                <div className="py-4 text-center" style={{ fontSize: 12.5, color: C.textSoft }}>
                  Nothing expiring soon.
                </div>
              )}
            </div>
          </SidebarCard>

          {/* Quick Actions */}
          <SidebarCard>
            <div className="font-display mb-3.5" style={{ fontSize: 15.5, fontWeight: 700, color: C.text }}>
              Quick Actions
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { icon: ScanLine, title: "Scan Item", sub: "Add using camera" },
                { icon: Plus, title: "Add Item", sub: "Manually" },
                { icon: PackagePlus, title: "Bulk Add", sub: "Add multiple items" },
                { icon: Trash2, title: "Clear Expired", sub: "Remove items" },
              ].map((a) => (
                <button
                  key={a.title}
                  className="flex items-center gap-2.5 p-3 rounded-2xl text-left transition-all duration-150"
                  style={{ background: C.bg }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-1px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "#fff", color: C.primary }}
                  >
                    <a.icon size={14} />
                  </div>
                  <div className="min-w-0">
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.text }} className="truncate">
                      {a.title}
                    </div>
                    <div style={{ fontSize: 10.5, color: C.textSoft }} className="truncate">
                      {a.sub}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </SidebarCard>

          {/* Smart Pantry Sync */}
          <div
            className="p-5"
            style={{
              background: "linear-gradient(155deg, #EAF3EC 0%, #FFFFFF 70%)",
              border: "1px solid #D5E7DA",
              borderRadius: 20,
            }}
          >
            <div className="flex items-center gap-1.5 mb-1.5">
              <Bot size={15} style={{ color: C.primary }} />
              <span className="font-display" style={{ fontSize: 15, fontWeight: 700, color: C.text }}>
                Smart Pantry Sync
              </span>
            </div>
            <p style={{ fontSize: 12.5, color: C.textSoft, lineHeight: 1.5, marginBottom: 14 }}>
              Connect your grocery receipts and let NYVO update your pantry automatically.
            </p>
            <button
              className="w-full flex items-center justify-between rounded-2xl py-3 px-4 text-[13.5px] font-bold transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: "#fff", border: `1px solid ${C.border}`, color: C.text }}
            >
              Connect Now
              <ChevronRight size={15} style={{ color: C.textSoft }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}