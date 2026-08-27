import { Star, Truck, ShoppingBag, Sparkles, Check } from "lucide-react";
import StoreIcon from "./StoreIcon";
import { useCountUp } from "../../hooks/useCountUp";
import type { GroceryStore } from "../../data/grocery";

interface Props {
  store: GroceryStore;
  price: number;
  save: number;
  selected: boolean;
  onSelect: () => void;
}

export default function FeaturedStoreCard({ store, price, save, selected, onSelect }: Props) {
  const animPrice = useCountUp(price);
  const animSave = useCountUp(save);

  return (
    <div
      className={`relative rounded-[24px] p-6 md:p-7 transition-all duration-[250ms] ease-out ${
        selected
          ? "bg-[#F2F8EF] border-2 border-green-700 shadow-[0_12px_36px_-12px_rgba(31,95,44,0.35)] scale-[1.01]"
          : "bg-white border border-line softshadow hover:shadow-[0_8px_28px_-10px_rgba(20,26,18,0.18)]"
      }`}
    >
      {store.nyvoPick && (
        <div className="inline-flex items-center gap-1.5 chip bg-green-700 text-white text-[11px] font-semibold mb-4">
          <Sparkles size={11} />
          NYVO Pick
        </div>
      )}

      {selected && (
        <div className="absolute top-6 right-6 flex items-center gap-2">
          <span className="chip bg-white border border-green-700 text-green-700 text-[11px] font-semibold">
            Currently Selected
          </span>
          <span className="w-7 h-7 rounded-full bg-green-700 text-white flex items-center justify-center animate-[fadeIn_0.3s_ease]">
            <Check size={15} strokeWidth={3} />
          </span>
        </div>
      )}

      <div className="flex items-start gap-4">
        <StoreIcon store={store} size={56} />
        <div className="min-w-0">
          <div className="font-display font-extrabold text-[22px] leading-tight">{store.name}</div>
          <div className="flex items-center gap-2.5 text-[13px] text-ink-soft mt-1">
            <span className="flex items-center gap-1">
              <Star size={13} className="text-amber fill-amber" />
              {store.rating}
            </span>
            <span>·</span>
            <span>{store.eta}</span>
          </div>
        </div>
      </div>

      <p className="text-[13px] text-ink-soft mt-4 max-w-sm">
        {store.nyvoPick
          ? "Best value based on today's prices and your shopping habits."
          : store.insight}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
        <div>
          <div className="text-[10.5px] text-ink-soft uppercase tracking-wide font-semibold mb-0.5">Price</div>
          <div className="font-display font-extrabold text-[17px]">${animPrice.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[10.5px] text-ink-soft uppercase tracking-wide font-semibold mb-0.5">Savings</div>
          <div className="font-display font-extrabold text-[17px] text-green-700">
            {save > 0 ? `-$${animSave.toFixed(2)}` : "—"}
          </div>
        </div>
        <div>
          <div className="text-[10.5px] text-ink-soft uppercase tracking-wide font-semibold mb-0.5">Delivery</div>
          <div className="font-display font-extrabold text-[17px]">{store.eta}</div>
        </div>
        <div>
          <div className="text-[10.5px] text-ink-soft uppercase tracking-wide font-semibold mb-0.5">Items</div>
          <div className="font-display font-extrabold text-[17px]">
            {store.itemsAvailable}/{store.itemsTotal}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-5 text-[12px] text-ink-soft">
        <span className="flex items-center gap-1.5">
          <Truck size={13} />
          {store.deliveryFee === 0 ? "Free delivery" : `$${store.deliveryFee.toFixed(2)} delivery`} over $
          {store.freeDeliveryOver}
        </span>
        <span className="flex items-center gap-1.5">
          <ShoppingBag size={13} />
          {store.itemsAvailable} of {store.itemsTotal} items available
        </span>
      </div>

      <button
        onClick={onSelect}
        className={`w-full rounded-2xl py-3.5 text-[14.5px] font-bold mt-6 transition-transform duration-200 hover:scale-[1.01] ${
          selected ? "btn-primary" : "btn-ghost"
        }`}
      >
        {selected ? `Continue with ${store.name}` : `Shop ${store.name}`}
      </button>
    </div>
  );
}
