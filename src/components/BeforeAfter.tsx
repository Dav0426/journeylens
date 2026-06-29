import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";
import { ArrowRight, Check, AlertTriangle, Sparkles, TrendingUp, TrendingDown } from "lucide-react";
import type { BeforeAfter as BA, JourneyStep, TargetStep } from "../lib/types";
import { Button } from "./ui";
import { cn } from "../lib/utils";

function AnimatedNumber({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const controls = animate(display, value, { duration: 0.9, ease: "easeOut", onUpdate: (v) => setDisplay(v) });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <>{display.toFixed(decimals)}{suffix}</>;
}

export function BeforeAfter({ before, after, metrics }: { before: JourneyStep[]; after: TargetStep[]; metrics: BA }) {
  const [on, setOn] = useState(false);

  const cards = [
    { label: "Satisfaction", before: metrics.satisfaction[0], after: metrics.satisfaction[1], suffix: " %", up: true, decimals: 0 },
    { label: "Effort client", before: metrics.effort[0], after: metrics.effort[1], suffix: " / 100", up: false, decimals: 0 },
    { label: "Contacts moyens", before: metrics.contacts[0], after: metrics.contacts[1], suffix: "", up: false, decimals: 1 },
  ];

  return (
    <div>
      <div className="mb-5 flex justify-center">
        <Button variant="primary" size="lg" onClick={() => setOn((v) => !v)} className="group">
          <Sparkles className="h-5 w-5" />
          {on ? "Revenir au parcours actuel" : "Voir la transformation"}
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>

      {/* Comparatif chiffré */}
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const val = on ? c.after : c.before;
          const good = on;
          return (
            <div key={c.label} className={cn("rounded-2xl border p-4 transition-colors", good ? "border-success/40 bg-success/5" : "border-line bg-surface")}>
              <div className="text-xs text-muted">{c.label}</div>
              <div className={cn("mt-1 text-2xl font-extrabold", good ? "text-success" : "text-ink")}>
                <AnimatedNumber value={val} decimals={c.decimals} suffix={c.suffix} />
              </div>
              {on && (
                <div className="mt-1 flex items-center gap-1 text-xs text-success">
                  {c.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {c.up ? `+${(c.after - c.before).toFixed(c.decimals)}` : `−${(c.before - c.after).toFixed(c.decimals)}`}
                </div>
              )}
            </div>
          );
        })}
        {/* Temps (texte) */}
        <div className={cn("rounded-2xl border p-4 transition-colors", on ? "border-success/40 bg-success/5" : "border-line bg-surface")}>
          <div className="text-xs text-muted">Temps de résolution</div>
          <motion.div key={on ? "a" : "b"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cn("mt-1 text-2xl font-extrabold", on ? "text-success" : "text-ink")}>
            {on ? metrics.temps[1] : metrics.temps[0]}
          </motion.div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Parcours actuel */}
        <div className="rounded-2xl border border-line bg-surface p-5">
          <div className="mb-3 flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-danger" /><h3 className="font-bold text-ink">Parcours actuel</h3></div>
          <ul className="space-y-2.5">
            {before.map((s, i) => (
              <li key={i} className={cn("flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-all",
                s.problem ? "border-danger/30 bg-danger/5" : "border-line",
                on && s.problem && "opacity-40 line-through")}>
                <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px]", s.problem ? "bg-danger/20 text-danger" : "bg-surface2 text-muted")}>
                  {s.problem ? <AlertTriangle className="h-3 w-3" /> : i + 1}
                </span>
                <span className="flex-1 text-ink">{s.label}</span>
                <span className="text-xs text-muted">{s.time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Parcours optimisé */}
        <div className={cn("rounded-2xl border p-5 transition-all", on ? "border-success/40 bg-success/5" : "border-line bg-surface")}>
          <div className="mb-3 flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-success" /><h3 className="font-bold text-ink">Parcours optimisé</h3></div>
          {!on && <p className="mb-3 text-xs text-muted">Cliquez sur « Voir la transformation » pour révéler le parcours cible.</p>}
          <ul className="space-y-2.5">
            {after.map((s, i) => (
              <motion.li
                key={i}
                initial={false}
                animate={on ? { opacity: 1, x: 0 } : { opacity: 0.35, x: -4 }}
                transition={{ delay: on ? i * 0.08 : 0 }}
                className="flex items-start gap-3 rounded-xl border border-success/20 bg-success/5 px-3 py-2.5 text-sm"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-success/20 text-success"><Check className="h-3.5 w-3.5" /></span>
                <div className="flex-1">
                  <div className="font-medium text-ink">{s.label}</div>
                  <div className="text-xs text-muted">{s.detail}</div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-4 rounded-2xl border border-line bg-surface2/30 p-4 text-center text-sm text-muted">
        Le parcours optimisé réduit les étapes inutiles, préserve l'intervention humaine lorsque nécessaire et améliore la continuité entre les canaux.
      </p>
    </div>
  );
}
