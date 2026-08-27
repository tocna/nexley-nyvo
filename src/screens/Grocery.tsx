// src/screens/Grocery.tsx
import { useEffect, useMemo, useState, useRef } from "react";
import {
  Search,
  Sparkles,
  Bell,
  ChevronDown,
  SlidersHorizontal,
  ArrowUpDown,
  Store as StoreIconLucide,
  Truck,
  AlertTriangle,
  Plus,
  PlusCircle,
  ScanLine,
  UploadCloud,
  Printer,
  Edit3,
  Share2,
  ArrowRight,
  Star,
  Calendar,
  ShoppingBasket,
  Check,
  X,
  Minus,
  ShoppingBag,
  Tag,
  Clock,
  MapPin,
  Heart,
  Filter,
  Grid3X3,
  List,
  ChevronUp,
  MessageCircle,
  Zap,
  Award,
  TrendingUp,
  Clock as ClockIcon,
  Shield,
  Leaf,
  Sparkle,
  ArrowUpRight,
  CreditCard,
  Package,
  Store,
} from "lucide-react";
import ProductDrawer from "../components/grocery/ProductDrawer";
import {
  STORES,
  STORE_TOTALS,
  CATEGORIES,
  PRODUCTS,
  type Product,
} from "../data/grocery";
import { PANTRY_ITEMS } from "../data";
import { motion, AnimatePresence, PanInfo } from "framer-motion";

/* ------------------------------------------------------------------ */
/* Design tokens — Premium 2026 aesthetic                             */
/* ------------------------------------------------------------------ */
const C = {
  primary: "#1A3A2A",
  primaryLight: "#2D5A3E",
  primarySoft: "#E8F0EC",
  bg: "#F7F8F6",
  card: "#FFFFFF",
  border: "rgba(0,0,0,0.04)",
  text: "#1A1A1A",
  textSoft: "#6B7280",
  textLight: "#9CA3AF",
  success: "#EEF7EA",
  gold: "#F4C542",
  shadow: "0 4px 24px rgba(0,0,0,0.06)",
  shadowHover: "0 8px 40px rgba(0,0,0,0.10)",
};

/* ------------------------------------------------------------------ */
/* Desktop Components (unchanged)                                     */
/* ------------------------------------------------------------------ */

function FilterCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof SlidersHorizontal;
  label: string;
  value: string;
}) {
  return (
    <button
      className="flex-1 min-w-[150px] flex items-center gap-3 px-4 py-3.5 text-left transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        boxShadow: "0 1px 2px rgba(16,24,40,0.03)",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 10px 26px -16px rgba(16,24,40,0.22)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 1px 2px rgba(16,24,40,0.03)")}
    >
      <Icon size={16} style={{ color: C.primary }} className="flex-shrink-0" />
      <div className="min-w-0 flex-1">
        <div style={{ fontSize: 11, color: C.textSoft, fontWeight: 500 }}>{label}</div>
        <div style={{ fontSize: 13.5, color: C.text, fontWeight: 700 }} className="truncate">
          {value}
        </div>
      </div>
      <ChevronDown size={14} style={{ color: C.textSoft }} className="flex-shrink-0" />
    </button>
  );
}

