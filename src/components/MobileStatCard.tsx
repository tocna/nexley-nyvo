import type { LucideIcon } from "lucide-react";
import CircleProgress from "./nutrition/CircleProgress";

interface BarProps {
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  label: string;
  value: string;
  unit?: string;
  goal: string;
  pct: number;
  barColor: string;
}

export function MobileStatBarCard({ icon: Icon, iconBg, iconColor, label, value, unit, goal, pct, barColor }: BarProps) {
  return (
    <div className="flex-shrink-0 w-[104px] rounded-[18px] bg-white p-3.5 shadow-[0_1px_2px_rgba(20,26,18,0.04),0_8px_20px_-16px_rgba(20,26,18,0.16)]">
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center mb-2.5"
        style={{ background: iconBg, color: iconColor }}
      >
        <Icon size={14} />
      </div>
      <div className="text-[11.5px] text-ink-soft mb-1">{label}</div>
      <div className="flex items-baseline gap-0.5 mb-0.5">
        <span className="font-display text-[19px] font-extrabold leading-none">{value}</span>
        {unit && <span className="text-[12px] font-bold text-ink">{unit}</span>}
      </div>
      <div className="text-[10.5px] text-ink-soft mb-2">/ {goal}</div>
      <div className="h-[5px] w-full rounded-full bg-[#EFEFE9] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${Math.min(100, pct)}%`, background: barColor }}
        />
      </div>
    </div>
  );
}

export function MobileGoalRingCard({ pct }: { pct: number }) {
  return (
    <div className="flex-shrink-0 w-[104px] rounded-[18px] bg-white p-3.5 shadow-[0_1px_2px_rgba(20,26,18,0.04),0_8px_20px_-16px_rgba(20,26,18,0.16)] flex flex-col items-center gap-2">
      <div className="w-full flex items-center justify-between">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: "#FDF3E3", color: "#C98A2C" }}
        >
          <span className="text-[13px] leading-none">🎯</span>
        </div>
        <CircleProgress percent={pct} size={26} stroke={4} color="#1F5C2E" trackColor="#EFEFE9" />
      </div>
      <div className="w-full">
        <div className="text-[11.5px] text-ink-soft mb-1">Daily Goal</div>
        <div className="font-display text-[19px] font-extrabold text-green-700 leading-none mb-2">{pct}%</div>
        <div className="text-[10.5px] text-ink-soft">Keep going!</div>
      </div>
    </div>
  );
}