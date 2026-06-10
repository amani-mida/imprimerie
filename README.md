# IMPRIMERIE — Marquette frontend

Application **Next.js** (App Router) servant de **maquette interactive** pour le logiciel de gestion d'une imprimerie.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Écrans disponibles

| Route | Écran |
|-------|--------|
| `/` | Tableau de bord (KPIs, commandes récentes, graphique) |
| `/commandes` | Liste des commandes avec filtres |
| `/commandes/nouvelle` | Formulaire nouvelle commande |
| `/commandes/[id]` | Détail commande (articles, paiements, fichiers) |
| `/commandes/[id]/paiement` | Enregistrer un paiement |
| `/production` | Suivi de production (onglets + barres de progression) |
| `/livraisons` | **Soldes à percevoir à la livraison** (priorité démo client) |
| `/livraison/[id]` | Livraison + encaissement solde + signature |
| `/caisse` | Gestion de caisse |
| `/rapports` | Rapports et graphiques CA |
| `/clients`, `/devis`, `/paiements`, `/produits`, `/parametres` | Modules associés |

## Stack

- **Next.js 16** + TypeScript
- **Tailwind CSS**
- **Lucide React** (icônes)
- **Recharts** (graphiques)

Les données sont **mockées** dans `src/lib/mock-data.ts` — aucune API backend.

## Démo « paiement différé » (problème client)

- Tableau de bord : bannière + liste des soldes à la livraison
- Parcours visuel sur chaque commande : acompte → production → livraison
- `/livraisons` : commandes prêtes avec solde dû (ex. CMD-2024-0055, 0057)
- Détail avec solde : `/commandes/CMD-2024-0056`
