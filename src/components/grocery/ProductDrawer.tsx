import { X, Star, Plus, Minus, Sparkles } from "lucide-react";
import type { Product } from "../../data/grocery";

interface Props {
  product: Product | null;
  qty: number;
  onClose: () => void;
  onAdd: () => void;
  onRemove: () => void;
}

export default function ProductDrawer({ product, qty, onClose, onAdd, onRemove }: Props) {
  if (!product) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full max-w-md h-full bg-white overflow-y-auto fade-scroll shadow-2xl animate-[fadeIn_0.25s_ease]">
        <div className="relative h-64 w-full bg-paper">
          <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center"
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-6 space-y-5">
          <div>
            <div className="font-display font-extrabold text-[20px] leading-snug">{product.name}</div>
            <div className="text-[13px] text-ink-soft mt-0.5">
              {product.brand} · {product.weight}
            </div>
            <div className="flex items-center gap-1 text-[12.5px] text-ink-soft mt-1.5">
              <Star size={13} className="text-amber fill-amber" />
              {product.rating} ({product.reviews.toLocaleString()} reviews)
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-[24px]">${product.price.toFixed(2)}</span>
            {product.prevPrice && (
              <span className="text-[14px] text-ink-soft line-through">${product.prevPrice.toFixed(2)}</span>
            )}
          </div>

          {product.tag && (
            <div className="rounded-xl bg-green-50 text-green-700 text-[12.5px] font-semibold px-3.5 py-2.5 flex items-center gap-2">
              <Sparkles size={14} />
              NYVO: {product.tag}
            </div>
          )}

          {qty === 0 ? (
            <button
              onClick={onAdd}
              className="btn-primary w-full rounded-xl py-3 text-[14px] font-bold flex items-center justify-center gap-2"
            >
              <Plus size={16} />
              Add to cart
            </button>
          ) : (
            <div className="flex items-center justify-between bg-green-50 rounded-xl px-3 py-2">
              <button onClick={onRemove} className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-green-700">
                <Minus size={15} />
              </button>
              <span className="text-[15px] font-bold text-green-700">{qty} in cart</span>
              <button onClick={onAdd} className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-green-700">
                <Plus size={15} />
              </button>
            </div>
          )}

          <div className="pt-5 border-t border-black/[0.06] space-y-4 text-[12.5px] text-ink-soft leading-relaxed">
            <div>
              <div className="font-semibold text-ink mb-1">Delivery</div>
              Estimated arrival in {product.eta} from your selected store.
            </div>
            <div>
              <div className="font-semibold text-ink mb-1">Nutrition & ingredients</div>
              Detailed nutrition facts and ingredient list will appear here once connected to product data.
            </div>
            <div>
              <div className="font-semibold text-ink mb-1">Frequently bought together</div>
              NYVO will suggest complementary items based on your pantry and meal plan.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}