import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue.ts";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
import type { LignePanier, Produit } from "./types.ts";
import { Panier } from "./components/Panier";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
       const [recherche, setRecherche] = useState("")
      const [categorie, setCategorie] = useState("toutes");
  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }
  function retirer(idProduit: number): void {
  setPanier(retirerDuPanier(panier, idProduit));
}

const texte = recherche.trim().toLowerCase();
const produitsAffiches = catalogue.filter(
  (produit) =>
    (categorie === "toutes" || produit.categorie === categorie) &&
    produit.nom.toLowerCase().includes(texte)
);

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
       <section>
  <div className="filtres">
    <input
      type="search"
      placeholder="Rechercher un produit"
      value={recherche}
      onChange={(e) => setRecherche(e.target.value)}
    />
    <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
      <option value="toutes">toutes</option>
      <option value="vetements">vetements</option>
      <option value="chaussures">chaussures</option>
      <option value="accessoires">accessoires</option>
      <option value="maison">maison</option>
    </select>
  </div>
  <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
</section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;