function StoreDropdown({
  stores,
  activeId,
  onSelect,
}: {
  stores: typeof STORES;
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const active = stores.find((s) => s.id === activeId) ?? stores[0];

  return (
    <div className="relative flex-1 min-w-[150px]">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left transition-all duration-200 hover:-translate-y-0.5"
        style={{
          background: C.card,
          border: `1px solid ${C.border}`,
          borderRadius: 16,
          boxShadow: "0 1px 2px rgba(16,24,40,0.03)",
        }}
      >
        <StoreIconLucide size={16} style={{ color: C.primary }} className="flex-shrink-0" />
        <div className="min-w-0 flex-1">
          <div style={{ fontSize: 11, color: C.textSoft, fontWeight: 500 }}>Store</div>
          <div style={{ fontSize: 13.5, color: C.text, fontWeight: 700 }} className="truncate">
            {active.name}
          </div>
        </div>
        <ChevronDown
          size={14}
          style={{ color: C.textSoft }}
          className={`flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div
            className="absolute left-0 right-0 top-full mt-2 z-30 overflow-hidden animate-[fadeIn_0.15s_ease]"
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              boxShadow: "0 20px 48px -20px rgba(16,24,40,0.28)",
            }}
          >
            {stores.map((s) => {
              const isActive = s.id === activeId;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    onSelect(s.id);
                    setOpen(false);
                  }}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-150"
                  style={{ background: isActive ? C.primarySoft : "transparent" }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.background = "#F7F7F3";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.background = "transparent";
                  }}
                >
                  <div className="min-w-0">
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: isActive ? C.primary : C.text }}>
                      {s.name}
                    </div>
                    <div style={{ fontSize: 11.5, color: C.textSoft, marginTop: 1 }}>
                      {s.eta} · ${STORE_TOTALS[s.id]?.total.toFixed(2) ?? "—"}
                    </div>
                  </div>
                  {isActive && <Check size={15} style={{ color: C.primary }} className="flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function LowPantryCard({
  name,
  qty,
  img,
  emoji,
  onAdd,
}: {
  name: string;
  qty: string;
  img?: string;
  emoji?: string;
  onAdd: () => void;
}) {
  return (
    <div
      className="flex-shrink-0 w-[168px] flex flex-col transition-all duration-200 hover:-translate-y-1"
      style={{
        background: C.card,
        borderRadius: 20,
        padding: 14,
        boxShadow: "0 1px 2px rgba(16,24,40,0.04), 0 12px 26px -18px rgba(16,24,40,0.16)",
      }}
    >
      <div
        className="w-full rounded-2xl overflow-hidden flex items-center justify-center flex-shrink-0"
        style={{ height: 96, background: "#F5F6F1" }}
      >
        {img ? (
          <img src={img} alt={name} className="w-full h-full object-cover" />
        ) : (
          <span style={{ fontSize: 40 }}>{emoji}</span>
        )}
      </div>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: C.text, marginTop: 12, lineHeight: 1.25 }}>
        {name}
      </div>
      <div className="flex items-center gap-1.5 mt-1.5">
        <span
          className="rounded-full font-semibold"
          style={{ background: "#FBEAE6", color: "#C2503B", fontSize: 10.5, padding: "3px 8px" }}
        >
          Low
        </span>
        <span style={{ fontSize: 11.5, color: C.textSoft }}>{qty}</span>
      </div>
      <button
        onClick={onAdd}
        className="mt-3 w-full flex items-center justify-center gap-1.5 rounded-full transition-all duration-150 hover:scale-[1.02] active:scale-[0.97]"
        style={{ background: C.primary, color: "#fff", padding: "8px 0", fontSize: 12.5, fontWeight: 700 }}
      >
        <Plus size={13} />
        Add
      </button>
    </div>
  );
}

function MarketProductCard({
  product,
  qty,
  onAdd,
  onRemove,
  onOpen,
}: {
  product: Product;
  qty: number;
  onAdd: () => void;
  onRemove: () => void;
  onOpen: () => void;
}) {
  return (
    <div
      className="flex flex-col transition-all duration-200"
      style={{
        background: C.card,
        borderRadius: 24,
        padding: 16,
        border: `1px solid ${C.border}`,
        boxShadow: "0 1px 2px rgba(16,24,40,0.03), 0 16px 32px -22px rgba(16,24,40,0.16)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "0 24px 48px -20px rgba(16,24,40,0.22)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 1px 2px rgba(16,24,40,0.03), 0 16px 32px -22px rgba(16,24,40,0.16)";
      }}
    >
      <button onClick={onOpen} className="block w-full text-left">
        <div
          className="relative rounded-2xl overflow-hidden flex items-center justify-center"
          style={{ height: 168, background: "#F5F6F1" }}
        >
          <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
          {product.prevPrice && (
            <div
              className="absolute top-3 left-3 rounded-full font-bold"
              style={{ background: "rgba(255,255,255,0.95)", color: "#C2503B", fontSize: 11, padding: "4px 10px" }}
            >
              Sale
            </div>
          )}
        </div>
        <div
          style={{ fontSize: 15.5, fontWeight: 700, color: C.text, marginTop: 16, lineHeight: 1.3 }}
          className="line-clamp-1"
        >
          {product.name}
        </div>
        <div style={{ fontSize: 12.5, color: C.textSoft, marginTop: 3 }}>
          {product.brand} · {product.weight}
        </div>
      </button>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-baseline gap-2">
          <span style={{ fontSize: 18, fontWeight: 800, color: C.text }} className="font-display">
            ${product.price.toFixed(2)}
          </span>
          {product.prevPrice && (
            <span style={{ fontSize: 12.5, color: C.textSoft, textDecoration: "line-through" }}>
              ${product.prevPrice.toFixed(2)}
            </span>
          )}
        </div>
        {qty === 0 ? (
          <button
            onClick={onAdd}
            aria-label={`Add ${product.name}`}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-150 hover:scale-110 active:scale-95"
            style={{ background: C.primary, color: "#fff" }}
          >
            <Plus size={16} />
          </button>
        ) : (
          <div className="flex items-center gap-1.5 rounded-full px-1.5 py-1.5" style={{ background: C.primary }}>
            <button
              onClick={onRemove}
              className="w-6 h-6 rounded-full text-white flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.22)" }}
            >
              <Minus size={14} />
            </button>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: "#fff", width: 14, textAlign: "center" }}>
              {qty}
            </span>
            <button
              onClick={onAdd}
              className="w-6 h-6 rounded-full text-white flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.22)" }}
            >
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function SummaryRow({ label, value, big }: { label: string; value: string; big?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span style={{ fontSize: big ? 15 : 13.5, color: big ? C.text : C.textSoft, fontWeight: big ? 700 : 500 }}>
        {label}
      </span>
      <span
        style={{
          fontSize: big ? 24 : 13.5,
          color: big ? C.primary : C.text,
          fontWeight: big ? 800 : 600,
        }}
        className={big ? "font-display" : ""}
      >
        {value}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ActionDock                                                          */
/* ------------------------------------------------------------------ */
function ActionDock() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  const actions: { icon: typeof PlusCircle; label: string }[] = [
    { icon: PlusCircle, label: "Add Item" },
    { icon: ScanLine, label: "Scan" },
    { icon: UploadCloud, label: "Upload Recipe" },
    { icon: Printer, label: "Print" },
  ];

  return (
    <>
      {/* Desktop ActionDock */}
      <div
        className="hidden md:flex fixed inset-x-0 z-40 justify-center pointer-events-none md:pl-[280px] bottom-[max(18px,env(safe-area-inset-bottom))]"
      >
        <div
          className="pointer-events-auto flex items-center gap-0.5 sm:gap-1 w-[calc(100%-32px)] sm:w-auto max-w-[560px] justify-between sm:justify-start"
          style={{
            background: "rgba(255,255,255,0.78)",
            backdropFilter: "blur(20px) saturate(1.4)",
            WebkitBackdropFilter: "blur(20px) saturate(1.4)",
            border: "1px solid rgba(255,255,255,0.6)",
            borderRadius: 24,
            padding: 8,
            boxShadow: "0 20px 40px -16px rgba(20,26,18,0.28), 0 2px 8px rgba(20,26,18,0.06)",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 420ms ease, transform 420ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {actions.map((a) => (
            <button
              key={a.label}
              className="group flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-2xl sm:rounded-full transition-all duration-200 active:scale-[0.98]"
              style={{ padding: "10px 12px" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = C.primarySoft;
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <a.icon size={17} style={{ color: C.primary }} className="flex-shrink-0" />
              <span
                className="hidden sm:inline whitespace-nowrap"
                style={{ fontSize: 13, fontWeight: 600, color: C.text }}
              >
                {a.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Premium Mobile Components — optimized for mobile                   */
/* ------------------------------------------------------------------ */

function MobileGroceryHeader({
  search,
  onSearch,
}: {
  search: string;
  onSearch: (value: string) => void;
}) {
  return (
    <div className="md:hidden px-4 pt-3 pb-3 bg-[#FAFBF8]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <button
            aria-label="Go back"
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 active:scale-95 transition-transform"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 10px 24px -20px rgba(20,26,18,0.35)" }}
          >
            <ArrowRight size={17} style={{ color: C.text, transform: "rotate(180deg)" }} />
          </button>
          <div>
            <h1 className="font-display text-[23px] font-extrabold leading-tight" style={{ color: C.text }}>
              Grocery
            </h1>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin size={11} style={{ color: C.primary }} />
              <span className="text-[11px] font-semibold" style={{ color: C.textSoft }}>
                Delivering to Home
              </span>
            </div>
          </div>
        </div>
        <button
          aria-label="Notifications"
          className="w-10 h-10 rounded-full flex items-center justify-center relative active:scale-95 transition-transform"
          style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 10px 24px -20px rgba(20,26,18,0.35)" }}
        >
          <Bell size={16} style={{ color: C.textSoft }} />
          <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full" style={{ background: C.primary }} />
        </button>
      </div>

      <div
        className="mt-4 h-[50px] rounded-full px-4 flex items-center gap-2.5"
        style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 18px 40px -30px rgba(20,26,18,0.42)" }}
      >
        <Search size={17} style={{ color: C.textLight }} className="flex-shrink-0" />
        <input
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search groceries, brands, staples..."
          className="outline-none bg-transparent flex-1 min-w-0 text-[14px]"
          style={{ color: C.text }}
        />
        {search && (
          <button onClick={() => onSearch("")} aria-label="Clear search" className="w-7 h-7 rounded-full flex items-center justify-center">
            <X size={13} style={{ color: C.textLight }} />
          </button>
        )}
      </div>
    </div>
  );
}

function MobileMarketHero({
  store,
  savings,
  itemCount,
}: {
  store: typeof STORES[0];
  savings: number;
  itemCount: number;
}) {
  return (
    <section className="md:hidden px-4 mt-2">
      <div
        className="relative h-[178px] overflow-hidden rounded-[26px]"
        style={{ background: "#111827", boxShadow: "0 24px 50px -30px rgba(20,26,18,0.55)" }}
      >
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=900&auto=format&fit=crop"
          alt="Fresh grocery produce"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/5" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold backdrop-blur-md">
            <Sparkles size={11} />
            Curated for your list
          </div>
          <h2 className="font-display mt-2 text-[24px] font-black leading-[1.05]">
            Fresh picks, fast checkout.
          </h2>
          <div className="mt-3 flex items-center gap-2 text-[11px] font-semibold text-white/85">
            <span>{store.name}</span>
            <span className="h-1 w-1 rounded-full bg-white/60" />
            <span>{store.eta}</span>
            <span className="h-1 w-1 rounded-full bg-white/60" />
            <span>{itemCount} items ready</span>
            {savings > 0 && (
              <>
                <span className="h-1 w-1 rounded-full bg-white/60" />
                <span>Save ${savings.toFixed(2)}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileStoreSection({
  stores,
  activeId,
  onSelect,
}: {
  stores: typeof STORES;
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const active = stores.find((store) => store.id === activeId) ?? stores[0];
  const activeTotal = STORE_TOTALS[active.id]?.total ?? 0;
  const activeSavings = STORE_TOTALS[active.id]?.save ?? 0;
  const cheapestTotal = Math.min(...stores.map((store) => STORE_TOTALS[store.id]?.total ?? Infinity));

  return (
    <section className="md:hidden px-4 mt-4">
      <div className="text-[11px] font-black uppercase tracking-[0.1em]" style={{ color: C.textSoft }}>
        Shopping from
      </div>
      <div
        className="mt-2 rounded-[24px] p-4"
        style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 20px 44px -34px rgba(20,26,18,0.42)" }}
      >
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: active.brandTint }}>
            <StoreIconLucide size={20} style={{ color: active.brandColor }} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[17px] font-black truncate" style={{ color: C.text }}>
                {active.name}
              </span>
              {active.nyvoPick && (
                <span className="rounded-full px-2 py-0.5 text-[8px] font-black" style={{ background: C.primarySoft, color: C.primary }}>
                  NYVO
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 mt-1 text-[11.5px]" style={{ color: C.textSoft }}>
              <Star size={11} className="fill-current" style={{ color: C.gold }} />
              <span className="font-semibold">{active.rating}</span>
              <span>·</span>
              <Clock size={11} />
              <span>{active.eta}</span>
            </div>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="rounded-full px-3.5 py-2 text-[11.5px] font-black flex-shrink-0 active:scale-95 transition-transform"
            style={{ background: C.primary, color: "#fff", minHeight: 36 }}
          >
            Change
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5 mt-4">
          <div className="rounded-2xl px-3 py-2.5" style={{ background: "#F5F7F2" }}>
            <div className="text-[10px] font-semibold" style={{ color: C.textSoft }}>Est. total</div>
            <div className="text-[15px] font-black" style={{ color: C.text }}>${activeTotal.toFixed(2)}</div>
          </div>
          <div className="rounded-2xl px-3 py-2.5" style={{ background: "#F5F7F2" }}>
            <div className="text-[10px] font-semibold" style={{ color: C.textSoft }}>Available</div>
            <div className="text-[15px] font-black" style={{ color: C.text }}>{active.itemsAvailable}/{active.itemsTotal}</div>
          </div>
          <div className="rounded-2xl px-3 py-2.5" style={{ background: C.primarySoft }}>
            <div className="text-[10px] font-semibold" style={{ color: C.primary }}>Savings</div>
            <div className="text-[15px] font-black" style={{ color: C.primary }}>
              {activeSavings > 0 ? `$${activeSavings.toFixed(2)}` : "$0.00"}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-5 mb-2.5">
        <span className="text-[15px] font-black" style={{ color: C.text }}>Best option</span>
        <button onClick={() => setOpen(true)} className="text-[11px] font-bold" style={{ color: C.primary }}>
          Compare all
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto fade-scroll pb-1">
        {stores.map((store) => {
          const selected = store.id === activeId;
          const total = STORE_TOTALS[store.id]?.total ?? 0;
          const best = total === cheapestTotal;
          return (
            <button
              key={store.id}
              onClick={() => onSelect(store.id)}
              className="flex-shrink-0 w-[158px] rounded-[20px] p-3.5 text-left active:scale-[0.98] transition-transform"
              style={{
                background: selected ? C.primary : "white",
                color: selected ? "#fff" : C.text,
                border: selected ? `1px solid ${C.primary}` : "1px solid rgba(0,0,0,0.06)",
                boxShadow: selected ? "0 14px 28px -18px rgba(26,58,42,0.55)" : "0 12px 24px -22px rgba(20,26,18,0.28)",
              }}
            >
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: selected ? "rgba(255,255,255,0.18)" : store.brandTint }}>
                  <StoreIconLucide size={12} style={{ color: selected ? "#fff" : store.brandColor }} />
                </div>
                <span className="font-extrabold text-[12px] truncate flex-1">{store.name}</span>
                {selected && <Check size={12} />}
              </div>
              <div className="font-display text-[20px] font-black mt-2.5">${total.toFixed(2)}</div>
              <div className="text-[10px] font-semibold mt-0.5" style={{ color: selected ? "rgba(255,255,255,0.78)" : C.textSoft }}>
                {best ? "Best value" : store.perk} · {store.eta}
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/35" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-[24px] bg-white"
              style={{ boxShadow: "0 -20px 60px -24px rgba(0,0,0,0.2)" }}
            >
              <div className="flex justify-center pt-3 pb-1">
                <div className="h-1 w-10 rounded-full" style={{ background: "#D9DAD4" }} />
              </div>
              <div className="px-4 pb-[calc(18px+env(safe-area-inset-bottom))]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="font-display text-[18px] font-extrabold" style={{ color: C.text }}>
                      Change store
                    </h2>
                    <p className="text-[11px] mt-0.5" style={{ color: C.textSoft }}>
                      Compare totals, timing, and availability.
                    </p>
                  </div>
                  <button onClick={() => setOpen(false)} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#F3F4EF" }}>
                    <X size={15} style={{ color: C.text }} />
                  </button>
                </div>
                <div className="space-y-2.5 max-h-[58vh] overflow-y-auto fade-scroll pr-1">
                  {stores.map((store) => {
                    const selected = store.id === activeId;
                    const total = STORE_TOTALS[store.id]?.total ?? 0;
                    const save = STORE_TOTALS[store.id]?.save ?? 0;
                    return (
                      <button
                        key={store.id}
                        onClick={() => {
                          onSelect(store.id);
                          setOpen(false);
                        }}
                        className="w-full rounded-[18px] p-3.5 text-left flex gap-3 active:scale-[0.98] transition-transform"
                        style={{
                          background: selected ? C.primarySoft : "#fff",
                          border: selected ? `1.5px solid ${C.primary}` : "1px solid rgba(0,0,0,0.07)",
                        }}
                      >
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: store.brandTint }}>
                          <StoreIconLucide size={17} style={{ color: store.brandColor }} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[14px] font-extrabold truncate" style={{ color: C.text }}>{store.name}</span>
                            <span className="text-[15px] font-black flex-shrink-0" style={{ color: C.text }}>${total.toFixed(2)}</span>
                          </div>
                          <div className="flex items-center gap-1.5 mt-0.5 text-[10.5px]" style={{ color: C.textSoft }}>
                            <Star size={10} className="fill-current" style={{ color: C.gold }} />
                            <span>{store.rating}</span>
                            <span>·</span>
                            <span>{store.eta}</span>
                            <span>·</span>
                            <span>{store.itemsAvailable}/{store.itemsTotal} items</span>
                          </div>
                          <div className="mt-1.5 flex items-center justify-between gap-2">
                            <span className="text-[10.5px] font-semibold truncate" style={{ color: C.textSoft }}>{store.insight}</span>
                            <span className="text-[10px] font-extrabold flex-shrink-0" style={{ color: save > 0 ? C.primary : C.textSoft }}>
                              {save > 0 ? `Save $${save.toFixed(2)}` : "No extra savings"}
                            </span>
                          </div>
                        </div>
                        {selected && <Check size={16} style={{ color: C.primary }} className="flex-shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

function MobileCategoryChips({
  categories,
  active,
  onSelect,
}: {
  categories: typeof CATEGORIES;
  active: string | null;
  onSelect: (id: string | null) => void;
}) {
  return (
    <div className="md:hidden px-4 mt-4">
      <div className="flex gap-2 overflow-x-auto fade-scroll pb-1" style={{ scrollPaddingLeft: 16, scrollPaddingRight: 16 }}>
        <button
          onClick={() => onSelect(null)}
          className="flex-shrink-0 inline-flex items-center justify-center rounded-full text-[12px] font-black transition-all duration-200 active:scale-95"
          style={{
            height: 38,
            padding: "0 16px",
            lineHeight: 1,
            background: active === null ? C.primary : "white",
            color: active === null ? "#fff" : C.textSoft,
            border: active === null ? `1px solid ${C.primary}` : "1px solid rgba(0,0,0,0.07)",
          }}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className="flex-shrink-0 inline-flex items-center justify-center rounded-full text-[12px] font-black whitespace-nowrap transition-all duration-200 active:scale-95"
            style={{
              height: 38,
              padding: "0 16px",
              lineHeight: 1,
              background: active === c.id ? C.primary : "white",
              color: active === c.id ? "#fff" : C.textSoft,
              border: active === c.id ? `1px solid ${C.primary}` : "1px solid rgba(0,0,0,0.07)",
            }}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// src/screens/Grocery.tsx - MobileProductCard component only
// Replace the existing MobileProductCard component with this version

function MobileProductCard({
  product,
  qty,
  onAdd,
  onRemove,
  onOpen,
}: {
  product: Product;
  qty: number;
  onAdd: () => void;
  onRemove: () => void;
  onOpen: () => void;
}) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAdd();
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 400);
  };

  return (
    <div
      className="w-[164px] flex-shrink-0 rounded-[22px] bg-white p-2.5"
      style={{ border: "1px solid rgba(0,0,0,0.055)", boxShadow: "0 18px 34px -30px rgba(20,26,18,0.38)" }}
    >
      <button onClick={onOpen} className="block w-full text-left">
        <div className="relative aspect-square rounded-[19px] overflow-hidden" style={{ background: "#F5F6F1" }}>
          <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
          {product.prevPrice && (
            <span className="absolute top-2 left-2 rounded-full bg-white px-2 py-0.5 text-[9px] font-black" style={{ color: "#C2503B" }}>
              Sale
            </span>
          )}
        </div>
        <div className="pt-2.5 px-0.5">
          <div className="text-[13px] font-black leading-snug line-clamp-2 min-h-[34px]" style={{ color: C.text }}>
            {product.name}
          </div>
          <div className="text-[11px] mt-0.5 truncate" style={{ color: C.textSoft }}>
            {product.brand} · {product.weight}
          </div>
          <div className="flex items-center gap-1 mt-1 text-[10.5px]" style={{ color: C.textSoft }}>
            <Star size={10} className="fill-current" style={{ color: C.gold }} />
            <span className="font-semibold">{product.rating}</span>
            <span>({product.reviews.toLocaleString()})</span>
          </div>
        </div>
      </button>
      
      {/* Price and quantity row */}
      <div className="flex items-center justify-between gap-2 mt-2.5 px-0.5">
        {/* Price */}
        <div className="min-w-0 flex-shrink">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-[15px] font-black whitespace-nowrap" style={{ color: C.text }}>
              ${product.price.toFixed(2)}
            </span>
            {product.prevPrice && (
              <span className="text-[10px] line-through whitespace-nowrap" style={{ color: C.textLight }}>
                ${product.prevPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
        
        {/* Quantity control - fixed width container */}
        <div className="flex-shrink-0 flex items-center">
          {qty === 0 ? (
            <motion.button
              onClick={handleAdd}
              aria-label={`Add ${product.name}`}
              animate={justAdded ? { scale: [1, 1.12, 1] } : {}}
              className="flex items-center justify-center flex-shrink-0 transition-all duration-150 active:scale-90"
              style={{
                width: 40,
                height: 40,
                minWidth: 40,
                minHeight: 40,
                maxWidth: 40,
                maxHeight: 40,
                aspectRatio: "1 / 1",
                borderRadius: "50%",
                background: C.primary,
                color: "#fff",
                border: "none",
                cursor: "pointer",
                padding: 0,
                flex: "0 0 auto",
              }}
            >
              <Plus size={16} strokeWidth={2.2} />
            </motion.button>
          ) : (
            <div 
              className="flex items-center flex-shrink-0"
              style={{ 
                height: 34,
                borderRadius: 10,
                border: `1px solid rgba(26,58,42,0.12)`,
                background: "#fff",
                boxShadow: "0 2px 6px -3px rgba(26,58,42,0.06)",
                overflow: "hidden",
                width: 88,
              }}
            >
              {/* Minus button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove();
                }}
                aria-label={`Remove one ${product.name}`}
                className="flex items-center justify-center transition-all duration-150 active:scale-90"
                style={{
                  width: 30,
                  height: "100%",
                  background: "transparent",
                  color: C.primary,
                  border: "none",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <Minus size={13} strokeWidth={2} />
              </button>

              {/* Quantity with subtle separators */}
              <div 
                className="flex items-center justify-center"
                style={{
                  width: 28,
                  height: "100%",
                  background: "transparent",
                  borderLeft: "1px solid rgba(26,58,42,0.08)",
                  borderRight: "1px solid rgba(26,58,42,0.08)",
                  flexShrink: 0,
                }}
              >
                <span 
                  style={{ 
                    fontSize: 13, 
                    fontWeight: 700, 
                    color: C.text,
                    lineHeight: 1,
                  }}
                >
                  {qty}
                </span>
              </div>

              {/* Plus button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAdd();
                }}
                aria-label={`Add another ${product.name}`}
                className="flex items-center justify-center transition-all duration-150 active:scale-90"
                style={{
                  width: 30,
                  height: "100%",
                  background: "transparent",
                  color: C.primary,
                  border: "none",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <Plus size={13} strokeWidth={2} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MobileProductRow({
  title,
  products,
  cart,
  onAdd,
  onRemove,
  onOpen,
}: {
  title: string;
  products: Product[];
  cart: Record<string, number>;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onOpen: (product: Product) => void;
}) {
  if (products.length === 0) return null;

  return (
    <section className="md:hidden mt-5">
      <div className="px-4 flex items-center justify-between mb-2.5">
        <h2 className="font-display text-[16px] font-extrabold" style={{ color: C.text }}>
          {title}
        </h2>
        <button className="text-[11px] font-bold inline-flex items-center gap-1" style={{ color: C.primary }}>
          See all
          <ArrowRight size={11} />
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto fade-scroll px-4 pb-1">
        {products.map((product) => (
          <MobileProductCard
            key={product.id}
            product={product}
            qty={cart[product.id] ?? 0}
            onAdd={() => onAdd(product.id)}
            onRemove={() => onRemove(product.id)}
            onOpen={() => onOpen(product)}
          />
        ))}
      </div>
    </section>
  );
}

function MobileProductSections({
  products,
  cart,
  onAdd,
  onRemove,
  onOpen,
}: {
  products: Product[];
  cart: Record<string, number>;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onOpen: (product: Product) => void;
}) {
  if (products.length === 0) {
    return (
      <div className="md:hidden px-4 mt-5">
        <div className="text-center py-10 rounded-[20px]" style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)" }}>
          <Search size={24} className="mx-auto mb-2" style={{ color: C.textLight }} />
          <p className="text-[13px] font-bold" style={{ color: C.text }}>No products found</p>
          <p className="text-[11px] mt-1" style={{ color: C.textSoft }}>Try another search or category.</p>
        </div>
      </div>
    );
  }

  const deals = products.filter((product) => product.prevPrice || product.category === "deals");
  const produce = products.filter((product) => product.category === "produce" || product.category === "organic");
  const meat = products.filter((product) => product.category === "meat");
  const staples = products.filter((product) => !deals.includes(product) && !produce.includes(product) && !meat.includes(product));
  const recommended = products.filter((product) => product.tag).concat(products.filter((product) => !product.tag)).slice(0, 8);

  return (
    <>
      <MobileProductRow title="Recommended for you" products={recommended} cart={cart} onAdd={onAdd} onRemove={onRemove} onOpen={onOpen} />
      <MobileProductRow title="Deals" products={deals} cart={cart} onAdd={onAdd} onRemove={onRemove} onOpen={onOpen} />
      <MobileProductRow title="Fresh produce" products={produce} cart={cart} onAdd={onAdd} onRemove={onRemove} onOpen={onOpen} />
      <MobileProductRow title="Meat and seafood" products={meat} cart={cart} onAdd={onAdd} onRemove={onRemove} onOpen={onOpen} />
      <MobileProductRow title="More grocery categories" products={staples} cart={cart} onAdd={onAdd} onRemove={onRemove} onOpen={onOpen} />
    </>
  );
}

function MobileCartBar({
  itemCount,
  subtotal,
  savings,
  onPress,
}: {
  itemCount: number;
  subtotal: number;
  savings: number;
  onPress: () => void;
}) {
  if (itemCount === 0) return null;

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
      className="md:hidden fixed left-3 right-3 z-40 bottom-[calc(80px+env(safe-area-inset-bottom))]"
    >
      <button
        onClick={onPress}
        className="w-full rounded-full px-4 py-3.5 flex items-center justify-between active:scale-[0.98] transition-transform"
        style={{ background: C.primary, color: "#fff", boxShadow: "0 12px 32px -12px rgba(26,58,42,0.5)" }}
      >
        <span className="flex items-center gap-2 text-[12px] font-extrabold min-w-0">
          <ShoppingBag size={15} />
          <span className="truncate">{itemCount} items · ${subtotal.toFixed(2)}</span>
          {savings > 0 && <span className="hidden min-[390px]:inline opacity-80">· Save ${savings.toFixed(2)}</span>}
        </span>
        <span className="flex items-center gap-1.5 text-[12px] font-black flex-shrink-0">
          Checkout
          <ArrowRight size={14} />
        </span>
      </button>
    </motion.div>
  );
}

function MobileCartSheet({
  isOpen,
  onClose,
  cartLines,
  itemCount,
  subtotal,
  deliveryFee,
  freeDelivery,
  savings,
  total,
  onAdd,
  onRemove,
  store,
}: {
  isOpen: boolean;
  onClose: () => void;
  cartLines: Array<{ product: Product; qty: number }>;
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  freeDelivery: boolean;
  savings: number;
  total: number;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  store: typeof STORES[0];
}) {
  const handleDrag = (event: any, info: PanInfo) => {
    if (info.offset.y > 80) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/40"
            onClick={onClose}
            style={{ backdropFilter: "blur(6px)" }}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 350, damping: 32 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 80 }}
            dragElastic={0.15}
            onDragEnd={handleDrag}
            className="fixed inset-x-0 bottom-0 z-50 rounded-t-[20px]"
            style={{
              background: "rgba(255,255,255,0.98)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              maxHeight: "85vh",
              boxShadow: "0 -16px 48px -16px rgba(0,0,0,0.1)",
            }}
          >
            <div className="flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing">
              <div className="w-10 h-1 rounded-full" style={{ background: "#D9DAD4" }} />
            </div>

            <div
              className="px-4 pb-[calc(16px+env(safe-area-inset-bottom))] overflow-y-auto"
              style={{ maxHeight: "calc(85vh - 16px)" }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-[17px] font-bold" style={{ color: C.text }}>
                  Your cart
                </span>
                <div className="flex items-center gap-2">
                  {savings > 0 && (
                    <div
                      className="flex items-center gap-1 rounded-full px-2.5 py-1"
                      style={{ background: C.primarySoft }}
                    >
                      <Sparkles size={9} style={{ color: C.primary }} />
                      <span style={{ fontSize: 9, fontWeight: 600, color: C.primary }}>
                        Save ${savings.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <span style={{ fontSize: 11, color: C.textSoft, fontWeight: 600 }}>{itemCount} items</span>
                </div>
              </div>

              {itemCount > 0 ? (
                <>
                  <div className="space-y-2.5 mb-4 max-h-44 overflow-y-auto fade-scroll">
                    {cartLines.map((l) => (
                      <div key={l.product.id} className="flex items-center gap-2.5 py-1.5">
                        <div
                          className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0"
                          style={{ background: "#F5F6F1" }}
                        >
                          <img src={l.product.img} alt={l.product.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div style={{ fontSize: 11.5, fontWeight: 600, color: C.text }} className="truncate">
                            {l.product.name}
                          </div>
                          <div style={{ fontSize: 10.5, color: C.textSoft }}>${l.product.price.toFixed(2)}</div>
                        </div>
                        <div
                          className="flex items-center gap-0.5 rounded-full px-1 py-0.5"
                          style={{ background: C.primarySoft }}
                        >
                          <button
                            onClick={() => onRemove(l.product.id)}
                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90"
                            style={{ background: C.primary, color: "#fff" }}
                          >
                            <Minus size={10} />
                          </button>
                          <span
                            style={{
                              fontSize: 11,
                              fontWeight: 700,
                              color: C.primary,
                              width: 14,
                              textAlign: "center",
                            }}
                          >
                            {l.qty}
                          </span>
                          <button
                            onClick={() => onAdd(l.product.id)}
                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90"
                            style={{ background: C.primary, color: "#fff" }}
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
                    <div className="flex items-center justify-between">
                      <span style={{ fontSize: 12, color: C.textSoft, fontWeight: 500 }}>Subtotal</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: C.text }}>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span style={{ fontSize: 12, color: C.textSoft, fontWeight: 500 }}>Delivery</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: C.text }}>
                        {freeDelivery ? "Free" : `$${deliveryFee.toFixed(2)}`}
                      </span>
                    </div>
                    {savings > 0 && (
                      <div className="flex items-center justify-between">
                        <span style={{ fontSize: 12, color: C.textSoft, fontWeight: 500 }}>NYVO savings</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: C.primary }}>
                          -${savings.toFixed(2)}
                        </span>
                      </div>
                    )}
                    <div className="pt-3 mt-0.5" style={{ borderTop: `1px solid ${C.border}` }}>
                      <div className="flex items-center justify-between">
                        <span className="font-display" style={{ fontSize: 14, fontWeight: 800, color: C.text }}>
                          Total
                        </span>
                        <span className="font-display" style={{ fontSize: 18, fontWeight: 800, color: C.primary }}>
                          ${total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-2 mt-3 px-3 py-2 rounded-xl"
                    style={{ background: C.primarySoft }}
                  >
                    <Truck size={12} style={{ color: C.primary }} />
                    <span style={{ fontSize: 10.5, color: C.text }}>
                      {freeDelivery ? "Free delivery" : `$${deliveryFee.toFixed(2)} delivery`} · {store.eta}
                    </span>
                  </div>

                  <button
                    className="w-full rounded-xl py-3.5 mt-4 text-[13px] font-bold transition-all duration-200 active:scale-[0.98]"
                    style={{
                      background: C.primary,
                      color: "#fff",
                      boxShadow: "0 8px 24px -8px rgba(26,58,42,0.35)",
                      minHeight: 48,
                    }}
                  >
                    Checkout
                  </button>

                  <button
                    onClick={onClose}
                    className="w-full rounded-xl py-3 mt-1.5 text-[12px] font-semibold transition-all duration-200 active:scale-[0.98]"
                    style={{ color: C.textSoft, minHeight: 44 }}
                  >
                    Continue Shopping
                  </button>
                </>
              ) : (
                <div className="text-center py-12">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: C.bg }}
                  >
                    <ShoppingBag size={28} style={{ color: C.textSoft }} />
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: C.text }}>Your cart is empty</p>
                  <p style={{ fontSize: 11.5, color: C.textSoft, marginTop: 3 }}>Add items to get started</p>
                  <button
                    onClick={onClose}
                    className="mt-4 rounded-full px-6 py-2.5 text-[11.5px] font-semibold transition-all duration-200 active:scale-95"
                    style={{ background: C.primarySoft, color: C.primary, minHeight: 38 }}
                  >
                    Start Shopping
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function MobileProductDrawer({
  product,
  qty,
  onClose,
  onAdd,
  onRemove,
}: {
  product: Product | null;
  qty: number;
  onClose: () => void;
  onAdd: () => void;
  onRemove: () => void;
}) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {product && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/40"
            onClick={onClose}
            style={{ backdropFilter: "blur(6px)" }}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 350, damping: 32 }}
            className="fixed inset-x-0 bottom-0 z-50 rounded-t-[20px]"
            style={{
              background: "rgba(255,255,255,0.98)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              maxHeight: "92vh",
              boxShadow: "0 -16px 48px -16px rgba(0,0,0,0.12)",
            }}
          >
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full" style={{ background: "#D9DAD4" }} />
            </div>

            <div className="overflow-y-auto" style={{ maxHeight: "calc(92vh - 16px)" }}>
              <div
                className="relative w-full overflow-hidden"
                style={{ aspectRatio: "16/9", background: "#F5F6F1" }}
              >
                <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                {product.prevPrice && (
                  <div
                    className="absolute top-3 right-3 rounded-full px-2.5 py-1 text-[9px] font-bold"
                    style={{ background: "rgba(194,80,59,0.95)", color: "#fff" }}
                  >
                    {Math.round((1 - product.price / product.prevPrice) * 100)}% OFF
                  </div>
                )}
                <button
                  onClick={onClose}
                  className="absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90"
                  style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(6px)" }}
                >
                  <X size={15} style={{ color: C.text }} />
                </button>
              </div>

              <div className="p-4 pb-[calc(16px+env(safe-area-inset-bottom))]">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0 pr-3">
                    <h3 className="font-display text-[19px] font-bold" style={{ color: C.text }}>
                      {product.name}
                    </h3>
                    <p style={{ fontSize: 11.5, color: C.textSoft, marginTop: 1 }}>
                      {product.brand} · {product.weight}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star size={11} style={{ color: C.gold }} className="fill-current" />
                      <span style={{ fontSize: 11, color: C.textSoft }}>{product.rating}</span>
                      <span style={{ fontSize: 10, color: C.textLight }}>
                        ({product.reviews.toLocaleString()})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mt-3">
                  <span className="font-display text-[24px] font-bold" style={{ color: C.text }}>
                    ${product.price.toFixed(2)}
                  </span>
                  {product.prevPrice && (
                    <span style={{ fontSize: 13, color: C.textLight, textDecoration: "line-through" }}>
                      ${product.prevPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                {product.tag && (
                  <div
                    className="rounded-xl mt-3 px-3 py-2 flex items-center gap-1.5"
                    style={{ background: C.primarySoft }}
                  >
                    <Sparkles size={11} style={{ color: C.primary }} />
                    <span style={{ fontSize: 11, fontWeight: 600, color: C.primary }}>{product.tag}</span>
                  </div>
                )}

                {qty === 0 ? (
                  <button
                    onClick={onAdd}
                    className="w-full rounded-xl py-3.5 mt-4 text-[14px] font-bold transition-all duration-200 active:scale-[0.98]"
                    style={{
                      background: C.primary,
                      color: "#fff",
                      boxShadow: "0 6px 20px -8px rgba(26,58,42,0.35)",
                      minHeight: 48,
                    }}
                  >
                    Add to cart · ${product.price.toFixed(2)}
                  </button>
                ) : (
                  <div
                    className="flex items-center justify-between mt-4 p-3 rounded-xl"
                    style={{ background: C.primarySoft, minHeight: 48 }}
                  >
                    <button
                      onClick={onRemove}
                      className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90"
                      style={{ background: C.primary, color: "#fff" }}
                    >
                      <Minus size={15} />
                    </button>
                    <span style={{ fontSize: 16, fontWeight: 700, color: C.primary }}>{qty} in cart</span>
                    <button
                      onClick={onAdd}
                      className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90"
                      style={{ background: C.primary, color: "#fff" }}
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                )}

                <div className="mt-5 pt-4" style={{ borderTop: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: 11.5, color: C.textSoft, lineHeight: 1.5 }}>
                    <span style={{ fontWeight: 600, color: C.text }}>Delivery:</span> Arrives in {product.eta} from your selected store.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Main screen                                                        */
/* ------------------------------------------------------------------ */

export default function Grocery() {
  const [storeId, setStoreId] = useState("walmart");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({ p1: 1, p3: 1, p5: 2, p7: 1 });
  const [openProduct, setOpenProduct] = useState<Product | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [showCart, setShowCart] = useState(false);

  const store = STORES.find((s) => s.id === storeId) ?? STORES[1];

  const productMap = useMemo(() => Object.fromEntries(PRODUCTS.map((p) => [p.id, p])), []);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory = category ? p.category === category : true;
      const matchesSearch = search
        ? p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())
        : true;
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const cartLines = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ product: productMap[id], qty }))
    .filter((l) => l.product);

  const itemCount = cartLines.reduce((s, l) => s + l.qty, 0);
  const subtotal = cartLines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const savings = STORE_TOTALS[storeId]?.save ?? 0;
  const freeDelivery = subtotal >= store.freeDeliveryOver;
  const deliveryFee = freeDelivery ? 0 : store.deliveryFee;
  const total = Math.max(0, subtotal + deliveryFee - savings);

  const addItem = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const removeItem = (id: string) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) - 1) }));

  const lowPantry = PANTRY_ITEMS.filter((i) => i.status === "soon" || i.status === "urgent").slice(0, 8);

  return (
    <div style={{ background: C.bg }}>
      {/* ============================== DESKTOP VIEW (unchanged) ============================== */}
      <div className="hidden md:block -m-0 pb-40 md:pb-32">
        <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
          <div>
            <h1
              className="font-display tracking-tight"
              style={{ fontSize: 48, fontWeight: 800, color: C.primary, lineHeight: 1.05 }}
            >
              Grocery List
            </h1>
            <p style={{ fontSize: 15, color: C.textSoft, marginTop: 8 }}>
              Good evening, Victoria! 👋 Let's shop smarter and eat healthier.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              className="w-11 h-11 rounded-full flex items-center justify-center relative transition-all duration-150 hover:-translate-y-0.5"
              style={{ background: C.card, border: `1px solid ${C.border}` }}
            >
              <Bell size={17} style={{ color: C.text }} />
              <span
                className="absolute top-2.5 right-3 w-2 h-2 rounded-full"
                style={{ background: C.primary, boxShadow: "0 0 0 2px #fff" }}
              />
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
              Today, May 19
              <ChevronDown size={13} style={{ color: C.textSoft }} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-7 items-start">
          <div className="space-y-8 min-w-0">
            <div className="flex gap-3 flex-wrap">
              <FilterCard icon={SlidersHorizontal} label="Filter" value="All Items" />
              <FilterCard icon={ArrowUpDown} label="Sort By" value="Relevance" />
              <StoreDropdown stores={STORES} activeId={storeId} onSelect={setStoreId} />
              <FilterCard icon={Truck} label="Delivery" value="Deliver to Me" />
            </div>

            <div
              className="flex items-center gap-3 px-5"
              style={{
                background: C.card,
                borderRadius: 18,
                height: 60,
                boxShadow: "0 6px 20px -14px rgba(16,24,40,0.18)",
              }}
            >
              <Search size={18} style={{ color: C.textSoft }} className="flex-shrink-0" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for items..."
                className="outline-none text-[14.5px] bg-transparent flex-1 min-w-0"
              />
            </div>

            <div
              className="p-6"
              style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 24, boxShadow: "0 1px 2px rgba(16,24,40,0.03)" }}
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle size={17} style={{ color: "#C98A2C" }} />
                  <span className="font-display" style={{ fontSize: 19, fontWeight: 700, color: C.text }}>
                    You're Running Low On...
                  </span>
                </div>
                <button
                  className="inline-flex items-center gap-1 flex-shrink-0"
                  style={{ fontSize: 13, fontWeight: 700, color: C.primary }}
                >
                  View Pantry
                  <ArrowRight size={13} />
                </button>
              </div>
              <div className="flex gap-4 overflow-x-auto fade-scroll pb-1">
                {lowPantry.map((item) => (
                  <LowPantryCard
                    key={item.name}
                    name={item.name}
                    qty={item.qty}
                    img={item.img}
                    emoji={item.icon}
                    onAdd={() => { }}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-end justify-between gap-4 mb-1">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: C.primarySoft, color: C.primary }}
                  >
                    <ShoppingBasket size={20} />
                  </div>
                  <div>
                    <h2 className="font-display" style={{ fontSize: 26, fontWeight: 800, color: C.text, lineHeight: 1.15 }}>
                      Main Market
                    </h2>
                    <p style={{ fontSize: 13.5, color: C.textSoft, marginTop: 2 }}>
                      Fresh picks, everyday staples, and today's best prices.
                    </p>
                  </div>
                </div>
                <span style={{ fontSize: 13, color: C.textSoft, fontWeight: 600, flexShrink: 0 }}>
                  {filtered.length} item{filtered.length === 1 ? "" : "s"}
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto fade-scroll py-5">
                <button
                  onClick={() => setCategory(null)}
                  className="flex-shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200"
                  style={{
                    background: category === null ? C.primary : "#F3F3EE",
                    color: category === null ? "#fff" : C.textSoft,
                  }}
                >
                  All
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCategory(c.id)}
                    className="flex-shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 flex items-center gap-1.5"
                    style={{
                      background: category === c.id ? C.primary : "#F3F3EE",
                      color: category === c.id ? "#fff" : C.textSoft,
                    }}
                  >
                    <span>{c.emoji}</span>
                    {c.label}
                  </button>
                ))}
              </div>

              {filtered.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filtered.map((p) => (
                    <MarketProductCard
                      key={p.id}
                      product={p}
                      qty={cart[p.id] ?? 0}
                      onAdd={() => addItem(p.id)}
                      onRemove={() => removeItem(p.id)}
                      onOpen={() => setOpenProduct(p)}
                    />
                  ))}
                </div>
              ) : (
                <div
                  className="text-center py-16"
                  style={{ color: C.textSoft, fontSize: 13.5, background: C.card, borderRadius: 20, border: `1px solid ${C.border}` }}
                >
                  No products match "{search}".
                </div>
              )}
            </div>
          </div>

          <div
            className="lg:sticky lg:top-6 p-6"
            style={{
              background: C.card,
              borderRadius: 24,
              boxShadow: "0 20px 50px -30px rgba(20,26,18,0.35)",
            }}
          >
            <div className="flex items-center justify-between mb-5">
              <span className="font-display" style={{ fontSize: 18, fontWeight: 700, color: C.text }}>
                Order Summary
              </span>
              <span style={{ fontSize: 12.5, color: C.textSoft, fontWeight: 600 }}>
                {itemCount} Item{itemCount === 1 ? "" : "s"}
              </span>
            </div>

            <div className="flex items-center justify-between mb-4">
              <span style={{ fontSize: 13, color: C.textSoft, fontWeight: 500 }}>Store</span>
              <span
                className="rounded-full font-bold"
                style={{ background: store.brandTint, color: store.brandColor, fontSize: 13, padding: "6px 14px" }}
              >
                {store.name}
              </span>
            </div>

            <div
              className="flex items-start gap-2.5 px-4 py-3.5 mb-5"
              style={{ background: C.success, borderRadius: 14 }}
            >
              <Sparkles size={14} style={{ color: C.primary }} className="flex-shrink-0 mt-0.5" />
              <span style={{ fontSize: 12, color: C.text, lineHeight: 1.5 }}>
                NYVO selected {store.name} as the best value based on today's pricing.
              </span>
            </div>

            {itemCount > 0 && (
              <div className="space-y-2 mb-5 max-h-40 overflow-y-auto fade-scroll pr-1">
                {cartLines.map((l) => (
                  <div key={l.product.id} className="flex items-center justify-between text-[12.5px]">
                    <span className="truncate pr-2" style={{ color: C.textSoft }}>
                      {l.qty} × {l.product.name}
                    </span>
                    <span style={{ fontWeight: 600, color: C.text }} className="flex-shrink-0">
                      ${(l.product.price * l.qty).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-3 pt-4" style={{ borderTop: `1px solid ${C.border}` }}>
              <SummaryRow label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
              <SummaryRow label="Delivery" value={freeDelivery ? "Free" : `$${deliveryFee.toFixed(2)}`} />
              {savings > 0 && <SummaryRow label="NYVO savings" value={`-$${savings.toFixed(2)}`} />}
            </div>

            <div className="pt-4 mt-4" style={{ borderTop: `1px solid ${C.border}` }}>
              <SummaryRow label="Estimated Total" value={`$${total.toFixed(2)}`} big />
            </div>

            <div className="pt-5 mt-5 space-y-3.5" style={{ borderTop: `1px solid ${C.border}` }}>
              <span className="font-display" style={{ fontSize: 15, fontWeight: 700, color: C.text }}>
                Delivery Details
              </span>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: 12.5, color: C.textSoft }}>Delivery Address</span>
                <span className="flex items-center gap-1.5" style={{ fontSize: 12.5, fontWeight: 600, color: C.text }}>
                  Home
                  <Edit3 size={11} style={{ color: C.textSoft }} />
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: 12.5, color: C.textSoft }}>Delivery Time</span>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: C.text }}>{store.eta}</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: 12.5, color: C.textSoft }}>Delivery Fee</span>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: C.text }}>
                  {freeDelivery ? "Free" : `$${deliveryFee.toFixed(2)}`}
                </span>
              </div>
            </div>

            <button
              className="w-full flex items-center justify-center gap-2 mt-6 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
              style={{
                background: C.primary,
                color: "#fff",
                borderRadius: 16,
                height: 60,
                fontSize: 15,
                fontWeight: 700,
                boxShadow: "0 12px 28px -12px rgba(31,92,46,0.55)",
              }}
            >
              Continue to Checkout
              <ArrowRight size={16} />
            </button>
            <button
              className="w-full flex items-center justify-center gap-2 mt-3 transition-all duration-200 hover:-translate-y-0.5"
              style={{
                border: `1px solid ${C.border}`,
                color: C.text,
                borderRadius: 16,
                height: 50,
                fontSize: 13.5,
                fontWeight: 700,
                background: "transparent",
              }}
            >
              <Share2 size={14} />
              Share List
            </button>
          </div>
        </div>

        {itemCount > 0 && (
          <div className="lg:hidden fixed bottom-24 left-3 right-3 z-30">
            <button
              className="w-full rounded-full px-5 py-4 flex items-center justify-between"
              style={{ background: C.primary, color: "#fff", boxShadow: "0 14px 34px -14px rgba(20,26,18,0.5)" }}
            >
              <span className="flex items-center gap-2 text-[13.5px] font-semibold">
                <Star size={14} />
                {itemCount} item{itemCount === 1 ? "" : "s"} · ${subtotal.toFixed(2)}
              </span>
              <span className="flex items-center gap-1.5 text-[13.5px] font-bold">
                <Sparkles size={14} />
                Checkout
              </span>
            </button>
          </div>
        )}

        <ProductDrawer
          product={openProduct}
          qty={openProduct ? cart[openProduct.id] ?? 0 : 0}
          onClose={() => setOpenProduct(null)}
          onAdd={() => openProduct && addItem(openProduct.id)}
          onRemove={() => openProduct && removeItem(openProduct.id)}
        />

        <ActionDock />
      </div>

      {/* ============================== PREMIUM MOBILE VIEW ============================== */}
      <div className="md:hidden pb-40">
        <MobileGroceryHeader search={search} onSearch={setSearch} />
        <MobileStoreSection stores={STORES} activeId={storeId} onSelect={setStoreId} />
        <MobileCategoryChips categories={CATEGORIES} active={category} onSelect={setCategory} />

        <MobileProductSections
          products={filtered}
          cart={cart}
          onAdd={addItem}
          onRemove={removeItem}
          onOpen={setOpenProduct}
        />

        <MobileCartBar
          itemCount={itemCount}
          subtotal={subtotal}
          savings={savings}
          onPress={() => setShowCart(true)}
        />

        <MobileCartSheet
          isOpen={showCart}
          onClose={() => setShowCart(false)}
          cartLines={cartLines}
          itemCount={itemCount}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          freeDelivery={freeDelivery}
          savings={savings}
          total={total}
          onAdd={addItem}
          onRemove={removeItem}
          store={store}
        />

        <MobileProductDrawer
          product={openProduct}
          qty={openProduct ? cart[openProduct.id] ?? 0 : 0}
          onClose={() => setOpenProduct(null)}
          onAdd={() => openProduct && addItem(openProduct.id)}
          onRemove={() => openProduct && removeItem(openProduct.id)}
        />

        <div className="h-4" />
      </div>
    </div>
  );
}
