import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Save, Copy, Download, Plus, Smile, Gauge as GaugeIcon, Clock, Radio, AlertTriangle,
  PhoneOff, Lightbulb, Printer, CheckCircle2, ArrowRight, Sparkles,
} from "lucide-react";
import { Card, Button, Badge, Tabs, TabsList, TabTrigger, TabPanel, DemoNote } from "../components/ui";
import { Gauge, RadarBlock } from "../components/Charts";
import { JourneyMap } from "../components/JourneyMap";
import { ImpactComplexityMatrix } from "../components/ImpactComplexityMatrix";
import { BeforeAfter } from "../components/BeforeAfter";
import { Roadmap } from "../components/Roadmap";
import { getAnalysis, upsertAnalysis } from "../lib/storage";
import { uid, formatDate } from "../lib/utils";
import type { Analysis, Friction } from "../lib/types";

const frictionTone = (i: Friction["impact"]) => (i === "critique" ? "danger" : i === "élevé" ? "warning" : "default");

export default function AnalysisResult() {
  const { id } = useParams();
  const nav = useNavigate();
  const [a] = useState<Analysis | undefined>(() => (id ? getAnalysis(id) : undefined));
  const [tab, setTab] = useState("synthese");
  const [toast, setToast] = useState("");

  if (!a) {
    return (
      <Card className="grid place-items-center p-16 text-center">
        <p className="text-muted">Parcours introuvable.</p>
        <Button variant="primary" className="mt-4" onClick={() => nav("/nouvelle")}>Lancer une analyse</Button>
      </Card>
    );
  }

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const save = () => { upsertAnalysis(a); flash("Parcours enregistré ✓"); };
  const duplicate = () => {
    const copy: Analysis = { ...a, id: uid(), title: `${a.title} (copie)`, createdAt: new Date().toISOString() };
    upsertAnalysis(copy);
    nav(`/analysis/${copy.id}`);
  };

  const synth = [
    { label: "Satisfaction estimée", value: `${a.satisfaction} %`, icon: Smile, tone: a.satisfaction < 65 ? "danger" : "success" },
    { label: "Effort client", value: `${a.effort} / 100`, icon: GaugeIcon, tone: "warning" },
    { label: "Temps moyen de résolution", value: a.resolutionTime, icon: Clock, tone: "cyan" },
    { label: "Canaux utilisés", value: `${a.channels}`, icon: Radio, tone: "accent" },
    { label: "Frictions critiques", value: `${a.criticalFrictions}`, icon: AlertTriangle, tone: "danger" },
    { label: "Contacts évitables", value: `${a.avoidableContacts} %`, icon: PhoneOff, tone: "coral" },
  ] as const;

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-success/40 bg-success/15 px-4 py-2.5 text-sm font-medium text-success shadow-card animate-in">{toast}</div>
      )}

      {/* En-tête */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-accent">Parcours analysé</div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink md:text-3xl">{a.title}</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">{a.subtitle}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge tone={a.status === "Critique" ? "danger" : "warning"}>Priorité {a.status === "Critique" ? "élevée" : "à suivre"}</Badge>
            {a.satisfaction < 72 && <Badge tone="coral">Satisfaction fragile</Badge>}
            <Badge tone="accent">Potentiel de simplification {a.potential >= 70 ? "élevé" : "modéré"}</Badge>
            <Badge>{a.department}</Badge>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={() => setTab("rapport")}><Download className="h-4 w-4" /> Exporter le rapport</Button>
          <Button variant="secondary" size="sm" onClick={save}><Save className="h-4 w-4" /> Enregistrer</Button>
          <Button variant="secondary" size="sm" onClick={duplicate}><Copy className="h-4 w-4" /> Dupliquer</Button>
          <Button variant="outline" size="sm" onClick={() => nav("/nouvelle")}><Plus className="h-4 w-4" /> Nouvelle</Button>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabTrigger value="synthese">Synthèse</TabTrigger>
          <TabTrigger value="carte">Carte du parcours</TabTrigger>
          <TabTrigger value="frictions">Frictions</TabTrigger>
          <TabTrigger value="avant-apres">Avant / Après</TabTrigger>
          <TabTrigger value="plan">Plan d'action</TabTrigger>
          <TabTrigger value="rapport">Rapport</TabTrigger>
        </TabsList>

        <div className="mt-5">
          {/* SYNTHÈSE */}
          <TabPanel value="synthese">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {synth.map((c) => (
                <Card key={c.label} className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">{c.label}</span>
                    <c.icon className={`h-4 w-4 text-${c.tone}`} />
                  </div>
                  <div className="mt-2 text-2xl font-extrabold text-ink">{c.value}</div>
                </Card>
              ))}
            </div>

            <Card className="mt-4 border-accent/30 bg-accent/5 p-5">
              <div className="mb-1 flex items-center gap-2 text-accent"><Lightbulb className="h-5 w-5" /><h3 className="font-bold text-ink">Recommandation principale</h3></div>
              <p className="text-sm leading-relaxed text-muted">{a.mainReco}</p>
            </Card>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <Card className="p-5">
                <h3 className="mb-1 font-bold text-ink">Potentiel d'amélioration</h3>
                <p className="mb-2 text-xs text-muted">{a.hypothesis}</p>
                <Gauge value={a.gauge} />
              </Card>
              <Card className="p-5">
                <h3 className="mb-3 font-bold text-ink">Qualité perçue du parcours</h3>
                <RadarBlock data={a.radar} />
              </Card>
            </div>
            <DemoNote className="mt-4 text-center" />
          </TabPanel>

          {/* CARTE DU PARCOURS */}
          <TabPanel value="carte">
            <JourneyMap steps={a.steps} />
          </TabPanel>

          {/* FRICTIONS */}
          <TabPanel value="frictions">
            <h3 className="mb-3 font-bold text-ink">Points de friction</h3>
            <div className="space-y-3">
              {[...a.frictions].sort((x, y) => (y.impact === "critique" ? 1 : 0) - (x.impact === "critique" ? 1 : 0)).map((f) => (
                <Card key={f.title} className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold text-ink">{f.title}</h4>
                    <Badge tone={frictionTone(f.impact) as never}>Impact {f.impact}</Badge>
                  </div>
                  <div className="mt-2 grid gap-1.5 text-sm sm:grid-cols-2">
                    <div><span className="font-semibold text-ink">Conséquence : </span><span className="text-muted">{f.consequence}</span></div>
                    <div><span className="font-semibold text-ink">Complexité : </span><span className="text-muted">{f.complexity}</span></div>
                  </div>
                  <div className="mt-2 flex items-start gap-1.5 border-t border-line pt-2.5 text-sm text-accent">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {f.reco}
                  </div>
                </Card>
              ))}
            </div>
            <h3 className="mb-3 mt-6 font-bold text-ink">Matrice impact client / complexité de résolution</h3>
            <ImpactComplexityMatrix frictions={a.frictions} />
          </TabPanel>

          {/* AVANT / APRÈS */}
          <TabPanel value="avant-apres">
            <BeforeAfter before={a.steps} after={a.targetSteps} metrics={a.beforeAfter} />
          </TabPanel>

          {/* PLAN D'ACTION */}
          <TabPanel value="plan">
            <h3 className="mb-4 font-bold text-ink">Feuille de route 30 / 60 / 90 jours</h3>
            <Roadmap phases={a.roadmap} />
          </TabPanel>

          {/* RAPPORT */}
          <TabPanel value="rapport">
            <div className="mb-4 flex justify-end">
              <Button variant="primary" size="sm" onClick={() => window.print()}><Printer className="h-4 w-4" /> Imprimer / Exporter en PDF</Button>
            </div>
            <Card className="p-0">
              <div id="print-report" className="space-y-6 p-7 md:p-10">
                <header className="border-b border-line pb-4">
                  <div className="flex items-center gap-2 text-accent"><Sparkles className="h-4 w-4" /><span className="text-xs font-semibold uppercase tracking-widest">JourneyLens · Customer Journey Intelligence</span></div>
                  <h2 className="mt-2 text-2xl font-extrabold text-ink">Rapport d'analyse du parcours client</h2>
                  <p className="text-sm text-muted">{a.title} · {a.department} · {formatDate(a.createdAt)}</p>
                </header>

                <Section title="Contexte">{a.reportContext}</Section>
                <Section title="Objectif du client">{a.goal}</Section>
                <Section title="Parcours étudié">{a.title} — {a.steps.length} étapes sur {a.channels} canaux, ~{a.volume} demandes/mois.</Section>

                <div>
                  <H3>Indicateurs clés</H3>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {synth.map((c) => (
                      <div key={c.label} className="rounded-xl border border-line bg-surface2/40 p-3">
                        <div className="text-lg font-extrabold text-ink">{c.value}</div>
                        <div className="text-xs text-muted">{c.label}</div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-muted">{a.hypothesis}</p>
                </div>

                <List title="Frictions détectées" items={a.frictions.map((f) => `${f.title} — impact ${f.impact}. ${f.reco}`)} />
                <Section title="Recommandations">{a.mainReco}</Section>
                <List title="Parcours cible" items={a.targetSteps.map((t) => `${t.label} — ${t.detail}`)} />

                <div>
                  <H3>Gains attendus</H3>
                  <ul className="space-y-1 text-sm text-muted">
                    <li>Satisfaction : {a.beforeAfter.satisfaction[0]} % → <b className="text-success">{a.beforeAfter.satisfaction[1]} %</b></li>
                    <li>Temps de résolution : {a.beforeAfter.temps[0]} → <b className="text-success">{a.beforeAfter.temps[1]}</b></li>
                    <li>Contacts moyens : {a.beforeAfter.contacts[0]} → <b className="text-success">{a.beforeAfter.contacts[1]}</b></li>
                    <li>Effort client : {a.beforeAfter.effort[0]} → <b className="text-success">{a.beforeAfter.effort[1]} / 100</b></li>
                  </ul>
                </div>

                <div>
                  <H3>Plan de déploiement</H3>
                  <ul className="space-y-1.5 text-sm text-muted">
                    {a.roadmap.map((p) => <li key={p.range}><b className="text-ink">{p.range} :</b> {p.goal} — {p.actions.slice(0, 2).join(", ")}…</li>)}
                  </ul>
                </div>

                <Section title="Indicateurs de suivi">Satisfaction (CSAT), effort client (CES), taux de résolution au premier contact, taux de contacts répétés, délai moyen de résolution, taux d'adoption du parcours digital.</Section>

                <footer className="border-t border-line pt-3 text-[11px] text-muted">
                  Mode démonstration : les analyses sont générées localement à partir de scénarios et de règles de simulation. Ce rapport ne constitue pas une étude terrain et n'utilise aucune donnée client réelle.
                </footer>
              </div>
            </Card>
          </TabPanel>
        </div>
      </Tabs>

      <div className="flex justify-end">
        <Button variant="ghost" size="sm" onClick={() => nav("/parcours")}>Voir tous les parcours <ArrowRight className="h-4 w-4" /></Button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <div><H3>{title}</H3><p className="text-sm leading-relaxed text-muted">{children}</p></div>;
}
function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-1.5 text-sm font-bold uppercase tracking-wide text-accent">{children}</h3>;
}
function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <H3>{title}</H3>
      <ul className="space-y-1 text-sm text-muted">
        {items.map((i) => <li key={i} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />{i}</li>)}
      </ul>
    </div>
  );
}
