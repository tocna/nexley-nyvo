import type { GroceryStore } from "../../data/grocery";

interface Props {
  store: GroceryStore;
  size?: "sm" | "md" | "lg";
}

const SIZES = {
  sm: { pad: "px-2.5 py-1.5", text: "text-[11px]", radius: "rounded-lg" },
  md: { pad: "px-3.5 py-2", text: "text-[13px]", radius: "rounded-xl" },
  lg: { pad: "px-4 py-2.5", text: "text-[15px]", radius: "rounded-2xl" },
};

export default function BrandBadge({ store, size = "md" }: Props) {
  const s = SIZES[size];
  return (
    <div
      className={`inline-flex items-center justify-center font-display font-extrabold tracking-tight whitespace-nowrap ${s.pad} ${s.text} ${s.radius}`}
      style={{ background: store.brandTint, color: store.brandColor }}
    >
      {store.name}
    </div>
  );
}
