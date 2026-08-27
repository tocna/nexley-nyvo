import type { LucideIcon } from "lucide-react";
import { ArrowUp } from "lucide-react";

interface Props {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
  tone?: "green" | "amber" | "blue" | "red";
  trend?: string;
}

const TONES: Record<string, { bg: string; ic: string }> = {
  green: { bg: "#F2F7EF", ic: "#1F5C2E" },
  amber: { bg: "#FBF0DD", ic: "#C98A2C" },
  blue: { bg: "#E9F1FB", ic: "#3D6FB4" },
  red: { bg: "#FBEAE6", ic: "#C2503B" },
};

export default function StatCard({ icon: Icon, label, value, sub, tone = "green", trend }: Props) {
  const t = TONES[tone];
  return (
    <div className="card softshadow p-4 md:flex-1 md:min-w-[150px]">
      <div className="flex items-center justify-between mb-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: t.bg, color: t.ic }}
        >
          <Icon size={17} />
        </div>
        {trend && (
          <span className="text-[11px] font-semibold text-green-700 flex items-center gap-0.5">
            <ArrowUp size={11} />
            {trend}
          </span>
        )}
      </div>
      <div className="text-[13px] text-ink-soft mb-0.5">{label}</div>
      <div className="font-display text-[22px] font-extrabold leading-none">{value}</div>
      {sub && <div className="text-[11px] text-ink-soft mt-1">{sub}</div>}
    </div>
  );
}