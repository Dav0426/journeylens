import type { Analysis } from "./types";
import { SEED_ANALYSES } from "../data/demo";

const KEY = "journeylens.analyses.v1";

export function loadAnalyses(): Analysis[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(SEED_ANALYSES));
      return SEED_ANALYSES;
    }
    return JSON.parse(raw) as Analysis[];
  } catch {
    return SEED_ANALYSES;
  }
}

export function saveAnalyses(list: Analysis[]): void {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function upsertAnalysis(a: Analysis): Analysis[] {
  const list = loadAnalyses();
  const idx = list.findIndex((x) => x.id === a.id);
  if (idx >= 0) list[idx] = a;
  else list.unshift(a);
  saveAnalyses(list);
  return list;
}

export function deleteAnalysis(id: string): Analysis[] {
  const list = loadAnalyses().filter((x) => x.id !== id);
  saveAnalyses(list);
  return list;
}

export function getAnalysis(id: string): Analysis | undefined {
  return loadAnalyses().find((x) => x.id === id);
}

export function resetDemo(): Analysis[] {
  saveAnalyses(SEED_ANALYSES);
  return SEED_ANALYSES;
}

export function exportJSON(): string {
  return JSON.stringify(loadAnalyses(), null, 2);
}

export function importJSON(raw: string): { ok: boolean; count: number; error?: string } {
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return { ok: false, count: 0, error: "Le fichier doit contenir une liste de parcours." };
    const valid = data.filter((x) => x && typeof x.id === "string" && typeof x.title === "string");
    if (valid.length === 0) return { ok: false, count: 0, error: "Aucun parcours valide trouvé." };
    saveAnalyses(valid as Analysis[]);
    return { ok: true, count: valid.length };
  } catch {
    return { ok: false, count: 0, error: "Fichier JSON invalide." };
  }
}
