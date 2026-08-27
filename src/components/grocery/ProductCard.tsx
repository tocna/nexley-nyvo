import { Star, Plus, Minus } from "lucide-react";
import type { Product } from "../../data/grocery";

interface Props {
  product: Product;
  qty: number;
  onAdd: () => void;
  onRemove: () => void;
  onOpen: () => void;
}

export default function ProductCard({ product, qty, onAdd, onRemove, onOpen }: Props) {
  return (
    <div className="flex-shrink-0 w-[196px] group">
      <button onClick={onOpen} className="block w-full text-left">
        <div className="relative rounded-[22px] overflow-hidden bg-[#F6F6F1] aspect-square shadow-[0_1px_2px_rgba(20,26,18,0.04),0_10px_24px_-14px_rgba(20,26,18,0.18)] transition-shadow duration-300 group-hover:shadow-[0_14px_34px_-16px_rgba(20,26,18,0.28)]">
          <img
            src={product.img}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {product.prevPrice && (
            <div className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur px-2.5 py-1 text-[10.5px] font-bold text-red">
              Sale
            </div>
          )}
        </div>
        <div className="pt-3 px-0.5">
          <div className="font-display font-bold text-[13.5px] leading-snug line-clamp-1">{product.name}</div>
          <div className="text-[11.5px] text-ink-soft mt-0.5">
            {product.brand} · {product.weight}
          </div>
          <div className="flex items-center gap-1 text-[10.5px] text-ink-soft mt-1">
            <Star size={10} className="text-amber fill-amber" />
            {product.rating}
            <span className="text-ink-soft/60">({product.reviews.toLocaleString()})</span>
          </div>
          {product.tag && <div className="text-[10.5px] text-green-700 font-semibold mt-1">{product.tag}</div>}
        </div>
      </button>

      <div className="flex items-center justify-between mt-2.5 px-0.5">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display font-extrabold text-[15px]">${product.price.toFixed(2)}</span>
          {product.prevPrice && (
            <span className="text-[11px] text-ink-soft/70 line-through">${product.prevPrice.toFixed(2)}</span>
          )}
        </div>

        {qty === 0 ? (
          <button
            onClick={onAdd}
            aria-label={`Add ${product.name}`}
            className="w-8 h-8 rounded-full bg-green-700 text-white flex items-center justify-center transition-transform duration-150 hover:scale-110 active:scale-95"
          >
            <Plus size={15} />
          </button>
        ) : (
          <div className="flex items-center gap-1.5 bg-green-700 rounded-full px-1 py-1">
            <button
              onClick={onRemove}
              className="w-6 h-6 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <Minus size={12} />
            </button>
            <span className="text-[12px] font-bold text-white w-3 text-center">{qty}</span>
            <button
              onClick={onAdd}
              className="w-6 h-6 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <Plus size={12} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}