import { Star, Check } from "lucide-react";
import StoreIcon from "./StoreIcon";
import type { GroceryStore } from "../../data/grocery";

interface Props {
  store: GroceryStore;
  price: number;
  selected: boolean;
  onSelect: () => void;
}

export default function CompactStoreCard({ store, price, selected, onSelect }: Props) {
  return (
    <button
      onClick={onSelect}
      className={`relative text-left rounded-[20px] p-4 flex-1 min-w-[160px] transition-all duration-[250ms] ease-out ${
        selected
          ? "bg-[#F2F8EF] border-2 border-green-700 shadow-[0_8px_24px_-10px_rgba(31,95,44,0.35)]"
          : "bg-white border border-line softshadow hover:-translate-y-0.5 hover:shadow-[0_6px_20px_-8px_rgba(20,26,18,0.15)]"
      }`}
    >
      {selected && (
        <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-green-700 text-white flex items-center justify-center animate-[fadeIn_0.3s_ease]">
          <Check size={11} strokeWidth={3} />
        </span>
      )}
      <div className="flex items-center gap-3 mb-3">
        <StoreIcon store={store} size={38} />
        <div className="min-w-0">
          <div className="font-display font-bold text-[14px] leading-tight truncate">{store.name}</div>
          <div className="flex items-center gap-1 text-[11px] text-ink-soft">
            <Star size={10} className="text-amber fill-amber" />
            {store.rating} · {store.eta}
          </div>
        </div>
      </div>
      <p className="text-[11px] text-ink-soft leading-snug mb-2 line-clamp-2">{store.insight}</p>
      <div className="font-display font-extrabold text-[15px]">${price.toFixed(2)}</div>
    </button>
  );
}
