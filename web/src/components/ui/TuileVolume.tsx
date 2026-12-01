import type { CSSProperties } from "react";
import { Icon, type IconSvgElement } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

// Le décor « en volume » (d'après le style de gradia.framer.website, aux couleurs d'Étudium) : des tuiles brillantes
// inclinées et des étincelles. Né sur la landing, commun à tout le site depuis le 1er décembre 2026. Toujours décoratif :
// jamais lu, jamais cliquable.

/** Les couleurs des tuiles : celles des parcours (bleu, violet, orange) et le vert de la réussite. */
const TEINTES = {
  bleu: "bg-[linear-gradient(145deg,#6B75FF_0%,#2230E6_45%,#0B18C9_100%)] shadow-[inset_0_2px_1px_rgba(255,255,255,0.5),inset_0_-8px_14px_rgba(4,10,80,0.28),0_22px_34px_-14px_rgba(11,24,201,0.6)]",
  violet:
    "bg-[linear-gradient(145deg,#C4B5FD_0%,#8B5CF6_45%,#6D28D9_100%)] shadow-[inset_0_2px_1px_rgba(255,255,255,0.55),inset_0_-8px_14px_rgba(76,29,149,0.28),0_22px_34px_-14px_rgba(109,40,217,0.55)]",
  orange:
    "bg-[linear-gradient(145deg,#FED7AA_0%,#FB923C_45%,#EA580C_100%)] shadow-[inset_0_2px_1px_rgba(255,255,255,0.6),inset_0_-8px_14px_rgba(124,45,18,0.22),0_22px_34px_-14px_rgba(234,88,12,0.55)]",
  vert: "bg-[linear-gradient(145deg,#A7F3C5_0%,#34C274_45%,#17863F_100%)] shadow-[inset_0_2px_1px_rgba(255,255,255,0.6),inset_0_-8px_14px_rgba(20,83,45,0.25),0_22px_34px_-14px_rgba(23,134,63,0.5)]",
} as const;

export type TeinteTuile = keyof typeof TEINTES;

/**
 * Une tuile en volume : un carré aux coins très arrondis, en dégradé brillant, avec une icône blanche. `className` la
 * place (position, taille, inclinaison) ; `flotte` la fait monter et descendre doucement (jamais si l'utilisateur
 * réduit les animations).
 */
export function TuileVolume({
  icon,
  teinte,
  className,
  flotte = false,
  delai = 0,
}: {
  icon: IconSvgElement;
  teinte: TeinteTuile;
  className?: string;
  flotte?: boolean;
  delai?: number;
}) {
  const style: CSSProperties | undefined = flotte ? { animationDelay: `${delai}s` } : undefined;
  return (
    <span
      data-tuile=""
      style={style}
      className={cn(
        "flex items-center justify-center rounded-[30%] text-white [&_svg]:size-[46%] [&_svg]:drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)]",
        TEINTES[teinte],
        flotte && "animate-flotter motion-reduce:animate-none",
        className,
      )}
    >
      <Icon icon={icon} size={32} strokeWidth={2} />
    </span>
  );
}

/** Une étincelle à quatre branches, de la couleur du texte (`className` : position, taille, couleur). */
export function Etincelle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("block", className)} fill="currentColor">
      <path d="M12 0c.7 6.4 5.6 11.3 12 12-6.4.7-11.3 5.6-12 12-.7-6.4-5.6-11.3-12-12C6.4 11.3 11.3 6.4 12 0Z" />
    </svg>
  );
}
