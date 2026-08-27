import { useEffect, useState } from "react";
import {
  Bell,
  ChevronDown,
  Flame,
  Beef,
  Leaf,
  Droplets,
  Info,
  ArrowUp,
  CheckCircle2,
  Sparkles,
  HeartPulse,
  Ban,
  Dumbbell,
  Scale,
  ChevronRight,
  Users,
  RefreshCw,
  Brain,
  Star,
} from "lucide-react";
import { GOALS, TOTALS, INSIGHTS } from "../data/nutrition";

/* ------------------------------------------------------------------ */
/* Design tokens — per brief                                          */
/* ------------------------------------------------------------------ */
const C = {
  primary: "#1F5D37",
  primarySoft: "#EAF3EC",
  bg: "#FAFAF8",
  card: "#FFFFFF",
  border: "#ECECEC",
  text: "#111827",
  textSoft: "#6B7280",
};

/* ------------------------------------------------------------------ */
/* Presentation-only supplementary data.                              */
/* These fields (health score, weekly score trend, health profile)    */
/* don't exist yet in the underlying nutrition data model — nothing   */
/* here touches GOALS / TOTALS / INSIGHTS, which remain the source    */
/* of truth for all real calculations rendered below.                 */
/* ------------------------------------------------------------------ */
const HEALTH_SCORE = 91;
const HEALTH_SCORE_DELTA = 7;

const WEEKLY_HEALTH_SCORE = [
  { label: "Mon", value: 82 },
  { label: "Tue", value: 85 },
  { label: "Wed", value: 87 },
  { label: "Thu", value: 89 },
  { label: "Today", value: 91 },
];

const HEALTH_PROFILE = [
  { icon: HeartPulse, label: "Hypertension", color: "#C2503B", bg: "#FBEAE6" },
  { icon: Ban, label: "Peanut Allergy", color: "#C98A2C", bg: "#FDF0E0" },
  { icon: Dumbbell, label: "Goal: Build Muscle", color: "#1F5D37", bg: "#EAF3EC" },
  { icon: Scale, label: "Goal Weight: 65 kg", color: "#3D6FB4", bg: "#E9F1FB" },
];

const INSIGHT_TONE_META: Record<string, { icon: typeof CheckCircle2; bg: string; c: string }> = {
  positive: { icon: CheckCircle2, bg: "#EAF3EC", c: "#1F5D37" },
  tip: { icon: Sparkles, bg: "#FDF0E0", c: "#C98A2C" },
};

const PLUS_FEATURES = [
  { icon: Users, label: "Family Profiles" },
  { icon: RefreshCw, label: "Shared Progress" },
  { icon: Brain, label: "AI Personalized Insights" },
  { icon: Star, label: "Priority Features" },
];

/* ------------------------------------------------------------------ */
/* NYVO mascot — drop your image at public/nyvo-mascot.png (same       */
/* pattern as public/nyvo-avatar.png used elsewhere in the app).       */
/* ------------------------------------------------------------------ */
function NyvoMascot({ size = 110 }: { size?: number }) {
  return (
    <img
      src="/nyvo-mascot.png"
      alt="NYVO"
      style={{ width: size, height: size, objectFit: "contain" }}
      className="flex-shrink-0"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Small building blocks                                              */
/* ------------------------------------------------------------------ */

function ProgressCard({
  icon: Icon,
  iconBg,
  iconColor,
  label,
  value,
  unit,
  goal,
  goalUnit,
  barColor,
}: {
  icon: typeof Flame;
  iconBg: string;
  iconColor: string;
  label: string;
  value: number;
  unit: string;
  goal: number;
  goalUnit: string;
  barColor: string;
}) {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setAnimate(true), 60);
    return () => window.clearTimeout(t);
  }, []);
  const pct = Math.min(100, Math.round((value / goal) * 100));

  return (
    <div
      className="p-5 transition-all duration-200"
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 20,
        boxShadow: "0 1px 2px rgba(16,24,40,0.03), 0 10px 24px -18px rgba(16,24,40,0.10)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 14px 30px -16px rgba(16,24,40,0.16)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 1px 2px rgba(16,24,40,0.03), 0 10px 24px -18px rgba(16,24,40,0.10)";
      }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ background: iconBg, color: iconColor }}
        >
          <Icon size={19} />
        </div>
        <span style={{ fontSize: 15, fontWeight: 600, color: C.text }}>{label}</span>
      </div>
      <div className="flex items-baseline gap-1.5 mb-1">
        <span className="font-display" style={{ fontSize: 26, fontWeight: 800, color: C.text, lineHeight: 1 }}>
          {value.toLocaleString()}
        </span>
        {unit && <span style={{ fontSize: 14, fontWeight: 600, color: C.textSoft }}>{unit}</span>}
      </div>
      <div style={{ fontSize: 13, color: C.textSoft, marginBottom: 12 }}>
        / {goal.toLocaleString()} {goalUnit}
      </div>
      <div className="flex items-center gap-2.5">
        <div className="h-2 flex-1 rounded-full overflow-hidden" style={{ background: "#F0F0EB" }}>
          <div
            className="h-full rounded-full"
            style={{
              width: animate ? `${pct}%` : "0%",
              background: barColor,
              transition: "width 1s cubic-bezier(0.4,0,0.2,1)",
            }}
          />
        </div>
        <span style={{ fontSize: 12.5, fontWeight: 700, color: barColor, minWidth: 32, textAlign: "right" }}>
          {pct}%
        </span>
      </div>
    </div>
  );
}

