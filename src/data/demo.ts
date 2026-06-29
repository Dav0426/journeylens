import type { Analysis } from "../lib/types";
import { makeSeed } from "../lib/engine";

export const KPIS = [
  { key: "journeys", label: "Parcours analysés", value: "18", icon: "Route" },
  { key: "satisfaction", label: "Satisfaction moyenne", value: "72 %", icon: "Smile" },
  { key: "frictions", label: "Frictions critiques détectées", value: "14", icon: "AlertTriangle" },
  { key: "opportunities", label: "Opportunités d'amélioration", value: "31", icon: "Sparkles" },
];

export const ALERT = {
  title: "Risque d'abandon élevé",
  text: "Le parcours « Modification d'abonnement » présente une attente cumulée de 19 minutes et trois transferts avant résolution.",
  target: "jl-demo-abonnement",
};

export const SATISFACTION_BY_JOURNEY = [
  { name: "Modification d'abonnement", value: 61 },
  { name: "Réclamation client", value: 68 },
  { name: "Activation d'un service", value: 79 },
  { name: "Demande de remboursement", value: 57 },
  { name: "Installation d'équipement", value: 84 },
];

export const RECENT_JOURNEYS = [
  { id: "jl-demo-abonnement", name: "Modification d'abonnement", satisfaction: 61, status: "Critique" as const },
  { id: "jl-demo-reclamation", name: "Réclamation client", satisfaction: 68, status: "À améliorer" as const },
  { id: "jl-demo-installation", name: "Installation d'équipement", satisfaction: 84, status: "Optimisé" as const },
  { id: "jl-demo-souscription", name: "Nouvelle souscription", satisfaction: 78, status: "Stable" as const },
];

export const RECOMMENDED_ACTIONS = [
  "Réduire le nombre de transferts entre services",
  "Clarifier les informations avant contact",
  "Déployer une prise en charge omnicanale",
  "Automatiser les notifications de suivi",
];

export const EXAMPLE_DESCRIPTION =
  "Un client souhaite modifier son abonnement. Il commence par chercher une réponse sur le site web, puis utilise le chatbot sans obtenir de solution. Il appelle ensuite le service client, attend plusieurs minutes, est transféré vers un autre conseiller et reçoit la confirmation de sa demande par e-mail le lendemain.";

// 6 parcours préchargés (LocalStorage) — ids stables pour pouvoir les ouvrir / lier
function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

export const SEED_ANALYSES: Analysis[] = [
  makeSeed("abonnement", { id: "jl-demo-abonnement", department: "Offres & Abonnements", volume: 320, createdAt: daysAgo(1) }),
  makeSeed("reclamation", { id: "jl-demo-reclamation", department: "Service après-vente", volume: 410, createdAt: daysAgo(3) }),
  makeSeed("installation", { id: "jl-demo-installation", department: "Déploiement terrain", volume: 180, createdAt: daysAgo(6) }),
  makeSeed("commande", { id: "jl-demo-commande", department: "Logistique", volume: 260, createdAt: daysAgo(9) }),
  makeSeed("remboursement", { id: "jl-demo-remboursement", department: "Facturation", volume: 230, createdAt: daysAgo(12) }),
  makeSeed("generique", { id: "jl-demo-souscription", title: "Nouvelle souscription", department: "Acquisition", volume: 540, satisfaction: 78, status: "Stable", createdAt: daysAgo(15) }),
];

// 5 démonstrations (métadonnées d'affichage)
export const DEMO_CASES = [
  { id: "jl-demo-abonnement", title: "Modification d'abonnement", icon: "RefreshCw", desc: "Le client veut faire évoluer son offre et multiplie les canaux.", satisfaction: 61, potential: "élevé", frictions: 3 },
  { id: "jl-demo-reclamation", title: "Réclamation client", icon: "MessageSquareWarning", desc: "Une réclamation sans visibilité ni suivi de statut.", satisfaction: 68, potential: "élevé", frictions: 4 },
  { id: "jl-demo-installation", title: "Installation d'équipement", icon: "Wrench", desc: "Un parcours maîtrisé, des marges sur la prise de rendez-vous.", satisfaction: 82, potential: "moyen", frictions: 2 },
  { id: "jl-demo-commande", title: "Suivi de commande", icon: "Package", desc: "Un suivi de livraison imprécis qui génère des contacts.", satisfaction: 74, potential: "moyen", frictions: 2 },
  { id: "jl-demo-remboursement", title: "Demande de remboursement", icon: "ReceiptText", desc: "Un processus lent et opaque au moment le plus sensible.", satisfaction: 57, potential: "élevé", frictions: 4 },
];

// Page Insights
export const INSIGHT_OF_WEEK =
  "Les attentes téléphoniques représentent 37 % des irritants critiques détectés dans les parcours analysés.";

export const IRRITANTS_TREND = [
  { week: "S-5", value: 22 },
  { week: "S-4", value: 24 },
  { week: "S-3", value: 19 },
  { week: "S-2", value: 17 },
  { week: "S-1", value: 15 },
  { week: "S", value: 14 },
];

export const TOP_FRICTIONS = [
  { label: "Attente téléphonique trop longue", count: 12 },
  { label: "Chatbot sans continuité", count: 9 },
  { label: "Information introuvable sur le site", count: 8 },
  { label: "Suivi de statut absent", count: 7 },
  { label: "Confirmation tardive", count: 5 },
];

export const CHANNELS_USAGE = [
  { name: "Téléphone", value: 34 },
  { name: "Web", value: 28 },
  { name: "Chatbot", value: 16 },
  { name: "E-mail", value: 14 },
  { name: "Terrain", value: 8 },
];

export const SENSITIVE_MOMENTS = [
  { label: "Attente téléphonique", value: 31 },
  { label: "Utilisation du chatbot", value: 49 },
  { label: "Délai de validation", value: 33 },
  { label: "Transfert entre conseillers", value: 38 },
];

export const OPPORTUNITY_SPLIT = [
  { name: "Quick wins", value: 18 },
  { name: "Projets structurants", value: 13 },
];
