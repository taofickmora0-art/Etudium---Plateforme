import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import { LogoComplet } from "@/components/brand/Logo";
import { PANNEAU_DOUX } from "@/components/ui/Doux";
import { Icon, type IconSvgElement } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { AuthAside, type AuthAsideVariant } from "./AuthAside";

type AuthLayoutProps = {
  aside: AuthAsideVariant;
  /** Lien de retour en haut à droite (« Retour à la connexion », « Modifier mon adresse »). */
  back?: { href: string; label: string };
  children: ReactNode;
};

/**
 * Mise en page des écrans de compte (NdConnexion) : sur ordinateur, bannière à gauche et formulaire dans un panneau
 * blanc ; sur téléphone (NdMobConnexion), en-tête compact et panneau blanc arrondi en haut. Au style clair de la page
 * d'accueil depuis le 1er décembre 2026 : fond rayé, logo et retour en pilules, panneaux doux.
 */
export function AuthLayout({ aside, back, children }: AuthLayoutProps) {
  return (
    <div className="trame-diagonale flex min-h-dvh flex-col bg-page lg:px-5 lg:pb-5">
      <header className="flex flex-none items-center justify-between gap-3 px-4 py-3 lg:flex-wrap lg:py-5 lg:pr-1 lg:pl-0">
        <div className="flex min-w-0 items-center gap-2">
          <Link
            href="/"
            aria-label="Étudium, accueil"
            className="focus-etudium flex h-[52px] flex-none items-center rounded-full border border-white bg-white/85 shadow-[0_14px_36px_-22px_rgba(11,24,201,0.5)] backdrop-blur-md px-4 no-underline max-lg:h-12 max-lg:px-3.5 max-lg:[&_svg]:h-6 max-lg:[&_svg]:w-auto"
          >
            <LogoComplet hauteur={30} />
          </Link>
        </div>
        {back && (
          <Link
            href={back.href}
            className="focus-etudium cible-tactile relative flex h-[52px] flex-none items-center gap-2 rounded-full border border-white bg-white/85 shadow-[0_14px_36px_-22px_rgba(11,24,201,0.5)] backdrop-blur-md px-5 text-base font-medium whitespace-nowrap text-texte no-underline transition-colors hover:bg-bleu-clair max-lg:size-12 max-lg:justify-center max-lg:px-0"
          >
            <Icon icon={ArrowLeft02Icon} size={20} strokeWidth={1.9} />
            <span className="max-lg:sr-only">{back.label}</span>
          </Link>
        )}
      </header>
      <div className="flex flex-1 lg:flex-wrap lg:items-stretch lg:gap-5">
        <AuthAside variant={aside} />
        <main
          className={cn(
            "mx-2 box-border flex min-w-0 flex-[1_1_400px] justify-center rounded-t-panneau px-4 py-5 lg:mx-0 lg:items-center lg:rounded-panneau lg:p-[clamp(24px,4vw,56px)]",
            PANNEAU_DOUX,
          )}
        >
          <div className="flex w-full max-w-[420px] min-w-0 flex-col gap-[18px]">{children}</div>
        </main>
      </div>
    </div>
  );
}

// Le léger volume des tuiles d'icône (style doux, 1er décembre 2026).
const TILE_TONES = {
  information: "bg-[linear-gradient(160deg,#EEF0FF,#D9DEFF)] text-bleu shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_22px_-14px_rgba(11,24,201,0.55)]",
  reussite: "bg-[linear-gradient(160deg,#ECF8F0,#D3EFDD)] text-reussite-texte shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_22px_-14px_rgba(23,102,58,0.45)]",
} as const;

type AuthHeadingProps = {
  title: ReactNode;
  /** Texte sous le titre. */
  children?: ReactNode;
  /** Pastille de 56 px au-dessus du titre (cadenas, enveloppe). */
  icon?: IconSvgElement;
  iconTone?: keyof typeof TILE_TONES;
  /** À la place de la pastille : une illustration (téléphone, NdMobConnexion). */
  illustration?: ReactNode;
};

/** Haut d'un écran de compte : pastille facultative, titre 32/38, texte 15/24 discret. */
export function AuthHeading({ title, children, icon, iconTone = "information", illustration }: AuthHeadingProps) {
  return (
    <>
      {icon && (
        <span className={cn("flex size-14 flex-none items-center justify-center rounded-carte", TILE_TONES[iconTone])}>
          <Icon icon={icon} size={26} />
        </span>
      )}
      {illustration}
      <div>
        <h1 className="m-0 text-[32px] leading-[38px] font-semibold tracking-[-0.03em] text-balance text-titre">{title}</h1>
        {children && <p className="mt-2.5 mb-0 text-[15px] leading-6 text-pretty text-discret">{children}</p>}
      </div>
    </>
  );
}
