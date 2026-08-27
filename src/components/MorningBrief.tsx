import { Sparkles, AlertTriangle, Archive, Wallet, Baby, ShoppingCart } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Item {
  icon: LucideIcon;
  tone: "red" | "green" | "amber" | "blue";
  text: string;
}

const ITEMS: Item[] = [
  { icon: AlertTriangle, tone: "red", text: "Chicken expires tomorrow — tonight's traybake uses it up." },
  { icon: Archive, tone: "green", text: "You can cook 14 meals before your next shop." },
  { icon: Wallet, tone: "amber", text: "Grocery budget is 82% on track for the week." },
  { icon: Baby, tone: "blue", text: "Emma skipped vegetables yesterday — try the chickpea bowl." },
  { icon: ShoppingCart, tone: "green", text: "Walmart is running 12% lower on produce today." },
];

const TONES: Record<string, { bg: string; c: string }> = {
  red: { bg: "#FBEAE6", c: "#C2503B" },
  green: { bg: "#F2F7EF", c: "#1F5C2E" },
  amber: { bg: "#FBF0DD", c: "#C98A2C" },
  blue: { bg: "#E9F1FB", c: "#3D6FB4" },
};

export default function MorningBrief({ name }: { name: string }) {
  return (
    <div className="card softshadow p-5">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles size={16} className="text-green-700" />
        <span className="font-display font-bold text-[15px]">Morning brief</span>
      </div>
      <p className="text-[13px] text-ink-soft mb-4">
        Good morning, {name} — here's what NYVO noticed overnight.
      </p>
      <div className="space-y-3">
        {ITEMS.map((it, i) => {
          const t = TONES[it.tone];
          const Icon = it.icon;
          return (
            <div key={i} className="flex items-start gap-3">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: t.bg, color: t.c }}
              >
                <Icon size={14} />
              </div>
              <p className="text-[13.5px] leading-snug pt-1">{it.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
