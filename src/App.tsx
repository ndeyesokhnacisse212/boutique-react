import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue.ts";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
import type { LignePanier, Produit } from "./types.ts";
import { Panier } from "./components/Panier";
import { BarreFiltres } from "./components/BarreFiltres";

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
        <BarreFiltres
          recherche={recherche}
           categorie={categorie}
          onRechercheChange={setRecherche}
           onCategorieChange={setCategorie}
          />
  <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
</section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;