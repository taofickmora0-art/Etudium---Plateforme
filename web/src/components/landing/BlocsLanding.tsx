import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

// Briques communes aux sections de la landing (NdLanding, annexe 1.12 §0.2), passées au style clair de Gradia le
// 1er décembre 2026 (essai) : sections posées sur la page, en-têtes centrés, cartes douces à dégradé pastel.

/** Section sur fond blanc (SECTION-BLANCHE). */
export const SECTION_BLANCHE = "box-border min-w-0 rounded-panneau bg-panneau p-[clamp(28px,5vw,64px)] max-sm:px-5 max-sm:py-7";
/** Section posée sur le fond de la page (SECTION-NUE) ; un peu moins haute depuis le 1er décembre 2026. */
export const SECTION_NUE = "box-border min-w-0 rounded-panneau px-[clamp(4px,2.5vw,36px)] py-[clamp(24px,3.6vw,44px)]";

/**
 * Un élément qui apparaît en glissant quand il entre à l'écran (composant Apparitions) ; `rang` le décale un peu après
 * ses voisins de rangée.
 */
export const apparition = (rang = 0) => ({ "data-apparition": "", style: { "--delai": rang } as CSSProperties });

/**
 * Carte douce (style Gradia) : blanche, bord blanc, ombre bleutée très diffuse ; `TEINTES_CARTE` y ajoute un dégradé
 * pastel qui part d'un coin.
 */
export const CARTE_DOUCE =
  "relative box-border flex min-w-0 flex-col rounded-bloc border border-white bg-panneau shadow-[0_1px_2px_rgba(20,20,30,0.04),0_24px_46px_-30px_rgba(11,24,201,0.38)]";

/** Les dégradés pastel des cartes douces, aux couleurs des parcours. */
export const TEINTES_CARTE = {
  aucune: "",
  bleu: "bg-[radial-gradient(120%_90%_at_0%_0%,#E2E6FF_0%,rgba(255,255,255,0)_62%),radial-gradient(90%_70%_at_100%_100%,#F0EDFF_0%,rgba(255,255,255,0)_60%)]",
  violet: "bg-[radial-gradient(120%_90%_at_0%_0%,#EDE6FF_0%,rgba(255,255,255,0)_62%),radial-gradient(90%_70%_at_100%_100%,#FCE9F6_0%,rgba(255,255,255,0)_60%)]",
  orange: "bg-[radial-gradient(120%_90%_at_0%_0%,#FFEADB_0%,rgba(255,255,255,0)_62%),radial-gradient(90%_70%_at_100%_100%,#FFF6D9_0%,rgba(255,255,255,0)_60%)]",
  vert: "bg-[radial-gradient(120%_90%_at_0%_0%,#DDF5E6_0%,rgba(255,255,255,0)_62%),radial-gradient(90%_70%_at_100%_100%,#E8F0FF_0%,rgba(255,255,255,0)_60%)]",
} as const;

export type TeinteCarte = keyof typeof TEINTES_CARTE;

const TONS_PASTILLE = {
  /** Sur fond bleu (PASTILLE-W). */
  surBleu: "bg-white/14 text-white",
  /** Bleu Étudium (PASTILLE-BLEU). */
  bleu: "bg-bleu-clair text-bleu ring-1 ring-bleu/12 ring-inset",
  /** Sur le fond de la page (PASTILLE-BLANC). */
  blanc: "bg-panneau text-bleu ring-1 ring-bleu/12 ring-inset",
  /** Les pastilles de couleur des sections (style Gradia). */
  violet: "bg-digital-fond text-premium-texte ring-1 ring-premium-texte/15 ring-inset",
  orange: "bg-business-fond text-business-texte ring-1 ring-business-texte/15 ring-inset",
  vert: "bg-[#EEF9F2] text-reussite-texte ring-1 ring-reussite-texte/15 ring-inset",
} as const;

export type TonPastille = keyof typeof TONS_PASTILLE;

/** Surtitre de section (PASTILLE). */
export function Pastille({ ton, className, children }: { ton: TonPastille; className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 self-start rounded-full px-[13px] py-1.5 text-[13px] leading-[18px] font-semibold max-sm:px-3 max-sm:py-1 max-sm:text-xs",
        TONS_PASTILLE[ton],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Titre de section (H2-SECTION) : 44 px à 28 px ; 26 px sur téléphone. */
export const TITRE_SECTION = "m-0 text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance max-sm:text-[26px]";

/**
 * En-tête d'une section (EN-TÊTE-SECTION) : pastille, titre (h2, relié à la section par `idTitre`) et chapeau.
 * `centre` : centré au-dessus d'une grille (le cas de toutes les sections depuis le style Gradia) ; `blanc` : sur fond
 * bleu nuit.
 */
export function EnTeteSection({
  pastille,
  ton,
  titre,
  idTitre,
  chapeau,
  centre = false,
  blanc = false,
}: {
  pastille: string;
  ton: TonPastille;
  titre: string;
  idTitre: string;
  chapeau?: string;
  centre?: boolean;
  blanc?: boolean;
}) {
  return (
    <div {...apparition()} className={cn("flex max-w-[800px] min-w-0 flex-col gap-4 max-sm:gap-3", centre && "mx-auto items-center text-center")}>
      <Pastille ton={ton} className={cn(centre && "self-center")}>
        {pastille}
      </Pastille>
      <h2 id={idTitre} className={cn(TITRE_SECTION, blanc ? "text-white" : "text-titre")}>
        {titre}
      </h2>
      {chapeau && (
        <p className={cn("m-0 max-w-[640px] text-[17px] leading-[27px] text-pretty text-ardoise max-sm:text-[15px] max-sm:leading-6", centre && "mx-auto")}>{chapeau}</p>
      )}
    </div>
  );
}
