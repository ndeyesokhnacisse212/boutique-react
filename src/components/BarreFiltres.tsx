type BarreFiltresProps = {
  recherche: string;
  categorie: string;
  onRechercheChange: (texte: string) => void;
  onCategorieChange: (categorie: string) => void;
};

export function BarreFiltres({
  recherche,
  categorie,
  onRechercheChange,
  onCategorieChange,
}: BarreFiltresProps) {
  return (
    <div className="filtres">
      <input
        type="search"
        placeholder="Rechercher un produit"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
      />
      <select
        value={categorie}
        onChange={(e) => onCategorieChange(e.target.value)}
      >
        <option value="toutes">toutes</option>
        <option value="vetements">vetements</option>
        <option value="chaussures">chaussures</option>
        <option value="accessoires">accessoires</option>
        <option value="maison">maison</option>
      </select>
    </div>
  );
}