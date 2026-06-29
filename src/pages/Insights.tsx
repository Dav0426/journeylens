import { Lightbulb, TrendingDown } from "lucide-react";
import { Card, Badge, PageHeader, DemoNote } from "../components/ui";
import { SatisfactionBars, TrendLine, HBars, DonutSplit, C } from "../components/Charts";
import {
  SATISFACTION_BY_JOURNEY, IRRITANTS_TREND, TOP_FRICTIONS, CHANNELS_USAGE,
  SENSITIVE_MOMENTS, OPPORTUNITY_SPLIT, INSIGHT_OF_WEEK,
} from "../data/demo";

export default function Insights() {
  return (
    <div>
      <PageHeader title="Insights" subtitle="Une lecture transversale des parcours analysés pour orienter les priorités." />

      {/* Insight de la semaine */}
      <Card className="mb-5 border-accent/30 bg-accent/5 p-5">
        <div className="mb-1 flex items-center gap-2 text-accent"><Lightbulb className="h-5 w-5" /><h3 className="font-bold text-ink">Insight de la semaine</h3><Badge tone="accent">Nouveau</Badge></div>
        <p className="text-sm leading-relaxed text-ink">{INSIGHT_OF_WEEK}</p>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-3 font-bold text-ink">Satisfaction moyenne par parcours</h3>
          <SatisfactionBars data={SATISFACTION_BY_JOURNEY} />
        </Card>
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-bold text-ink">Évolution des irritants critiques</h3>
            <Badge tone="success"><TrendingDown className="h-3 w-3" /> −36 % sur 5 semaines</Badge>
          </div>
          <TrendLine data={IRRITANTS_TREND} />
        </Card>
        <Card className="p-5">
          <h3 className="mb-3 font-bold text-ink">Top 5 des frictions les plus fréquentes</h3>
          <HBars data={TOP_FRICTIONS.map((f) => ({ label: f.label, value: f.count }))} color={C.danger} />
        </Card>
        <Card className="p-5">
          <h3 className="mb-3 font-bold text-ink">Canaux les plus utilisés</h3>
          <HBars data={CHANNELS_USAGE} color={C.cyan} suffix=" %" />
        </Card>
        <Card className="p-5">
          <h3 className="mb-3 font-bold text-ink">Moments du parcours les plus sensibles</h3>
          <p className="mb-2 text-xs text-muted">Satisfaction moyenne mesurée à ces étapes (plus bas = plus sensible).</p>
          <HBars data={SENSITIVE_MOMENTS} color={C.coral} suffix=" %" />
        </Card>
        <Card className="p-5">
          <h3 className="mb-1 font-bold text-ink">Répartition des opportunités</h3>
          <p className="mb-2 text-xs text-muted">Quick wins vs projets structurants.</p>
          <DonutSplit data={OPPORTUNITY_SPLIT} />
          <div className="mt-2 flex justify-center gap-4 text-xs">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: C.accent }} /> Quick wins ({OPPORTUNITY_SPLIT[0].value})</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: C.cyan }} /> Structurants ({OPPORTUNITY_SPLIT[1].value})</span>
          </div>
        </Card>
      </div>
      <DemoNote className="mt-6 text-center" />
    </div>
  );
}
