interface Props {
  percent: number;
  size?: number;
  stroke?: number;
  color?: string;
  trackColor?: string;
  label?: React.ReactNode;
  sublabel?: React.ReactNode;
}

export default function CircleProgress({
  percent,
  size = 64,
  stroke = 7,
  color = "#1F5F2C",
  trackColor = "#E7E7E0",
  label,
  sublabel,
}: Props) {
  const clamped = Math.max(0, Math.min(100, percent));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={c - (clamped / 100) * c}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          // No CSS transition here on purpose — this component renders
          // straight at its final value with no fill-in animation.
          // The previous 1s transition on strokeDashoffset was meant as
          // a one-time entrance animation, but on some devices it was
          // re-triggering (e.g. from parent re-renders), which reads
          // as the ring continuously moving/spinning instead of
          // settling. Removing it makes the ring deterministic: it
          // always shows exactly `percent`, immediately, every time.
        />
      </svg>
      {(label || sublabel) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {label}
          {sublabel}
        </div>
      )}
    </div>
  );
}