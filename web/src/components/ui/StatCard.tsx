import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { TEINTES_CARTE, type TeinteCarte } from "./Doux";
import type { IconSvgElement } from "./Icon";
import { IconTile, type IconTileTone } from "./IconTile";

type StatCardProps = {
  label: string;
  value: ReactNode;
  /** Ligne sous le chiffre (« +12 % ce mois »). */
  hint?: ReactNode;
  icon?: IconSvgElement;
  /** Couleur de la pastille d'icône : neutre, réussite (certificats), attention (série). */
  tone?: Exclude<IconTileTone, "blanc">;
  className?: string;
  /** Sous le chiffre (barre de progression…). */
  children?: ReactNode;
};

// Le léger dégradé de la carte, de la couleur de sa pastille (style doux de la page d'accueil, 1er décembre 2026).
const TEINTE: Record<Exclude<IconTileTone, "blanc">, TeinteCarte> = { neutre: "aucune", information: "bleu", reussite: "vert", attention: "orange" };

/** Indicateur du tableau de bord (planche « Cartes », « Carte de catalogue et indicateurs »). */
export function StatCard({ label, value, hint, icon, tone = "neutre", className, children }: StatCardProps) {
  return (
    <div
      className={cn(
        "box-border flex min-w-0 flex-col rounded-carte border border-bordure-carte bg-panneau px-[19px] pt-[18px] pb-4",
        TEINTES_CARTE[TEINTE[tone]],
        className,
      )}
    >
      <div className="flex items-center gap-3">
        {icon && <IconTile icon={icon} tone={tone} />}
        <span className="text-sm leading-5 text-discret">{label}</span>
      </div>
      <div className="mt-3.5 text-[28px] leading-9 font-semibold tracking-[-0.02em] text-titre">{value}</div>
      {hint && <div className="mt-0.5 text-xs leading-[18px] text-discret">{hint}</div>}
      {children}
    </div>
  );
}
