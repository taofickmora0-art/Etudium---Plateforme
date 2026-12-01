import { cn } from "@/lib/cn";
import { Icon, type IconSvgElement } from "./Icon";

// Pastille carrée qui porte une icône : indicateurs, listes, fichiers.
const SIZES = {
  40: { box: "size-10 rounded-champ", icon: 18 },
  44: { box: "size-11 rounded-[13px]", icon: 20 },
} as const;

// Un léger volume (style doux, 1er décembre 2026) : dégradé du clair vers la teinte, reflet en haut, ombre fine.
const VOLUME = "shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_14px_-10px_rgba(11,24,201,0.45)]";
const TONES = {
  neutre: "bg-[linear-gradient(160deg,#F4F7FD,#E3E9F6)] text-texte",
  blanc: "bg-panneau text-texte ring-1 ring-bordure-carte",
  reussite: "bg-[linear-gradient(160deg,#ECF8F0,#D3EFDD)] text-reussite-texte",
  attention: "bg-[linear-gradient(160deg,#FFF6E5,#FDE8C2)] text-attention-texte",
  information: "bg-[linear-gradient(160deg,#EEF0FF,#D9DEFF)] text-bleu",
} as const;

export type IconTileTone = keyof typeof TONES;

export function IconTile({ icon, size = 40, tone = "neutre", className }: { icon: IconSvgElement; size?: keyof typeof SIZES; tone?: IconTileTone; className?: string }) {
  return (
    <span className={cn("flex flex-none items-center justify-center", SIZES[size].box, VOLUME, TONES[tone], className)}>
      <Icon icon={icon} size={SIZES[size].icon} />
    </span>
  );
}
