import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  RadialBarChart, RadialBar, LineChart, Line, CartesianGrid,
  PieChart, Pie,
} from "recharts";
import type { RadarPoint } from "../lib/types";

export const C = {
  accent: "#9277ff",
  cyan: "#22d3ee",
  coral: "#fb7e63",
  success: "#34d399",
  danger: "#f87171",
  warning: "#fbbf24",
  grid: "rgba(148,163,184,0.18)",
  axis: "#94a3b8",
};

const tip = {
  contentStyle: { background: "#11162a", border: "1px solid rgba(148,163,184,0.25)", borderRadius: 12, fontSize: 12, color: "#e7ecf6" },
  labelStyle: { color: "#e7ecf6", fontWeight: 600 },
  itemStyle: { color: "#cbd5e1" },
  cursor: { fill: "rgba(148,163,184,0.08)" },
};

const satColor = (v: any) => (v < 65 ? C.danger : v < 75 ? C.warning : C.success);

export function SatisfactionBars({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={230}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
        <XAxis type="number" domain={[0, 100]} hide />
        <YAxis type="category" dataKey="name" width={150} tick={{ fill: C.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip {...tip} formatter={(v: any) => [`${v} %`, "Satisfaction"]} />
        <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16}>
          {data.map((d, i) => <Cell key={i} fill={satColor(d.value)} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function HBars({ data, color = C.accent, suffix = "" }: { data: { label?: string; name?: string; value: number }[]; color?: string; suffix?: string }) {
  const rows = data.map((d) => ({ name: d.label ?? d.name ?? "", value: d.value }));
  return (
    <ResponsiveContainer width="100%" height={Math.max(160, rows.length * 42)}>
      <BarChart data={rows} layout="vertical" margin={{ left: 8, right: 24 }}>
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="name" width={170} tick={{ fill: C.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip {...tip} formatter={(v: any) => [`${v}${suffix}`, ""]} />
        <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16} fill={color} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function RadarBlock({ data }: { data: RadarPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke={C.grid} />
        <PolarAngleAxis dataKey="axis" tick={{ fill: C.axis, fontSize: 11 }} />
        <Radar dataKey="value" stroke={C.accent} fill={C.accent} fillOpacity={0.35} />
        <Tooltip {...tip} formatter={(v: any) => [`${v} / 100`, ""]} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function Gauge({ value }: { value: number }) {
  const data = [{ name: "v", value, fill: C.accent }];
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={170}>
        <RadialBarChart innerRadius="72%" outerRadius="100%" data={data} startAngle={210} endAngle={-30}>
          <defs>
            <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C.cyan} />
              <stop offset="100%" stopColor={C.accent} />
            </linearGradient>
          </defs>
          <RadialBar background={{ fill: "rgba(148,163,184,0.12)" }} dataKey="value" cornerRadius={20} fill="url(#gaugeGrad)" />
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end pb-3">
        <span className="text-4xl font-extrabold text-ink">{value}</span>
        <span className="text-xs text-muted">/ 100</span>
      </div>
    </div>
  );
}

export function TrendLine({ data }: { data: { week: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ left: -16, right: 12, top: 8 }}>
        <CartesianGrid stroke={C.grid} vertical={false} />
        <XAxis dataKey="week" tick={{ fill: C.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: C.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip {...tip} formatter={(v: any) => [`${v}`, "Irritants critiques"]} />
        <Line type="monotone" dataKey="value" stroke={C.cyan} strokeWidth={2.5} dot={{ r: 3, fill: C.cyan }} activeDot={{ r: 5 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function DonutSplit({ data }: { data: { name: string; value: number }[] }) {
  const colors = [C.accent, C.cyan];
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3} stroke="none">
          {data.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
        </Pie>
        <Tooltip {...tip} formatter={(v: any, n: any) => [`${v}`, n]} />
      </PieChart>
    </ResponsiveContainer>
  );
}
