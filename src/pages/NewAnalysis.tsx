import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Wand2, Check, Sparkles, Radio, Map, AlertTriangle, BarChart3, Lightbulb } from "lucide-react";
import { Card, Button, Badge, Input, Textarea, Select, Field, Progress, DemoNote } from "../components/ui";
import { ScenarioIcon } from "../components/ScenarioIcon";
import { SCENARIO_LIST } from "../data/scenarios";
import { EXAMPLE_DESCRIPTION } from "../data/demo";
import { detectScenario, buildAnalysis } from "../lib/engine";
import { upsertAnalysis } from "../lib/storage";
import { cn } from "../lib/utils";
import type { ScenarioKey } from "../lib/types";

const OBJECTIVES = ["Réduire les délais", "Augmenter la satisfaction", "Réduire les contacts inutiles", "Améliorer la résolution au premier contact", "Améliorer la continuité entre les canaux"];
const LEVELS = ["Assistance légère", "Parcours hybride", "Automatisation avancée"] as const;
const GEN_STEPS = [
  { label: "Analyse des canaux", icon: Radio },
  { label: "Cartographie du parcours", icon: Map },
  { label: "Détection des frictions", icon: AlertTriangle },
  { label: "Mesure de l'impact", icon: BarChart3 },
  { label: "Génération des recommandations", icon: Lightbulb },
];

