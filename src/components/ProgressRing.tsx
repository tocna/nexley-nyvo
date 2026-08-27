interface Props {
  percent: number;
  size?: number;
  stroke?: number;
}

export default function ProgressRing({ percent, size = 54, stroke = 6 }: Props) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E7E7E0" strokeWidth={stroke} />
      <circle
        className="ring-progress"
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#1F5C2E"
        strokeWidth={stroke}
        strokeDasharray={c}
        strokeDashoffset={c - (percent / 100) * c}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="53%" textAnchor="middle" fontSize="13" fontWeight="800" fill="#141A12">
        {percent}%
      </text>
    </svg>
  );
}
