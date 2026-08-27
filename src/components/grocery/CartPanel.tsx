import { ArrowRight } from "lucide-react";
import BrandBadge from "./BrandBadge";
import type { GroceryStore, Product } from "../../data/grocery";

interface CartLine {
  product: Product;
  qty: number;
}

interface Props {
  store: GroceryStore;
  lines: CartLine[];
  savings: number;
}

export default function CartPanel({ store, lines, savings }: Props) {
  const itemCount = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const freeDelivery = subtotal >= 35;
  const deliveryFee = freeDelivery ? 0 : store.deliveryFee;
  const tax = subtotal * 0.07;
  const total = Math.max(0, subtotal + deliveryFee + tax - savings);

  return (
    <div className="rounded-[26px] bg-white shadow-[0_20px_50px_-30px_rgba(20,26,18,0.35)] p-6 sticky top-6">
      <div className="flex items-center justify-between mb-5">
        <span className="font-display font-bold text-[16px]">Your cart</span>
        <span className="text-[12px] text-ink-soft">{itemCount} item{itemCount === 1 ? "" : "s"}</span>
      </div>

      {itemCount === 0 ? (
        <p className="text-[13px] text-ink-soft py-8 text-center leading-relaxed">
          Nothing here yet — add a few things and NYVO will find you the best deal.
        </p>
      ) : (
        <>
          <div className="space-y-2.5 mb-5 max-h-48 overflow-y-auto fade-scroll pr-1">
            {lines.map((l) => (
              <div key={l.product.id} className="flex items-center justify-between text-[12.5px]">
                <span className="truncate pr-2 text-ink-soft">
                  {l.qty} × {l.product.name}
                </span>
                <span className="font-semibold flex-shrink-0">${(l.product.price * l.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-[13px]">
            <div className="flex items-center justify-between text-ink-soft">
              <span>Subtotal</span>
              <span className="text-ink font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-ink-soft">
              <span>Delivery</span>
              <span className="text-ink font-medium">{freeDelivery ? "Free" : `$${deliveryFee.toFixed(2)}`}</span>
            </div>
            {savings > 0 && (
              <div className="flex items-center justify-between text-green-700">
                <span>NYVO savings</span>
                <span className="font-semibold">-${savings.toFixed(2)}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mt-5 pt-5 border-t border-black/[0.06]">
            <div>
              <div className="font-display font-extrabold text-[22px] leading-none">${total.toFixed(2)}</div>
              <div className="text-[11px] text-ink-soft mt-1">Arrives in {store.eta}</div>
            </div>
            <BrandBadge store={store} size="sm" />
          </div>

          <button className="w-full rounded-full bg-green-700 text-white py-3.5 text-[14px] font-bold mt-5 flex items-center justify-center gap-2 transition-transform duration-200 hover:scale-[1.015] active:scale-[0.98]">
            Checkout
            <ArrowRight size={15} />
          </button>
        </>
      )}
    </div>
  );
}