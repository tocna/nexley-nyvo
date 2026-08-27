import type { GroceryStore } from "../../data/grocery";

interface Props {
  store: GroceryStore;
  size?: number;
}

export default function StoreIcon({ store, size = 48 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className="flex-shrink-0">
      <circle cx="24" cy="24" r="24" fill={store.brandColor} />
      <text
        x="24"
        y="30"
        textAnchor="middle"
        fontFamily="Manrope, sans-serif"
        fontWeight="800"
        fontSize="16"
        fill="white"
      >
        {store.name.slice(0, 2).toUpperCase()}
      </text>
    </svg>
  );
}