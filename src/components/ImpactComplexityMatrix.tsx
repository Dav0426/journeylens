import type { Friction } from "../lib/types";

const impactScore = (i: Friction["impact"]) => (i === "critique" ? 3 : i === "élevé" ? 2 : 1);
const complexityScore = (c: Friction["complexity"]) => (c === "élevée" ? 3 : c === "moyenne" ? 2 : 1);

const QUADRANTS = [
  { key: "quickwin", title: "Quick wins", hint: "Impact élevé · faible complexité", tone: "border-success/40 bg-success/5", dot: "bg-success" },
  { key: "prioritaire", title: "Chantiers prioritaires", hint: "Impact élevé · complexité élevée", tone: "border-accent/40 bg-accent/5", dot: "bg-accent" },
  { key: "planifier", title: "À planifier", hint: "Impact modéré · complexité élevée", tone: "border-warning/40 bg-warning/5", dot: "bg-warning" },
  { key: "faible", title: "Faible priorité", hint: "Impact modéré · faible complexité", tone: "border-line bg-surface2/30", dot: "bg-muted" },
] as const;

function quadrantOf(f: Friction): string {
  const high = impactScore(f.impact) >= 2;
  const complex = complexityScore(f.complexity) >= 2;
  if (high && !complex) return "quickwin";
  if (high && complex) return "prioritaire";
  if (!high && complex) return "planifier";
  return "faible";
}

export function ImpactComplexityMatrix({ frictions }: { frictions: Friction[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {QUADRANTS.map((q) => {
        const items = frictions.filter((f) => quadrantOf(f) === q.key);
        return (
          <div key={q.key} className={`rounded-2xl border p-4 ${q.tone}`}>
            <div className="mb-1 flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${q.dot}`} />
              <h4 className="font-semibold text-ink">{q.title}</h4>
            </div>
            <p className="mb-3 text-xs text-muted">{q.hint}</p>
            {items.length === 0 ? (
              <p className="text-xs text-muted/60">—</p>
            ) : (
              <ul className="space-y-1.5">
                {items.map((f) => <li key={f.title} className="text-sm text-ink">{f.title}</li>)}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
