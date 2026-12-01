import { Pastille } from "@/components/landing/BlocsLanding";
import { CARTE_DOUCE, TEINTES_CARTE } from "@/components/ui/Doux";
import { TrioParcours } from "@/components/ui/TuilesParcours";
import { cn } from "@/lib/cn";

export const SOUS_TITRE_CATALOGUE = "Réussite académique, compétences digitales et entrepreneuriat. Chaque fiche propose un aperçu gratuit.";

/**
 * En-tête du catalogue public (NdCataloguePublic), au style clair de la page d'accueil depuis le 1er décembre 2026 :
 * carte douce à dégradé bleu, pastille, titre, texte et les trois parcours en tuiles (toque, ampoule, fusée).
 */
export function HerosCatalogue() {
  return (
    <section className={cn(CARTE_DOUCE, TEINTES_CARTE.bleu, "overflow-hidden p-[clamp(24px,4.5vw,56px)]")}>
      <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-7">
        <div className="min-w-0 flex-[1_1_420px]">
          <div className="flex max-w-[800px] flex-col gap-4 max-sm:gap-3">
            <Pastille ton="bleu">Catalogue</Pastille>
            <h1 className="m-0 text-[clamp(28px,3.5vw,44px)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-titre">Toutes les formations</h1>
            <p className="m-0 max-w-[640px] text-[17px] leading-[27px] text-pretty text-ardoise max-sm:text-[15px] max-sm:leading-6">{SOUS_TITRE_CATALOGUE}</p>
          </div>
        </div>
        <TrioParcours taille="md" className="flex-none px-3 py-2 max-sm:px-1" />
      </div>
    </section>
  );
}
