import { BandeauPublic } from "@/components/site/BandeauPublic";

export const SOUS_TITRE_CATALOGUE = "Réussite académique, compétences digitales et entrepreneuriat. Chaque fiche propose un aperçu gratuit.";

/**
 * En-tête du catalogue public (NdCataloguePublic), pour un visiteur seulement, au style de la page d'accueil depuis le
 * 2 décembre 2026 : le titre, son mot clé au surligneur bleu, et une étudiante à l'ordinateur, à Cotonou.
 */
export function HerosCatalogue() {
  return (
    <BandeauPublic
      surtitre="Catalogue"
      titre={
        <>
          Toutes les <span className="surligneur">formations</span>
        </>
      }
      chapeau={SOUS_TITRE_CATALOGUE}
      photo="etudiante-cotonou-ordinateur.jpg"
      position="50% 32%"
      etiquette="À votre rythme"
    />
  );
}