function SectionCard({
  title,
  action,
  children,
}: {
  title: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      className="p-5 flex flex-col"
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 20,
        boxShadow: "0 1px 2px rgba(16,24,40,0.03), 0 10px 24px -18px rgba(16,24,40,0.10)",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-display flex items-center gap-2" style={{ fontSize: 16, fontWeight: 700, color: C.text }}>
          {title}
        </span>
        {action}
      </div>
      {children}
    </div>
  );
}

function WeeklyHealthChart({ data }: { data: typeof WEEKLY_HEALTH_SCORE }) {
  const [hover, setHover] = useState<number | null>(null);
  const width = 300;
  const height = 150;
  const padX = 14;
  const padTop = 34;
  const padBottom = 22;
  const max = 100;
  const min = 60;
  const range = max - min;

  const points = data.map((d, i) => {
    const x = padX + (i / (data.length - 1)) * (width - padX * 2);
    const y = height - padBottom - ((d.value - min) / range) * (height - padTop - padBottom);
    return { x, y, ...d };
  });

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${path} L${points[points.length - 1].x},${height - padBottom} L${points[0].x},${
    height - padBottom
  } Z`;

  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      onMouseLeave={() => setHover(null)}
    >
      <defs>
        <linearGradient id="healthScoreGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C.primary} stopOpacity="0.18" />
          <stop offset="100%" stopColor={C.primary} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#healthScoreGrad)" />
      <path
        d={path}
        fill="none"
        stroke={C.primary}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 400,
          strokeDashoffset: 400,
          animation: "drawLine 1.1s ease-out forwards",
        }}
      />
      {points.map((p, i) => (
        <g key={p.label} onMouseEnter={() => setHover(i)} style={{ cursor: "pointer" }}>
          <text
            x={p.x}
            y={p.y - 12}
            fontSize="12"
            fontWeight={700}
            textAnchor="middle"
            fill={C.text}
          >
            {p.value}
          </text>
          <circle cx={p.x} cy={p.y} r={hover === i ? 5.5 : 4} fill={C.primary} style={{ transition: "r 150ms" }} />
          {hover === i && (
            <circle cx={p.x} cy={p.y} r={9} fill={C.primary} opacity={0.15} />
          )}
          <rect x={p.x - 16} y={0} width={32} height={height} fill="transparent" />
          <text
            x={p.x}
            y={height - 4}
            fontSize="11"
            textAnchor="middle"
            fill={i === points.length - 1 ? C.primary : C.textSoft}
            fontWeight={i === points.length - 1 ? 700 : 500}
          >
            {p.label}
          </text>
        </g>
      ))}
      <style>{`@keyframes drawLine { to { stroke-dashoffset: 0; } }`}</style>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Main screen                                                        */
/* ------------------------------------------------------------------ */

export default function Nutrition() {
  const caloriePct = Math.min(100, Math.round((TOTALS.calories / GOALS.calories) * 100));
  const today = new Date().toLocaleDateString(undefined, { month: "long", day: "numeric" });

  return (
    <div style={{ background: C.bg }} className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1
            className="font-display tracking-tight"
            style={{ fontSize: 34, fontWeight: 800, color: C.text, lineHeight: 1.1 }}
          >
            Health &amp; Nutrition Tracker
          </h1>
          <p style={{ fontSize: 15, color: C.textSoft, marginTop: 6 }}>Good evening, Victoria 👋</p>
        </div>
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center relative flex-shrink-0 transition-all duration-150 hover:-translate-y-0.5"
            style={{ background: C.card, border: `1px solid ${C.border}` }}
          >
            <Bell size={16} style={{ color: C.text }} />
            <span
              className="absolute top-2 right-2.5 w-2 h-2 rounded-full"
              style={{ background: C.primary, boxShadow: "0 0 0 2px #fff" }}
            />
          </button>
          <button
            className="inline-flex items-center gap-2 transition-all duration-150 hover:-translate-y-0.5"
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 14,
              padding: "10px 16px",
              fontSize: 13.5,
              fontWeight: 600,
              color: C.text,
            }}
          >
            <Calendar_ />
            Today, {today}
            <ChevronDown size={14} style={{ color: C.textSoft }} />
          </button>
        </div>
      </div>

      {/* Health Score hero */}
      <div
        className="relative flex flex-col md:flex-row md:items-end gap-6 md:gap-10 p-6 md:p-8"
        style={{
          background: "linear-gradient(120deg, #F2F7EF 0%, #FAFAF8 65%)",
          border: `1px solid ${C.border}`,
          borderRadius: 22,
        }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ borderRadius: 22 }}>
          <svg
            className="absolute right-0 top-0 opacity-[0.06] hidden md:block"
            width="260"
            height="260"
            viewBox="0 0 100 100"
          >
            <path
              d="M50 10 C 65 10, 70 25, 65 35 C 80 35, 90 45, 85 60 C 95 65, 90 85, 75 85 C 70 95, 50 95, 45 85 C 30 90, 15 80, 20 65 C 5 60, 5 40, 20 35 C 15 20, 35 10, 50 10 Z"
              fill={C.primary}
            />
          </svg>
        </div>

        <div className="flex-shrink-0 mx-auto md:mx-0 relative z-10" style={{ marginBottom: -40 }}>
          <NyvoMascot size={200} />
        </div>

        <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 relative z-10">
          <div>
            <div className="flex items-center gap-1.5" style={{ fontSize: 14, fontWeight: 600, color: C.textSoft }}>
              Health Score
              <Info size={13} />
            </div>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="font-display" style={{ fontSize: 52, fontWeight: 800, color: C.primary, lineHeight: 1 }}>
                {HEALTH_SCORE}
              </span>
              <span style={{ fontSize: 18, fontWeight: 600, color: C.textSoft }}>/100</span>
            </div>
          </div>

          <div className="hidden sm:block" style={{ width: 1, height: 56, background: C.border }} />

          <div>
            <div className="font-display" style={{ fontSize: 20, fontWeight: 800, color: C.primary }}>
              Excellent
            </div>
            <p style={{ fontSize: 14, color: C.text, marginTop: 4 }}>You're doing amazing!</p>
            <span
              className="inline-flex items-center gap-1 rounded-full mt-2.5 font-semibold"
              style={{ background: C.primarySoft, color: C.primary, fontSize: 12, padding: "5px 11px" }}
            >
              <ArrowUp size={11} />
              Up {HEALTH_SCORE_DELTA} points this month
            </span>
          </div>
        </div>
      </div>

      {/* Today's Progress */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <span className="font-display" style={{ fontSize: 19, fontWeight: 700, color: C.text }}>
            Today's Progress
          </span>
          <button
            className="inline-flex items-center gap-1 transition-transform duration-150 hover:translate-x-0.5"
            style={{ fontSize: 13, fontWeight: 700, color: C.primary }}
          >
            View Details
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <ProgressCard
            icon={Flame}
            iconBg="#FDEDE4"
            iconColor="#E8734A"
            label="Calories"
            value={TOTALS.calories}
            unit="kcal"
            goal={GOALS.calories}
            goalUnit="kcal"
            barColor="#E8734A"
          />
          <ProgressCard
            icon={Beef}
            iconBg={C.primarySoft}
            iconColor={C.primary}
            label="Protein"
            value={TOTALS.protein}
            unit="g"
            goal={GOALS.protein}
            goalUnit="g"
            barColor={C.primary}
          />
          <ProgressCard
            icon={Leaf}
            iconBg={C.primarySoft}
            iconColor={C.primary}
            label="Fiber"
            value={TOTALS.fiber}
            unit="g"
            goal={GOALS.fiber}
            goalUnit="g"
            barColor={C.primary}
          />
          <ProgressCard
            icon={Droplets}
            iconBg="#E9F1FB"
            iconColor="#3D6FB4"
            label="Water"
            value={TOTALS.water}
            unit="L"
            goal={GOALS.water}
            goalUnit="L"
            barColor="#3D6FB4"
          />
        </div>
      </div>

      {/* Second row: Insights / Health Profile / Weekly Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* NYVO Insights */}
        <SectionCard
          title={
            <>
              <Sparkles size={16} style={{ color: C.primary }} />
              NYVO Insights
            </>
          }
          action={
            <button style={{ fontSize: 12.5, fontWeight: 700, color: C.primary }}>View All</button>
          }
        >
          <div className="space-y-4">
            {INSIGHTS.map((ins, i) => {
              const meta = INSIGHT_TONE_META[ins.tone];
              const Icon = meta.icon;
              return (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: meta.bg, color: meta.c }}
                  >
                    <Icon size={15} />
                  </div>
                  <p style={{ fontSize: 13.5, color: C.text, lineHeight: 1.5, paddingTop: 3 }}>{ins.text}</p>
                </div>
              );
            })}
          </div>
        </SectionCard>

        {/* Health Profile */}
        <SectionCard
          title="Health Profile"
          action={<button style={{ fontSize: 12.5, fontWeight: 700, color: C.primary }}>Edit</button>}
        >
          <div className="flex-1 space-y-1">
            {HEALTH_PROFILE.map((p) => (
              <div key={p.label} className="flex items-center gap-3 py-1.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: p.bg, color: p.color }}
                >
                  <p.icon size={14} />
                </div>
                <span style={{ fontSize: 13.5, fontWeight: 500, color: C.text }}>{p.label}</span>
              </div>
            ))}
          </div>
          <button
            className="w-full flex items-center justify-center gap-1.5 mt-4 transition-all duration-150 hover:scale-[1.01] active:scale-[0.99]"
            style={{
              background: C.bg,
              border: `1px solid ${C.border}`,
              borderRadius: 14,
              padding: "11px 14px",
              fontSize: 13,
              fontWeight: 700,
              color: C.text,
            }}
          >
            Edit / Update Health Profile
            <ChevronRight size={14} style={{ color: C.textSoft }} />
          </button>
        </SectionCard>

        {/* Weekly Progress */}
        <SectionCard
          title="Weekly Progress"
          action={<button style={{ fontSize: 12.5, fontWeight: 700, color: C.primary }}>View Trends</button>}
        >
          <div style={{ fontSize: 12.5, color: C.textSoft, fontWeight: 600, marginBottom: 4 }}>Health Score</div>
          <WeeklyHealthChart data={WEEKLY_HEALTH_SCORE} />
        </SectionCard>
      </div>

      {/* Premium banner */}
      <div
        className="flex flex-col lg:flex-row items-center gap-6 p-6 md:p-7"
        style={{
          background: "linear-gradient(120deg, #F2F7EF 0%, #FAFAF8 70%)",
          border: `1px solid ${C.border}`,
          borderRadius: 22,
        }}
      >
        <div className="flex-shrink-0">
          <NyvoMascot size={84} />
        </div>

        <div className="flex-1 min-w-0 text-center lg:text-left">
          <div className="font-display" style={{ fontSize: 20, fontWeight: 800, color: C.text, lineHeight: 1.25 }}>
            Unlock Family Health with NYVO Plus or Pro
          </div>
          <p style={{ fontSize: 13.5, color: C.textSoft, marginTop: 6, maxWidth: 480 }}>
            Track the health of your entire household, receive personalized meal plans for each family
            member, manage allergies and conditions in one place, and keep everyone eating healthier
            together.
          </p>
        </div>

        <div className="flex items-center gap-5 flex-shrink-0">
          {PLUS_FEATURES.map((f) => (
            <div key={f.label} className="flex flex-col items-center gap-1.5 w-16 text-center">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "#fff", color: C.primary, border: `1px solid ${C.border}` }}
              >
                <f.icon size={15} />
              </div>
              <span style={{ fontSize: 10.5, fontWeight: 600, color: C.textSoft, lineHeight: 1.25 }}>
                {f.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2 flex-shrink-0">
          <button
            className="inline-flex items-center gap-2 transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: C.primary,
              color: "#fff",
              borderRadius: 16,
              padding: "14px 24px",
              fontSize: 14.5,
              fontWeight: 700,
              boxShadow: "0 10px 24px -10px rgba(31,93,55,0.5)",
            }}
          >
            Get NYVO Plus or Pro
            <ChevronRight size={16} />
          </button>
          <span style={{ fontSize: 11, color: C.textSoft }}>Premium feature</span>
        </div>
      </div>
    </div>
  );
}

/* Small inline calendar glyph to avoid pulling in another lucide import
   just for the date-selector button. */
function Calendar_() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}