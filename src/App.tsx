// import { Entete } from "./components/Entete";
// // import { CarteProduit } from "./components/CarteProduit";
// import { catalogue } from "./catalogue.ts";
// import { Catalogue } from "./components/Catalogue.tsx";
// function App() {
// return <>
//   <Entete nombreArticles={0} />
//   <Catalogue produits={catalogue} />
// </>
// }
// export default App;
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue.ts";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} />
        </section>
        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}

export default App;