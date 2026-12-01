import Link from "next/link";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { CarteFormation } from "@/components/catalogue/CarteFormation";
import { GRILLE_QUATRE_OU_DEUX } from "@/components/ui/grilles";
import { Icon } from "@/components/ui/Icon";
import { Skeleton } from "@/components/ui/Skeleton";
import type { CarteCatalogue } from "@/lib/catalogue/types";
import { formationsPourBienCommencer } from "@/lib/landing/selection";
import { apparition, EnTeteSection, SECTION_NUE } from "./BlocsLanding";

/**
 * « Pour bien commencer » (NdLanding §8) : quatre formations publiées (règle de `formationsPourBienCommencer`) et le
 * lien vers tout le catalogue. Aucune formation publiée : la section disparaît.
 */
export function SectionFormations({ cartes }: { cartes: CarteCatalogue[] }) {
  const choix = formationsPourBienCommencer(cartes);
  if (choix.length === 0) return null;
  return (
    <section aria-labelledby="titre-formations" className={SECTION_NUE}>
      <EnTeteSection surtitre="Choisies par l’équipe" titre="Pour bien commencer" idTitre="titre-formations" centre />
      <div {...apparition(1)} className={`mt-10 max-sm:mt-7 max-sm:gap-3 ${GRILLE_QUATRE_OU_DEUX}`}>
        {choix.map((carte) => (
          <CarteFormation key={carte.id} carte={carte} titleAs="h3" />
        ))}
      </div>
      <LienCatalogue />
    </section>
  );
}

/**
 * La section pendant la lecture des formations : même titre et place des quatre cartes réservée, pour que les ancres
 * situées plus bas (« Tarifs », « Questions fréquentes ») ne bougent pas quand les cartes arrivent.
 */
export function FormationsEnAttente() {
  return (
    <section aria-labelledby="titre-formations" aria-busy="true" className={SECTION_NUE}>
      <EnTeteSection surtitre="Choisies par l’équipe" titre="Pour bien commencer" idTitre="titre-formations" centre />
      <div className={`mt-10 max-sm:mt-7 max-sm:gap-3 ${GRILLE_QUATRE_OU_DEUX}`}>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            data-carte-en-attente
            aria-hidden="true"
            className="box-border flex min-w-0 flex-col overflow-hidden rounded-carte border border-bordure-carte bg-panneau"
          >
            <Skeleton className="aspect-video w-full rounded-none" />
            <div className="flex flex-col px-[19px] pt-4 pb-[17px]">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="mt-[11px] h-10 w-full" />
              <Skeleton className="mt-[29px] h-[18px] w-1/3" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** « Voir tout le catalogue », centré sous les cartes : la pilule blanche bordée (style « Étudium Campus »). */
function LienCatalogue() {
  return (
    <div className="mt-10 flex justify-center max-sm:mt-7">
      <Link
        href="/formations"
        className="focus-etudium inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-[#DDE1EE] bg-panneau px-6 text-[15px] font-semibold text-nuit no-underline transition-colors hover:bg-bleu-clair"
      >
        <span>Voir tout le catalogue</span>
        <Icon icon={ArrowRight02Icon} size={18} />
      </Link>
    </div>
  );
}
