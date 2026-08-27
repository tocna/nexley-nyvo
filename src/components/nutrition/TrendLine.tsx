interface Props {
  data: number[];
  labels: string[];
  color?: string;
  height?: number;
  goal?: number;
}

export default function TrendLine({ data, labels, color = "#1F5F2C", height = 120, goal }: Props) {
  const width = 320;
  const pad = 10;
  const max = Math.max(...data, goal ?? 0) * 1.1;
  const min = Math.min(...data) * 0.9;
  const range = max - min || 1;

  const points = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (width - pad * 2);
    const y = height - pad - ((v - min) / range) * (height - pad * 2);
    return [x, y] as const;
  });

  const path = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const areaPath = `${path} L${points[points.length - 1][0]},${height} L${points[0][0]},${height} Z`;

  const goalY = goal !== undefined ? height - pad - ((goal - min) / range) * (height - pad * 2) : null;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {goalY !== null && (
        <line x1={pad} x2={width - pad} y1={goalY} y2={goalY} stroke="#D8D8CE" strokeDasharray="4 4" strokeWidth={1} />
      )}
      <path d={areaPath} fill={`url(#grad-${color.replace("#", "")})`} />
      <path d={path} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === points.length - 1 ? 4 : 3} fill={color} />
      ))}
      {labels.map((l, i) => (
        <text key={l} x={points[i][0]} y={height - 1} fontSize="9" textAnchor="middle" fill="#6B7280">
          {l}
        </text>
      ))}
    </svg>
  );
}
