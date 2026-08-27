import type { Category } from "../../data/grocery";

interface Props {
  categories: Category[];
  active: string | null;
  onSelect: (id: string | null) => void;
}

export default function CategoryChips({ categories, active, onSelect }: Props) {
  const base = "flex-shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 flex items-center gap-1.5";
  return (
    <div className="flex gap-2 overflow-x-auto fade-scroll pb-1">
      <button
        onClick={() => onSelect(null)}
        className={`${base} ${active === null ? "bg-ink text-white" : "bg-[#F3F3EE] text-ink-soft hover:bg-[#EAEAE3]"}`}
      >
        All
      </button>
      {categories.map((c) => (
        <button
          key={c.id}
          onClick={() => onSelect(c.id)}
          className={`${base} ${active === c.id ? "bg-ink text-white" : "bg-[#F3F3EE] text-ink-soft hover:bg-[#EAEAE3]"}`}
        >
          <span>{c.emoji}</span>
          {c.label}
        </button>
      ))}
    </div>
  );
}