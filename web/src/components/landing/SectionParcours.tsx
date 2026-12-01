import Link from "next/link";
import { AiIdeaIcon, ArrowRight02Icon, Mortarboard01Icon, Rocket01Icon } from "@hugeicons/core-free-icons";
import { ListeCochee } from "@/components/catalogue/BlocsFiche";
import { Icon, type IconSvgElement } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { CouleurParcours } from "@/lib/contenus/libelles";
import { PARCOURS_LANCEMENT, POINTS_PARCOURS } from "@/lib/landing/textes";
import { apparition, CARTE_DOUCE, EnTeteSection, SECTION_NUE, TEINTES_CARTE, type TeinteCarte } from "./BlocsLanding";
import { TuileVolume, type TeinteTuile } from "./Decor";

/**
 * Dégradé de la carte, tuile en volume, couleur d'accent (surtitre, coches, survol du lien) selon la couleur du parcours.
 * Une icône qui parle (demande du 1er décembre 2026) : la toque des études, l'ampoule du digital, la fusée de
 * l'entrepreneuriat, plutôt que la même pile de formes recolorée.
 */
const COULEURS: Record<CouleurParcours, { teinte: TeinteCarte & TeinteTuile; icone: IconSvgElement; accent: string; survol: string }> = {
  academique: { teinte: "bleu", icone: Mortarboard01Icon, accent: "text-bleu", survol: "hover:text-bleu" },
  digital: { teinte: "violet", icone: AiIdeaIcon, accent: "text-premium-texte", survol: "hover:text-premium-texte" },
  business: { teinte: "orange", icone: Rocket01Icon, accent: "text-business-texte", survol: "hover:text-business-texte" },
};

/** Carte d'un parcours (CARTE-PARCOURS) : nom, description, six points et lien vers ses formations. */
function CarteParcours({ parcours, rang }: { parcours: (typeof PARCOURS_LANCEMENT)[number]; rang: number }) {
  const { teinte, icone, accent, survol } = COULEURS[parcours.couleur] ?? COULEURS.academique;
  const points = POINTS_PARCOURS[parcours.slug] ?? [];
  return (
    <div {...apparition(rang)} className={cn(CARTE_DOUCE, TEINTES_CARTE[teinte], "p-[clamp(22px,2.6vw,32px)] max-sm:p-5")}>
      <span aria-hidden="true" className="flex">
        <TuileVolume icon={icone} teinte={teinte} className="size-[76px] -rotate-6 max-sm:size-16" />
      </span>
      <span className={cn("mt-[26px] text-[13px] leading-5 font-semibold tracking-[0.04em] uppercase max-sm:mt-4", accent)}>Parcours</span>
      <h3 className="mt-1 mb-0 min-h-16 text-[26px] leading-8 font-semibold tracking-[-0.02em] text-encre max-sm:min-h-0 max-sm:text-[22px] max-sm:leading-7">
        {parcours.nom}
      </h3>
      <p className="mt-3 mb-0 min-h-24 text-[15px] leading-6 text-pretty text-texte max-sm:min-h-0">{parcours.description}</p>
      <div className="flex-1">
        {points.length > 0 && (
          <>
            <div aria-hidden="true" className="mt-[22px] mb-5 h-px bg-encre/10 max-sm:mt-4 max-sm:mb-4" />
            <ListeCochee elements={points} couleur={accent} taille="text-sm" colonnes="grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-2.5" />
          </>
        )}
      </div>
      <Link
        href={`/formations?parcours=${parcours.slug}`}
        className={cn(
          "focus-etudium mt-[26px] box-border flex min-h-12 items-center justify-between gap-2 rounded-bouton bg-panneau px-4 py-2.5 text-[15px] leading-[22px] font-semibold text-encre no-underline shadow-[0_10px_24px_-16px_rgba(11,24,201,0.5)] ring-1 ring-bordure-carte transition-colors max-sm:mt-5",
          survol,
        )}
      >
        <span>
          Voir les formations du parcours{" "}
          <span className="sr-only">{parcours.nom}</span>
        </span>
        <Icon icon={ArrowRight02Icon} size={18} />
      </Link>
    </div>
  );
}

/** Les trois parcours du lancement (NdLanding §6), cible de « Parcours » dans l'en-tête et des puces du hero. */
export function SectionParcours() {
  return (
    <section id="parcours" aria-labelledby="titre-parcours" className={SECTION_NUE}>
      <EnTeteSection
        pastille="Trois parcours au lancement"
        ton="bleu"
        titre="Choisissez la direction qui vous ressemble"
        idTitre="titre-parcours"
        chapeau="Chaque parcours regroupe des formations qui se complètent. D’autres parcours arriveront."
        centre
      />
      <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,max(290px,calc((100%-40px)/3))),1fr))] gap-5 max-sm:mt-6 max-sm:gap-3">
        {PARCOURS_LANCEMENT.map((p, i) => (
          <CarteParcours key={p.slug} parcours={p} rang={i} />
        ))}
      </div>
    </section>
  );
}
