import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue.ts";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
import type { LignePanier, Produit } from "./types.ts";
import { Panier } from "./components/Panier";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }
  function retirer(idProduit: number): void {
  setPanier(retirerDuPanier(panier, idProduit));
}

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>
        {/* <aside className="panier">
          <h2>Mon panier</h2>
        </aside> */}
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;