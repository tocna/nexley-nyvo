import { useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import BrandBadge from "./BrandBadge";
import { useCountUp } from "../../hooks/useCountUp";
import type { GroceryStore } from "../../data/grocery";

interface Props {
  stores: GroceryStore[];
  totals: Record<string, { total: number; save?: number }>;
  activeId: string;
  onSelect: (id: string) => void;
}

export default function ShoppingFromCard({ stores, totals, activeId, onSelect }: Props) {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const active = stores.find((s) => s.id === activeId)!;
  const total = totals[activeId]?.total ?? 0;
  const save = totals[activeId]?.save ?? 0;
  const animTotal = useCountUp(total);

  return (
    <div className="relative rounded-[28px] bg-gradient-to-br from-[#F5FAF2] via-white to-white p-7 md:p-9 shadow-[0_20px_50px_-24px_rgba(31,95,44,0.28)] overflow-hidden">
      <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-green-100/40 blur-2xl pointer-events-none" />

      <div className="relative flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-1.5 text-[12px] font-semibold text-green-700">
          <Sparkles size={13} />
          NYVO picked this for you
        </div>
        {save > 0 && (
          <div className="text-[12px] font-semibold text-green-700 bg-green-100/70 rounded-full px-3 py-1">
            Save ${save.toFixed(2)} vs. other stores
          </div>
        )}
      </div>

      <div className="relative mt-4 flex items-center gap-3">
        <BrandBadge store={active} size="lg" />
      </div>

      <p className="relative mt-4 max-w-lg text-[15px] leading-relaxed text-ink">
        Your whole cart is ready at <span className="font-semibold">{active.name}</span> for{" "}
        <span className="font-semibold">${animTotal.toFixed(2)}</span>, arriving in{" "}
        <span className="font-semibold">{active.eta}</span>.{" "}
        <span className="text-ink-soft">
          {active.itemsAvailable} of {active.itemsTotal} items are in stock right now
          {active.deliveryFee === 0 ? ", and delivery is free on this order." : "."}
        </span>
      </p>

      <div className="relative flex flex-wrap items-center gap-3 mt-6">
        <button className="btn-primary rounded-full px-6 py-3 text-[14px] font-bold transition-transform duration-200 hover:scale-[1.02]">
          Continue with {active.name}
        </button>
        <button
          onClick={() => setSwitcherOpen((v) => !v)}
          className="text-[13px] font-semibold text-ink-soft hover:text-ink flex items-center gap-1 px-2 py-2 transition-colors"
        >
          Shop a different store
          <ChevronDown size={14} className={`transition-transform duration-200 ${switcherOpen ? "rotate-180" : ""}`} />
        </button>
      </div>

      {switcherOpen && (
        <div className="relative mt-5 pt-5 border-t border-black/5 flex flex-wrap gap-2 animate-[fadeIn_0.25s_ease]">
          {stores
            .filter((s) => s.id !== activeId)
            .map((s) => {
              const t = totals[s.id];
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    onSelect(s.id);
                    setSwitcherOpen(false);
                  }}
                  className="flex items-center gap-2.5 rounded-2xl bg-white pl-2 pr-3.5 py-2 shadow-[0_2px_10px_-4px_rgba(20,26,18,0.15)] hover:shadow-[0_6px_18px_-6px_rgba(20,26,18,0.2)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <BrandBadge store={s} size="sm" />
                  <span className="text-[12.5px] font-semibold text-ink-soft">${t?.total.toFixed(2)}</span>
                  <span className="text-[11px] text-ink-soft">· {s.eta}</span>
                </button>
              );
            })}
        </div>
      )}
    </div>
  );
}
