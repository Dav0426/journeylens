import { ShieldCheck, Eye, UserCheck, Lock, Accessibility, XCircle } from "lucide-react";
import { Card, PageHeader } from "../components/ui";

const PRINCIPLES = [
  { icon: Eye, title: "Transparence", text: "Les scores sont construits à partir d'hypothèses explicites et de scénarios de démonstration." },
  { icon: UserCheck, title: "Validation humaine", text: "Les recommandations servent à éclairer les équipes, pas à décider à leur place." },
  { icon: Lock, title: "Protection des données", text: "Le prototype ne collecte aucune donnée client réelle." },
  { icon: Accessibility, title: "Inclusivité", text: "Un parcours digital doit rester accessible et proposer une assistance humaine lorsque nécessaire." },
];

const LIMITS = [
  "ne remplace pas une étude terrain ;",
  "ne prend pas de décision automatique concernant des personnes ;",
  "ne traite pas de données personnelles réelles ;",
  "ne remplace pas les retours clients.",
];

export default function ResponsibleAI() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Concevoir des parcours utiles, responsables et humains" subtitle="JourneyLens assiste la décision, en toute transparence." />

      <div className="grid gap-4 sm:grid-cols-2">
        {PRINCIPLES.map((p) => (
          <Card key={p.title} className="p-5">
            <div className="mb-2 flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent"><p.icon className="h-5 w-5" /></span>
              <h3 className="font-bold text-ink">{p.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted">{p.text}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-5 p-6">
        <div className="mb-3 flex items-center gap-2 text-ink"><ShieldCheck className="h-5 w-5 text-success" /><h3 className="font-bold">Ce que JourneyLens ne fait pas</h3></div>
        <ul className="space-y-2">
          {LIMITS.map((l) => (
            <li key={l} className="flex items-start gap-2 text-sm text-muted"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />{l}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
