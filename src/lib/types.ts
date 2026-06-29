export type ScenarioKey = "abonnement" | "reclamation" | "installation" | "commande" | "remboursement" | "generique";

export type Emotion = "positif" | "neutre" | "frustration" | "frustration forte" | "soulagement";

export interface JourneyStep {
  label: string;
  channel: string;
  emotion: Emotion;
  time: string;
  satisfaction: number; // 0-100
  comment: string;
  problem?: string; // si présent → friction / rupture
}

export interface Friction {
  title: string;
  impact: "moyen" | "élevé" | "critique";
  consequence: string;
  reco: string;
  complexity: "faible" | "moyenne" | "élevée";
}

export interface RoadmapPhase {
  range: string;
  goal: string;
  actions: string[];
  responsable: string;
  livrable: string;
  indicateur: string;
  priority: "haute" | "moyenne" | "normale";
}

export interface RadarPoint {
  axis: string;
  value: number;
}

export interface BeforeAfter {
  satisfaction: [number, number];
  temps: [string, string];
  contacts: [number, number];
  effort: [number, number];
}

export interface TargetStep {
  label: string;
  detail: string;
}

export interface Scenario {
  key: ScenarioKey;
  title: string;
  icon: string;
  subtitle: string;
  pitch: string;
  baseSatisfaction: number;
  potential: "faible" | "moyen" | "élevé";
  steps: JourneyStep[];
  frictions: Friction[];
  targetSteps: TargetStep[];
  beforeAfter: BeforeAfter;
  roadmap: RoadmapPhase[];
  mainReco: string;
  reportContext: string;
}

export type JourneyStatus = "Critique" | "À améliorer" | "Stable" | "Optimisé";

export interface AnalysisInput {
  name: string;
  goal: string;
  clientType: string;
  channels: string;
  department: string;
  volume: number;
  resolutionTime: string;
  description: string;
  scenario: ScenarioKey;
  objective: string;
  digitalLevel: "Assistance légère" | "Parcours hybride" | "Automatisation avancée";
  humanValidation: boolean;
}

export interface Analysis {
  id: string;
  createdAt: string;
  title: string;
  subtitle: string;
  scenario: ScenarioKey;
  department: string;
  clientType: string;
  goal: string;
  channels: number;
  volume: number;
  status: JourneyStatus;
  // scores
  satisfaction: number;
  effort: number;
  fluidity: number;
  continuity: number;
  potential: number;
  resolutionTime: string;
  frictionCount: number;
  criticalFrictions: number;
  avoidableContacts: number; // %
  contactDrop: number; // %
  delayReduction: number; // %
  gauge: number;
  // contenus
  radar: RadarPoint[];
  steps: JourneyStep[];
  frictions: Friction[];
  targetSteps: TargetStep[];
  beforeAfter: BeforeAfter;
  roadmap: RoadmapPhase[];
  mainReco: string;
  reportContext: string;
  hypothesis: string;
}
