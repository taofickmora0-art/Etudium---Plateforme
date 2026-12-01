"use client";

import Link from "next/link";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/Icon";
import { useConnecte } from "@/components/site/useConnecte";

/**
 * Le bouton principal du haut de la landing : l'inscription pour un visiteur, l'espace membre pour un compte connecté.
 * Bleu plein, avec son halo, sur le hero clair (essai du 1er décembre 2026).
 */
export function BoutonCompteHero() {
  const connecte = useConnecte();
  return (
    <Link
      href={connecte ? "/accueil" : "/inscription"}
      className="focus-etudium inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] bg-bleu px-[22px] py-3 text-center text-base leading-tight font-semibold text-white no-underline shadow-[0_14px_28px_-12px_rgba(11,24,201,0.7)] transition-colors hover:bg-bleu-survol max-sm:w-full"
    >
      <span>{connecte ? "Accéder à l’espace membre" : "Créer mon compte gratuit"}</span>
      <Icon icon={ArrowRight02Icon} size={18} />
    </Link>
  );
}
