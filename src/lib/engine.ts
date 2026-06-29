import type { Analysis, AnalysisInput, JourneyStatus, RadarPoint, ScenarioKey } from "./types";
import { SCENARIOS } from "../data/scenarios";
import { uid } from "./utils";

const KEYWORDS: Record<Exclude<ScenarioKey, "generique">, string[]> = {
  abonnement: ["abonnement", "offre", "modifier", "changer", "forfait", "option", "contrat"],
  reclamation: ["réclamation", "reclamation", "problème", "probleme", "insatisfaction", "panne", "erreur", "plainte", "mécontent", "mecontent"],
  installation: ["installation", "équipement", "equipement", "box", "technicien", "rendez-vous", "rendezvous", "livraison", "activation"],
  commande: ["commande", "livraison", "colis", "suivi", "retard", "expédition", "expedition"],
  remboursement: ["remboursement", "facture", "paiement", "prélèvement", "prelevement", "annulation", "avoir"],
};

export function detectScenario(text: string): ScenarioKey {
  const t = (text || "").toLowerCase();
  let best: ScenarioKey = "generique";
  let bestScore = 0;
  (Object.keys(KEYWORDS) as Exclude<ScenarioKey, "generique">[]).forEach((key) => {
    const score = KEYWORDS[key].reduce((acc, kw) => acc + (t.includes(kw) ? 1 : 0), 0);
    if (score > bestScore) {
      bestScore = score;
      best = key;
    }
  });
  return best;
}

function clamp(n: number, min = 20, max = 95): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function parseTime(str: string): number {
  const v = parseFloat(str.replace(",", ".")) || 0;
  if (str.includes("jour")) return v * 1440;
  if (str.includes("h")) return v * 60;
  return v; // minutes
}

function statusFromSatisfaction(s: number): JourneyStatus {
  if (s < 65) return "Critique";
  if (s < 72) return "À améliorer";
  if (s < 80) return "Stable";
  return "Optimisé";
}

function buildRadar(satisfaction: number, effort: number, continuity: number, fluidity: number, criticalFrictions: number): RadarPoint[] {
  return [
    { axis: "Simplicité", value: clamp(100 - effort) },
    { axis: "Rapidité", value: clamp(satisfaction - 8) },
    { axis: "Transparence", value: clamp(satisfaction - criticalFrictions * 5) },
    { axis: "Personnalisation", value: clamp(satisfaction - 6) },
    { axis: "Continuité", value: clamp(continuity) },
    { axis: "Autonomie client", value: clamp(fluidity + 6) },
  ];
}

export function buildAnalysis(input: AnalysisInput): Analysis {
  const key = input.scenario || detectScenario(input.description);
  const sc = SCENARIOS[key];

  const satisfaction = sc.baseSatisfaction;
  const effort = sc.beforeAfter.effort[0];
  const ba = sc.beforeAfter;
  const channels = new Set(sc.steps.map((s) => s.channel).filter((c) => c !== "—")).size;
  const frictionCount = sc.frictions.length;
  const criticalFrictions = sc.frictions.filter((f) => f.impact === "critique" || f.impact === "élevé").length;

  const fluidity = clamp((satisfaction + (100 - effort)) / 2);
  const continuity = clamp(satisfaction - criticalFrictions * 7);
  const potential = clamp(ba.satisfaction[1] - ba.satisfaction[0] + 50, 30, 96);

  const avoidableContacts = Math.round((ba.contacts[0] - ba.contacts[1]) / ba.contacts[0] * 50);
  const contactDrop = Math.round((ba.contacts[0] - ba.contacts[1]) / ba.contacts[0] * 100);
  const tb = parseTime(ba.temps[0]);
  const ta = parseTime(ba.temps[1]);
  const delayReduction = Math.min(88, Math.round((tb - ta) / tb * 100));

  const volume = input.volume || 250;

  return {
    id: uid(),
    createdAt: new Date().toISOString(),
    title: input.name?.trim() || sc.title,
    subtitle: sc.subtitle,
    scenario: key,
    department: input.department?.trim() || "Relation client",
    clientType: input.clientType?.trim() || "Particulier",
    goal: input.goal?.trim() || sc.pitch,
    channels,
    volume,
    status: statusFromSatisfaction(satisfaction),
    satisfaction,
    effort,
    fluidity,
    continuity,
    potential,
    resolutionTime: ba.temps[0],
    frictionCount,
    criticalFrictions,
    avoidableContacts,
    contactDrop,
    delayReduction,
    gauge: potential,
    radar: buildRadar(satisfaction, effort, continuity, fluidity, criticalFrictions),
    steps: sc.steps,
    frictions: sc.frictions,
    targetSteps: sc.targetSteps,
    beforeAfter: ba,
    roadmap: sc.roadmap,
    mainReco: sc.mainReco,
    reportContext: sc.reportContext,
    hypothesis: `Estimation de démonstration basée sur ~${volume} demandes/mois, ${channels} canaux et ${frictionCount} frictions détectées.`,
  };
}

export function makeSeed(key: ScenarioKey, over: Partial<Analysis> & { id: string }): Analysis {
  const sc = SCENARIOS[key];
  const base = buildAnalysis({
    name: sc.title,
    goal: sc.pitch,
    clientType: "Particulier",
    channels: "",
    department: "Relation client",
    volume: over.volume ?? 250,
    resolutionTime: sc.beforeAfter.temps[0],
    description: sc.title,
    scenario: key,
    objective: "Augmenter la satisfaction",
    digitalLevel: "Parcours hybride",
    humanValidation: true,
  });
  return { ...base, ...over };
}
