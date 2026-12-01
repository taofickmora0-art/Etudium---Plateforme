// Le style doux de la page d'accueil (Gradia, aux couleurs d'Étudium), commun à tout le site depuis le 1er décembre
// 2026 : cartes blanches à bord blanc et ombre bleutée diffuse, dégradés pastel, grands panneaux posés sur le fond rayé.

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

/**
 * Grand panneau blanc posé sur le fond rayé : le contenu de l'espace connecté, les sections du catalogue et des fiches.
 * Bord blanc et ombre bleutée très diffuse, comme les cartes douces.
 */
export const PANNEAU_DOUX =
  "border border-white bg-panneau shadow-[0_1px_2px_rgba(20,20,30,0.04),0_30px_60px_-42px_rgba(11,24,201,0.42)]";

/** L'ombre douce des petites cartes posées sur un panneau blanc (cartes de fiche, d'indicateurs, de listes). */
export const OMBRE_CARTE = "shadow-[0_1px_2px_rgba(20,20,30,0.03),0_16px_32px_-26px_rgba(11,24,201,0.4)]";