export default function NewAnalysis() {
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [genStep, setGenStep] = useState(-1);

  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [clientType, setClientType] = useState("Particulier");
  const [channels, setChannels] = useState("Web, Téléphone, E-mail");
  const [department, setDepartment] = useState("Relation client");
  const [volume, setVolume] = useState(300);
  const [resolutionTime, setResolutionTime] = useState("1 jour");
  const [description, setDescription] = useState("");
  const [scenario, setScenario] = useState<ScenarioKey>("generique");
  const [objective, setObjective] = useState(OBJECTIVES[1]);
  const [digitalLevel, setDigitalLevel] = useState<(typeof LEVELS)[number]>("Parcours hybride");
  const [humanValidation, setHumanValidation] = useState(true);

  useEffect(() => {
    if (description.trim().length > 12) setScenario(detectScenario(description));
  }, [description]);

  function loadExample() {
    setName("Modification d'abonnement");
    setGoal("Modifier son offre rapidement et sans friction");
    setClientType("Particulier");
    setChannels("Web, Chatbot, Téléphone, E-mail");
    setDepartment("Offres & Abonnements");
    setVolume(320);
    setResolutionTime("1,4 jour");
    setDescription(EXAMPLE_DESCRIPTION);
  }

  function generate() {
    setGenStep(0);
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      if (i >= GEN_STEPS.length) {
        clearInterval(timer);
        const a = buildAnalysis({ name, goal, clientType, channels, department, volume, resolutionTime, description, scenario, objective, digitalLevel, humanValidation });
        upsertAnalysis(a);
        setTimeout(() => nav(`/analysis/${a.id}`), 450);
      } else {
        setGenStep(i);
      }
    }, 650);
  }

  if (genStep >= 0) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <Card className="w-full max-w-md p-8">
          <div className="mb-6 flex items-center gap-2 text-accent"><Sparkles className="h-5 w-5" /><h2 className="text-lg font-bold text-ink">Génération de l'analyse…</h2></div>
          <div className="space-y-3">
            {GEN_STEPS.map((g, i) => {
              const state = i < genStep ? "done" : i === genStep ? "active" : "todo";
              return (
                <motion.div key={g.label} initial={{ opacity: 0.4 }} animate={{ opacity: state === "todo" ? 0.4 : 1 }}
                  className="flex items-center gap-3">
                  <span className={cn("grid h-9 w-9 place-items-center rounded-xl", state === "done" ? "bg-success/20 text-success" : state === "active" ? "bg-accent/20 text-accent" : "bg-surface2 text-muted")}>
                    {state === "done" ? <Check className="h-4 w-4" /> : <g.icon className={cn("h-4 w-4", state === "active" && "animate-pulse")} />}
                  </span>
                  <span className={cn("text-sm", state === "todo" ? "text-muted" : "text-ink")}>{g.label}</span>
                </motion.div>
              );
            })}
          </div>
          <Progress value={(genStep / GEN_STEPS.length) * 100} className="mt-6" />
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">Nouvelle analyse</h1>
        <p className="mt-1 text-sm text-muted">Décrivez le parcours, choisissez un cas de référence et définissez vos objectifs.</p>
      </div>

      {/* Stepper */}
      <div className="mb-6 flex items-center gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors", s <= step ? "bg-accent text-[#0c0a1f]" : "bg-surface2 text-muted")}>{s}</span>
            <span className={cn("hidden text-sm sm:block", s === step ? "font-semibold text-ink" : "text-muted")}>{["Définir le parcours", "Cas de référence", "Objectifs"][s - 1]}</span>
            {s < 3 && <span className={cn("h-px flex-1", s < step ? "bg-accent" : "bg-line")} />}
          </div>
        ))}
      </div>

      <Card className="p-6">
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-ink">Définir le parcours</h2>
              <Button variant="secondary" size="sm" onClick={loadExample}><Wand2 className="h-4 w-4" /> Charger un exemple</Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nom du parcours"><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex : Modification d'abonnement" /></Field>
              <Field label="Objectif du client"><Input value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="Ex : Modifier son offre" /></Field>
              <Field label="Type de client">
                <Select value={clientType} onChange={(e) => setClientType(e.target.value)}>
                  <option>Particulier</option><option>Professionnel</option><option>Grand compte</option><option>Nouveau client</option>
                </Select>
              </Field>
              <Field label="Canaux utilisés"><Input value={channels} onChange={(e) => setChannels(e.target.value)} placeholder="Web, Téléphone…" /></Field>
              <Field label="Département concerné"><Input value={department} onChange={(e) => setDepartment(e.target.value)} /></Field>
              <Field label="Demandes / mois (estimé)"><Input type="number" value={volume} onChange={(e) => setVolume(+e.target.value)} /></Field>
              <Field label="Durée moyenne de résolution"><Input value={resolutionTime} onChange={(e) => setResolutionTime(e.target.value)} placeholder="Ex : 1,4 jour" /></Field>
            </div>
            <Field label="Description libre du parcours" hint="Le scénario est détecté automatiquement à partir de votre description.">
              <Textarea rows={5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Décrivez les étapes telles que le client les vit…" />
            </Field>
            {description.trim().length > 12 && (
              <Badge tone="accent"><Sparkles className="h-3 w-3" /> Scénario détecté : {SCENARIO_LIST.find((s) => s.key === scenario)?.title ?? "Parcours générique"}</Badge>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="mb-1 font-bold text-ink">Choisir un cas de référence</h2>
            <p className="mb-4 text-sm text-muted">Le cas guide la simulation. Le scénario suggéré est pré-sélectionné.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {SCENARIO_LIST.map((s) => {
                const active = scenario === s.key;
                return (
                  <button key={s.key} onClick={() => setScenario(s.key)}
                    className={cn("rounded-2xl border p-4 text-left transition-all focus-ring", active ? "border-accent bg-accent/10 shadow-glow" : "border-line bg-surface hover:border-accent/40")}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className={cn("grid h-10 w-10 place-items-center rounded-xl", active ? "bg-accent/20 text-accent" : "bg-surface2 text-muted")}><ScenarioIcon name={s.icon} className="h-5 w-5" /></span>
                      {active && <Check className="h-5 w-5 text-accent" />}
                    </div>
                    <h3 className="font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1 text-xs text-muted">{s.pitch}</p>
                    <div className="mt-3 flex gap-2">
                      <Badge tone={s.baseSatisfaction < 65 ? "danger" : s.baseSatisfaction < 75 ? "warning" : "success"}>Satisfaction {s.baseSatisfaction} %</Badge>
                      <Badge tone="accent">Potentiel {s.potential}</Badge>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-bold text-ink">Définir les objectifs</h2>
            <div>
              <span className="mb-2 block text-sm font-medium text-ink">Objectif prioritaire</span>
              <div className="grid gap-2 sm:grid-cols-2">
                {OBJECTIVES.map((o) => (
                  <button key={o} onClick={() => setObjective(o)} className={cn("rounded-xl border px-3 py-2.5 text-left text-sm transition-all focus-ring", objective === o ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:text-ink")}>{o}</button>
                ))}
              </div>
            </div>
            <div>
              <span className="mb-2 block text-sm font-medium text-ink">Niveau de digitalisation souhaité</span>
              <div className="grid gap-2 sm:grid-cols-3">
                {LEVELS.map((l) => (
                  <button key={l} onClick={() => setDigitalLevel(l)} className={cn("rounded-xl border px-3 py-2.5 text-center text-sm transition-all focus-ring", digitalLevel === l ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:text-ink")}>{l}</button>
                ))}
              </div>
            </div>
            <div>
              <span className="mb-2 block text-sm font-medium text-ink">Conserver une validation humaine</span>
              <div className="flex gap-2">
                {[true, false].map((v) => (
                  <button key={String(v)} onClick={() => setHumanValidation(v)} className={cn("rounded-xl border px-5 py-2.5 text-sm transition-all focus-ring", humanValidation === v ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:text-ink")}>{v ? "Oui" : "Non"}</button>
                ))}
              </div>
            </div>
            <DemoNote />
          </div>
        )}

        {/* Nav */}
        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <Button variant="ghost" onClick={() => (step > 1 ? setStep(step - 1) : nav("/"))}><ArrowLeft className="h-4 w-4" /> {step > 1 ? "Précédent" : "Annuler"}</Button>
          {step < 3 ? (
            <Button variant="primary" onClick={() => setStep(step + 1)}>Continuer <ArrowRight className="h-4 w-4" /></Button>
          ) : (
            <Button variant="primary" onClick={generate}><Sparkles className="h-4 w-4" /> Générer l'analyse JourneyLens</Button>
          )}
        </div>
      </Card>
    </div>
  );
}
