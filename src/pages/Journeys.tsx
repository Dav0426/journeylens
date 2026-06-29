import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Copy, Trash2, Download, ArrowRight, Route, Plus } from "lucide-react";
import { Card, Button, Badge, Input, Select, PageHeader } from "../components/ui";
import { loadAnalyses, deleteAnalysis, upsertAnalysis } from "../lib/storage";
import { uid, formatDate, download } from "../lib/utils";
import type { Analysis } from "../lib/types";

const statusTone = (s: string) => (s === "Critique" ? "danger" : s === "À améliorer" ? "warning" : s === "Optimisé" ? "success" : "cyan");
const channelsOf = (a: Analysis) => Array.from(new Set(a.steps.map((s) => s.channel).filter((c) => c !== "—")));

export default function Journeys() {
  const nav = useNavigate();
  const [list, setList] = useState<Analysis[]>(() => loadAnalyses());
  const [q, setQ] = useState("");
  const [priority, setPriority] = useState("all");
  const [channel, setChannel] = useState("all");
  const [sat, setSat] = useState("all");
  const [sort, setSort] = useState("recent");

  const channels = useMemo(() => Array.from(new Set(list.flatMap(channelsOf))).sort(), [list]);

  const filtered = useMemo(() => {
    let r = list.filter((a) => {
      const mq = (a.title + a.department).toLowerCase().includes(q.toLowerCase());
      const mp = priority === "all" || a.status === priority;
      const mc = channel === "all" || channelsOf(a).includes(channel);
      const ms = sat === "all" || (sat === "low" ? a.satisfaction < 65 : sat === "mid" ? a.satisfaction >= 65 && a.satisfaction < 80 : a.satisfaction >= 80);
      return mq && mp && mc && ms;
    });
    r = [...r].sort((x, y) => (sort === "satisfaction" ? x.satisfaction - y.satisfaction : +new Date(y.createdAt) - +new Date(x.createdAt)));
    return r;
  }, [list, q, priority, channel, sat, sort]);

  const remove = (id: string) => setList(deleteAnalysis(id));
  const duplicate = (a: Analysis) => setList(upsertAnalysis({ ...a, id: uid(), title: `${a.title} (copie)`, createdAt: new Date().toISOString() }));
  const exportOne = (a: Analysis) => download(`${a.title.replace(/\s+/g, "-").toLowerCase()}.json`, JSON.stringify(a, null, 2));

  return (
    <div>
      <PageHeader
        title="Parcours clients"
        subtitle="Retrouvez, ouvrez et gérez vos parcours analysés (stockés localement)."
        action={<Button variant="primary" onClick={() => nav("/nouvelle")}><Plus className="h-4 w-4" /> Nouveau parcours</Button>}
      />

      <Card className="mb-5 p-4">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un parcours…" className="pl-9" />
          </div>
          <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="all">Toutes priorités</option>
            <option value="Critique">Critique</option><option value="À améliorer">À améliorer</option>
            <option value="Stable">Stable</option><option value="Optimisé">Optimisé</option>
          </Select>
          <Select value={channel} onChange={(e) => setChannel(e.target.value)}>
            <option value="all">Tous les canaux</option>
            {channels.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
          <Select value={sat} onChange={(e) => setSat(e.target.value)}>
            <option value="all">Toute satisfaction</option>
            <option value="low">Faible (&lt; 65 %)</option>
            <option value="mid">Moyenne (65–79 %)</option>
            <option value="high">Élevée (≥ 80 %)</option>
          </Select>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-muted">{filtered.length} parcours</span>
          <Select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 w-auto">
            <option value="recent">Plus récents</option>
            <option value="satisfaction">Satisfaction croissante</option>
          </Select>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card className="grid place-items-center p-16 text-center">
          <Route className="mb-3 h-10 w-10 text-muted/50" />
          <p className="text-muted">Aucun parcours ne correspond à votre recherche.</p>
        </Card>
      ) : (
        <div className="grid gap-3">
          {filtered.map((a) => (
            <Card key={a.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <button onClick={() => nav(`/analysis/${a.id}`)} className="min-w-0 flex-1 rounded-lg text-left focus-ring">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="truncate font-semibold text-ink">{a.title}</h4>
                  <Badge tone={statusTone(a.status) as never}>{a.status}</Badge>
                </div>
                <div className="mt-0.5 text-xs text-muted">{a.department} · {formatDate(a.createdAt)} · Satisfaction {a.satisfaction} % · {a.frictionCount} frictions</div>
              </button>
              <div className="flex items-center gap-1.5">
                <Button variant="ghost" size="sm" onClick={() => exportOne(a)} title="Exporter en JSON"><Download className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => duplicate(a)} title="Dupliquer"><Copy className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => remove(a.id)} title="Supprimer" className="hover:text-danger"><Trash2 className="h-4 w-4" /></Button>
                <Button variant="secondary" size="sm" onClick={() => nav(`/analysis/${a.id}`)}>Ouvrir <ArrowRight className="h-3.5 w-3.5" /></Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
