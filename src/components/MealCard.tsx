import { Clock, Flame, Leaf, Check } from "lucide-react";
import type { Meal } from "../types";

export function ReasonChip({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1.5 text-[12px] text-green-700">
      <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0" />
      {children}
    </div>
  );
}

interface Props {
  meal: Meal;
  compact?: boolean;
}

export default function MealCard({ meal, compact }: Props) {
  return (
    <div className="card softshadow overflow-hidden flex-shrink-0" style={{ width: compact ? 250 : 300 }}>
      <div className="h-36 w-full relative">
        <img src={meal.img} alt={meal.title} className="w-full h-full object-cover" />
        <div className="absolute top-2 right-2 chip bg-white/90 backdrop-blur">{meal.cost}</div>
      </div>
      <div className="p-3.5">
        <div className="font-display font-bold text-[15px] mb-1.5 leading-snug">{meal.title}</div>
        <div className="flex items-center gap-3 text-[11.5px] text-ink-soft mb-2.5">
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {meal.time}
          </span>
          <span className="flex items-center gap-1">
            <Flame size={12} />
            {meal.cal} kcal
          </span>
          <span className="flex items-center gap-1">
            <Leaf size={12} />
            {meal.protein}g P
          </span>
        </div>
        <div className="space-y-1 mb-3">
          {meal.reasons.slice(0, 2).map((r, i) => (
            <ReasonChip key={i}>{r}</ReasonChip>
          ))}
        </div>
        <div className="flex gap-1.5 flex-wrap mb-3">
          {meal.have.map((h) => (
            <span key={h} className="chip bg-green-50 text-green-700">
              <Check size={10} />
              {h}
            </span>
          ))}
          {meal.missing.map((h) => (
            <span key={h} className="chip bg-amber-100 text-amber">
              +{h}
            </span>
          ))}
        </div>
        <button className="btn-primary w-full rounded-xl py-2 text-[13px] font-semibold">
          View recipe
        </button>
      </div>
    </div>
  );
}
