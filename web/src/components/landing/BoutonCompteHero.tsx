"use client";

import Link from "next/link";
import { ArrowRight02Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/Icon";
import { useConnecte } from "@/components/site/useConnecte";
import { cn } from "@/lib/cn";

/**
 * Le bouton principal : l'inscription pour un visiteur, l'espace membre pour un compte connecté. `campus` : la pilule
 * bleue de la page d'accueil (style « Étudium Campus », 2 décembre 2026), avec sa pastille jaune et sa flèche ; sinon le
 * bouton bleu des autres pages publiques (appel final des fiches).
 */
export function BoutonCompteHero({ campus = false, className }: { campus?: boolean; className?: string }) {
  const connecte = useConnecte();
  const libelle = connecte ? "Accéder à l’espace membre" : "Créer mon compte gratuit";
  if (campus) {
    return (
      <Link
        href={connecte ? "/accueil" : "/inscription"}
        className={cn(
          "focus-etudium inline-flex min-h-[54px] items-center justify-between gap-3 rounded-full bg-bleu py-[7px] pr-[7px] pl-6 text-[15.5px] leading-tight font-semibold text-white no-underline transition-colors hover:bg-bleu-survol max-sm:min-h-[52px] max-sm:w-full max-sm:pl-5 max-sm:text-[15px]",
          className,
        )}
      >
        <span>{libelle}</span>
        <span aria-hidden="true" className="flex size-10 flex-none items-center justify-center rounded-full bg-surligneur text-nuit">
          <Icon icon={ArrowUpRight01Icon} size={18} />
        </span>
      </Link>
    );
  }
  return (
    <Link
      href={connecte ? "/accueil" : "/inscription"}
      className={cn(
        "focus-etudium inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] bg-bleu px-[22px] py-3 text-center text-base leading-tight font-semibold text-white no-underline shadow-[0_14px_28px_-12px_rgba(11,24,201,0.7)] transition-colors hover:bg-bleu-survol max-sm:w-full",
        className,
      )}
    >
      <span>{libelle}</span>
      <Icon icon={ArrowRight02Icon} size={18} />
    </Link>
  );
}
