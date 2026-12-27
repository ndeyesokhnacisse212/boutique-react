# Mini-boutique React

Une mini-boutique avec catalogue, panier, recherche et filtre, en React et TypeScript.

## Lancer le projet

```bash
npm install
npm run dev
```

## Comparaison des deux ateliers

### Fichiers identiques
types.ts, catalogue.ts, panier.ts, outils.ts et style.css, car ils ne manipulent pas la page.

### Avantage et difficulté
Avantage : l'écran se met à jour tout seul, je n'ai pas besoin d'appeler afficherPanier() ou afficherCatalalogue() à chaque fois.
Difficulté : savoir où placer les états (useState).