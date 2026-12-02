import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

// Briques communes aux sections de la landing (NdLanding, annexe 1.12 §0.2), au style « Étudium Campus » depuis le
// 2 décembre 2026 : de vraies photos d'étudiants africains, du verre façon iPhone posé dessus, des titres gras et un
// surligneur au bleu Étudium sur un à trois mots clés.

/** Section sur fond blanc (SECTION-BLANCHE). */
export const SECTION_BLANCHE = "box-border min-w-0 rounded-panneau bg-panneau p-[clamp(28px,5vw,64px)] max-sm:px-5 max-sm:py-7";
/** Section posée sur le fond de la page (SECTION-NUE). */
export const SECTION_NUE = "box-border min-w-0 rounded-panneau px-[clamp(0px,1vw,12px)] py-[clamp(18px,2.6vw,32px)]";
/** Section sombre, bleu nuit, aux grands arrondis (« Comment ça marche »). */
export const SECTION_NUIT = "box-border min-w-0 rounded-[36px] bg-nuit p-[clamp(24px,4.5vw,64px)] max-sm:rounded-[28px] max-sm:px-5 max-sm:py-7";
/** Une carte blanche aux grands arrondis du style « Étudium Campus ». */
export const CARTE_CAMPUS = "box-border min-w-0 rounded-[28px] bg-panneau max-sm:rounded-[24px]";

/**
 * Un élément qui apparaît en glissant quand il entre à l'écran (composant Apparitions) ; `rang` le décale un peu après
 * ses voisins de rangée.
 */
export const apparition = (rang = 0) => ({
  "data-apparition": "",
  style: { "--delai": rang } as CSSProperties,
  // Une section chargée en différé (formations, formules) peut déjà être apparue (`data-visible`) quand React la reprend :
  // l'écart d'attribut est voulu.
  suppressHydrationWarning: true,
});

// Les cartes douces sont communes à tout le site depuis le 1er décembre 2026 (ui/Doux).
export { CARTE_DOUCE, TEINTES_CARTE, type TeinteCarte } from "@/components/ui/Doux";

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

/** Titre de section (H2-SECTION), style « Étudium Campus » (2 décembre 2026) : gras, serré, nuit ; 26 px sur téléphone. */
export const TITRE_SECTION = "m-0 text-[clamp(30px,3.4vw,46px)] leading-[1.08] font-bold tracking-[-0.035em] text-balance max-sm:text-[26px] max-sm:leading-[1.12]";

/** Surtitre d'une section de la page d'accueil : petite pilule en capitales, blanche (ou translucide sur fond nuit). */
export function Surtitre({ children, sombre = false, className }: { children: ReactNode; sombre?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 self-start rounded-full px-3.5 py-[7px] text-[12.5px] leading-4 font-semibold tracking-[0.06em] uppercase max-sm:px-3 max-sm:py-1.5 max-sm:text-[11px]",
        sombre ? "bg-white/10 text-white/90" : "bg-panneau text-ardoise-fonce ring-1 ring-[#DDE1EE] ring-inset",
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * En-tête d'une section (EN-TÊTE-SECTION) : surtitre, titre (h2, relié à la section par `idTitre`, un mot clé peut
 * porter le surligneur) et chapeau. `centre` : centré au-dessus d'une grille ; `sombre` : sur fond nuit.
 */
export function EnTeteSection({
  surtitre,
  titre,
  idTitre,
  chapeau,
  centre = false,
  sombre = false,
}: {
  surtitre: string;
  titre: ReactNode;
  idTitre: string;
  chapeau?: string;
  centre?: boolean;
  sombre?: boolean;
}) {
  return (
    <div {...apparition()} className={cn("flex max-w-[820px] min-w-0 flex-col gap-4 max-sm:gap-3", centre && "mx-auto items-center text-center")}>
      <Surtitre sombre={sombre} className={cn(centre && "self-center")}>
        {surtitre}
      </Surtitre>
      <h2 id={idTitre} className={cn(TITRE_SECTION, sombre ? "text-white" : "text-nuit")}>
        {titre}
      </h2>
      {chapeau && (
        <p
          className={cn(
            "m-0 max-w-[600px] text-base leading-[26px] text-pretty max-sm:text-[15px] max-sm:leading-6",
            sombre ? "text-white/75" : "text-ardoise",
            centre && "mx-auto",
          )}
        >
          {chapeau}
        </p>
      )}
    </div>
  );
}
