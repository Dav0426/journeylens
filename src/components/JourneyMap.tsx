import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Clock, Radio } from "lucide-react";
import type { Emotion, JourneyStep } from "../lib/types";
import { Button, Badge } from "./ui";
import { cn } from "../lib/utils";

const emotionColor = (e: Emotion) =>
  e === "positif" || e === "soulagement" ? "success" : e === "neutre" ? "warning" : "danger";
const emotionHex = (e: Emotion) =>
  e === "positif" || e === "soulagement" ? "#34d399" : e === "neutre" ? "#fbbf24" : "#f87171";

export function JourneyMap({ steps }: { steps: JourneyStep[] }) {
  const [showRupture, setShowRupture] = useState(false);

  // 3 moments les plus critiques (avec problème, satisfaction la plus basse)
  const ruptureSet = useMemo(() => {
    const idx = steps
      .map((s, i) => ({ i, s }))
      .filter((x) => x.s.problem)
      .sort((a, b) => a.s.satisfaction - b.s.satisfaction)
      .slice(0, 3)
      .map((x) => x.i);
    return new Set(idx);
  }, [steps]);

  // courbe de sentiment
  const W = 100, H = 40;
  const pts = steps.map((s, i) => {
    const x = steps.length > 1 ? (i / (steps.length - 1)) * W : 0;
    const y = H - (s.satisfaction / 100) * (H - 6) - 3;
    return { x, y, s };
  });
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-muted">
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success" /> positif</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warning" /> neutre</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-danger" /> frustration</span>
        </div>
        <Button variant={showRupture ? "primary" : "secondary"} size="sm" onClick={() => setShowRupture((v) => !v)}>
          <AlertTriangle className="h-4 w-4" /> {showRupture ? "Masquer les points de rupture" : "Afficher les points de rupture"}
        </Button>
      </div>

      {/* Courbe de sentiment */}
      <div className="mb-6 rounded-2xl border border-line bg-surface2/30 p-4">
        <div className="mb-1 text-xs font-medium text-muted">Courbe émotionnelle du client</div>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-24 w-full">
          <defs>
            <linearGradient id="sentArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9277ff" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#9277ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d={`${path} L${W},${H} L0,${H} Z`} fill="url(#sentArea)"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}
          />
          <motion.path
            d={path} fill="none" stroke="#9277ff" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }}
          />
          {pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={showRupture && ruptureSet.has(i) ? 2.2 : 1.4}
              fill={emotionHex(p.s.emotion)} stroke="#0b0e1c" strokeWidth="0.4" />
          ))}
        </svg>
      </div>

      {/* Étapes */}
      <div className="space-y-3">
        {steps.map((s, i) => {
          const isRupture = showRupture && ruptureSet.has(i);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
              className={cn(
                "relative rounded-2xl border bg-surface p-4 transition-all",
                isRupture ? "border-danger/60 shadow-[0_0_0_1px_hsl(var(--danger)/0.4)]" : "border-line",
              )}
            >
              <div className="flex flex-wrap items-start gap-3">
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold",
                  isRupture ? "bg-danger/20 text-danger" : "bg-surface2 text-muted")}>{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold text-ink">{s.label}</h4>
                    <Badge tone={emotionColor(s.emotion) as never}>{s.emotion}</Badge>
                    {s.problem && <Badge tone="danger"><AlertTriangle className="h-3 w-3" /> {s.problem}</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-muted">{s.comment}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1 text-xs text-muted">
                  <span className="flex items-center gap-1"><Radio className="h-3 w-3" /> {s.channel}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {s.time}</span>
                  <span className={cn("font-semibold", s.satisfaction < 50 ? "text-danger" : s.satisfaction < 70 ? "text-warning" : "text-success")}>{s.satisfaction} %</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
