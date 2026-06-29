# JourneyLens — Customer Journey Intelligence

**L'assistant d'analyse de parcours client.**

JourneyLens aide une entreprise à visualiser un parcours client complet, à repérer les moments
de friction et les ruptures entre canaux, à en mesurer l'impact sur la satisfaction, puis à
concevoir une version améliorée avec une feuille de route et un rapport exportable.

> 🧪 **Prototype indépendant**, présenté comme une démonstration pour une grande entreprise de
> services. Toutes les analyses sont **générées localement** à partir de scénarios et de règles
> de simulation — aucune API payante, aucune clé, aucun serveur externe, aucun compte réel.

---

## ✨ Fonctionnalités

- **Vue d'ensemble** : KPIs, alerte prioritaire, satisfaction par parcours, parcours récents, actions recommandées.
- **Nouvelle analyse** : parcours guidé en 3 étapes (parcours → cas de référence → objectifs) + animation de génération.
- **Moteur d'analyse local** : détection du scénario par mots-clés, scores et estimations transparents.
- **Résultat d'analyse** en 6 onglets :
  - **Synthèse** (6 indicateurs, recommandation, jauge de potentiel, radar de qualité perçue) ;
  - **Carte du parcours** (timeline interactive + courbe émotionnelle + points de rupture) ;
  - **Frictions** (cartes par criticité + matrice impact / complexité) ;
  - **Avant / Après** (transformation animée, comparatif chiffré) ;
  - **Plan d'action** (feuille de route 30 / 60 / 90 jours) ;
  - **Rapport** de direction imprimable / exportable en PDF.
- **Parcours clients** : recherche, filtres (priorité, canal, satisfaction), ouverture, duplication, suppression, export JSON — **LocalStorage**.
- **Démonstrations** : 5 parcours complets prêts à explorer.
- **Insights** : satisfaction moyenne, évolution des irritants, top frictions, canaux, moments sensibles, opportunités.
- **IA responsable** : transparence, validation humaine, protection des données, inclusivité.
- **Paramètres** : thème clair/sombre, activation des animations, réinitialisation, **export / import JSON**.

## 🛠️ Technologies

React · TypeScript · Vite · Tailwind CSS · lucide-react (icônes) · Recharts (graphiques) ·
Framer Motion (animations) · LocalStorage. Composants d'interface maison dans le style shadcn/ui,
pour une démo 100 % autonome.

## 🚀 Lancer le projet

```bash
npm install
npm run dev      # développement (http://localhost:5173)
npm run build    # build de production
npm run preview  # prévisualiser le build
```

## ⚠️ Limites du mode démonstration

- Les scores et estimations sont produits par des **règles locales** à partir d'hypothèses
  explicites — ce ne sont **pas** des données réelles.
- Pas de connexion à un système d'information, pas de traitement de données client réelles.
- L'outil ne remplace pas une étude terrain ni une décision humaine.

## 🔭 Évolutions possibles (version réelle)

- Brancher une **vraie IA** (analyse de la description en langage naturel, génération des
  recommandations et de la carte du parcours) derrière une fonction serveur sécurisée.
- Connexion aux outils de l'entreprise (CRM, ticketing, enquêtes CSAT) en lecture.
- Collecte d'avis clients et boucle de mesure des gains réels après déploiement.
- Espaces multi-utilisateurs, partage et export avancé (PowerPoint / Word).

---

### Phrase pour CV

« Conception d'un prototype d'analyse de parcours client permettant d'identifier les frictions,
visualiser les ruptures omnicanales et prioriser des améliorations de transformation digitale. »

_Prototype réalisé dans un cadre pédagogique (recherche d'alternance en transformation digitale)._
