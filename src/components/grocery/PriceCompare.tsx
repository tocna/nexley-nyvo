import { Check } from "lucide-react";
import type { GroceryStore } from "../../data/grocery";

interface Props {
  stores: GroceryStore[];
  totals: Record<string, { total: number; save?: number }>;
  active: string;
  onSelect: (id: string) => void;
}

export default function PriceCompare({ stores, totals, active, onSelect }: Props) {
  return (
    <div className="card softshadow p-4">
      <div className="text-[12px] font-bold text-ink-soft uppercase tracking-wide mb-3">Your cart, compared</div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {stores.map((s) => {
          const t = totals[s.id];
          const isActive = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onSelect(s.id)}
              className={`rounded-xl border p-3 text-left transition-all duration-200 ${
                isActive ? "border-green-700 bg-green-50" : "border-line hover:bg-paper"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[12.5px] font-semibold">{s.name}</span>
                {isActive && <Check size={13} className="text-green-700" />}
              </div>
              <div className="font-display font-extrabold text-[15px]">${t.total.toFixed(2)}</div>
              {t.save ? (
                <div className="text-[10.5px] text-green-700 font-semibold mt-0.5">Save ${t.save.toFixed(2)}</div>
              ) : (
                <div className="text-[10.5px] text-ink-soft mt-0.5">&nbsp;</div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
