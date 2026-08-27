import { Wallet, Archive, Leaf, Flame, Sparkles } from "lucide-react";
import StatCard from "../components/StatCard";

const INSIGHTS = [
  "You reduced food waste by 34% this month.",
  "Your kids ate vegetables 4 more times than last week.",
  "You saved $27 compared to last month's grocery spend.",
  "Average dinner prep time dropped from 42 to 26 minutes.",
];

const BARS = [40, 65, 52, 80, 60, 95, 70];
const DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

export default function Progress() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-[22px] font-extrabold">Progress</h1>
        <p className="text-[13.5px] text-ink-soft">What NYVO has improved for your household over time.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 md:flex md:flex-wrap">
        <StatCard icon={Wallet} label="Money saved" value="$189" sub="last 30 days" tone="green" trend="+12%" />
        <StatCard icon={Archive} label="Waste prevented" value="34%" tone="green" trend="+9%" />
        <StatCard icon={Leaf} label="Nutrition score" value="+18%" tone="blue" />
        <StatCard icon={Flame} label="Meals cooked" value="61" sub="this month" tone="amber" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card softshadow p-5">
          <div className="font-display font-bold text-[15px] mb-4">Pantry efficiency this week</div>
          <div className="flex items-end gap-3 h-40">
            {BARS.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full rounded-t-lg bg-green-600" style={{ height: `${h}%` }} />
                <span className="text-[10.5px] text-ink-soft">{DAY_LABELS[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card softshadow p-5">
          <div className="font-display font-bold text-[15px] mb-3">Weekly AI insights</div>
          <div className="space-y-3">
            {INSIGHTS.map((t, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles size={12} className="text-green-700" />
                </div>
                <p className="text-[12.5px] leading-snug">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}