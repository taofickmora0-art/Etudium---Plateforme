import { AiIdeaIcon, Mortarboard01Icon, Rocket01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/cn";
import type { IconSvgElement } from "./Icon";
import { TuileVolume, type TeinteTuile } from "./TuileVolume";

export type ParcoursTuile = "academique" | "digital" | "business";

/**
 * L'icône de chaque parcours (demande du 1er décembre 2026), plutôt que la même pile de formes recolorée : la toque des
 * études (bleu), l'ampoule du digital (violet), la fusée de l'entrepreneuriat (orange).
 */
export const TUILE_DE_PARCOURS: Record<ParcoursTuile, { icone: IconSvgElement; teinte: TeinteTuile }> = {
  academique: { icone: Mortarboard01Icon, teinte: "bleu" },
  digital: { icone: AiIdeaIcon, teinte: "violet" },
  business: { icone: Rocket01Icon, teinte: "orange" },
};

/** La tuile en volume d'un parcours (`className` : taille, inclinaison, position). Décorative. */
export function TuileParcours({ parcours, className, flotte, delai }: { parcours: ParcoursTuile; className?: string; flotte?: boolean; delai?: number }) {
  const { icone, teinte } = TUILE_DE_PARCOURS[parcours] ?? TUILE_DE_PARCOURS.academique;
  return <TuileVolume icon={icone} teinte={teinte} className={className} flotte={flotte} delai={delai} />;
}

/** Les trois parcours en tuiles inclinées qui se chevauchent un peu (en-têtes du catalogue, écrans de compte). */
export function TrioParcours({ taille = "md", className }: { taille?: "sm" | "md" | "lg"; className?: string }) {
  const tuile = { sm: "size-14", md: "size-[76px]", lg: "size-[92px]" }[taille];
  const marge = { sm: "-ml-2", md: "-ml-3", lg: "-ml-4" }[taille];
  return (
    <div aria-hidden="true" className={cn("flex items-center", className)}>
      <TuileParcours parcours="academique" className={cn(tuile, "-rotate-8")} />
      <TuileParcours parcours="digital" className={cn(tuile, marge, "z-10 rotate-3")} />
      <TuileParcours parcours="business" className={cn(tuile, marge, "rotate-[-4deg]")} />
    </div>
  );
}
