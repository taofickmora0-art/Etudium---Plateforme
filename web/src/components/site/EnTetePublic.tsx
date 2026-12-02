"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { LogoComplet } from "@/components/brand/Logo";
import { IconButton } from "@/components/ui/IconButton";
import { cn } from "@/lib/cn";
import { useConnecte } from "./useConnecte";

/**
 * Liens du site (NdLanding §2). Les ancres sont écrites depuis la racine (« /#formules ») pour marcher aussi depuis le
 * catalogue et les fiches. « Tarifs » mène aux formules de la landing jusqu'à la page Tarifs du lot 2.
 */
export const LIENS_PUBLICS = [
  { href: "/#parcours", label: "Parcours" },
  { href: "/formations", label: "Formations" },
  { href: "/#formules", label: "Tarifs" },
  { href: "/#communaute", label: "Communauté" },
  { href: "/verifier", label: "Vérifier un certificat" },
];

const LIEN = "focus-etudium flex h-[49px] items-center rounded-[14px] px-3.5 text-base font-medium text-texte no-underline transition-colors hover:bg-coque";
const INSCRIPTION =
  "focus-etudium inline-flex items-center justify-center gap-2 rounded-[14px] bg-bleu px-[18px] text-base font-medium text-white no-underline transition-colors hover:bg-bleu-survol";

/**
 * La pilule de la page d'accueil (style Gradia, 1er décembre 2026) : logo sans encadré, liens en petites pilules,
 * boutons arrondis, tout à 40 px de haut.
 */
const PILULE = {
  lien: "h-10 rounded-full px-3.5 text-[15px] text-ardoise hover:bg-bleu-clair hover:text-encre",
  lienActif: "bg-bleu-clair text-bleu",
  bouton: "h-10 rounded-full px-5 text-[15px] font-semibold shadow-[0_10px_20px_-10px_rgba(11,24,201,0.7)]",
};

/**
 * En-tête des pages publiques (NdLanding, NdCataloguePublic, NdFormationPublic), collé en haut de l'écran quand la page
 * défile (demande du 15 octobre 2026), sur le fond de la page. Il tient toujours sur une ligne : sous 1 280 px, logo,
 * « Se connecter » (et l'inscription dès 640 px) et un bouton « Menu » qui déplie les liens et l'inscription.
 */
export function EnTetePublic({ flottant = false, verre = false }: { flottant?: boolean; /** La page d'accueil : la pilule en verre façon iPhone. */ verre?: boolean }) {
  const pathname = usePathname() ?? "";
  const connecte = useConnecte();
  // Le menu est ouvert sur une page : l'en-tête reste monté d'une page à l'autre du catalogue (même mise en page),
  // un changement d'adresse le referme donc de lui-même.
  const [ouvertSur, setOuvertSur] = useState<string | null>(null);
  const ouvert = ouvertSur === pathname;
  const fermer = () => setOuvertSur(null);
  const idMenu = useId();
  const bouton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ouvert) return;
    const surTouche = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      fermer();
      bouton.current?.focus();
    };
    document.addEventListener("keydown", surTouche);
    return () => document.removeEventListener("keydown", surTouche);
  }, [ouvert]);

  const actif = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      data-variante={flottant ? (verre ? "verre" : "flottant") : undefined}
      className={
        flottant
          ? // La page d'accueil (style Gradia, 1er décembre 2026) : une pilule blanche qui flotte au-dessus de la page.
            // Compacte et centrée quand les liens tiennent (1 280 px), sur toute la largeur en dessous.
            cn(
              "sticky top-3 z-40 mx-auto my-3 flex w-full flex-wrap items-center justify-between gap-2 py-1.5 pr-1.5 pl-4 xl:w-fit xl:gap-6 max-sm:top-2 max-sm:my-2 max-sm:pl-3",
              // Le verre de la page d'accueil (2 décembre 2026) : transparent, on voit la page défiler dessous ; un flou un peu
              // plus fort que sur les photos, pour que ses liens ne se mêlent pas aux titres qui passent.
              verre
                ? "verre verre-clair backdrop-blur-[24px] backdrop-brightness-110 backdrop-saturate-200"
                : "border border-white/90 bg-white/80 shadow-[0_14px_36px_-22px_rgba(11,24,201,0.5)] backdrop-blur-md",
              ouvert ? "rounded-[24px]" : "rounded-full",
            )
          : "sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 bg-page py-5 pr-1 max-sm:gap-2 max-sm:py-3 max-sm:pr-0"
      }
    >
      <div className={cn("flex min-w-0 flex-wrap items-center", flottant ? "gap-6" : "gap-3")}>
        <Link
          href="/"
          aria-label="Étudium, accueil"
          className={cn(
            "focus-etudium flex items-center no-underline max-sm:[&_svg]:h-6 max-sm:[&_svg]:w-auto",
            flottant ? "h-10 rounded-full" : "h-[49px] rounded-[14px] bg-coque px-3.5 max-sm:h-10 max-sm:px-3",
          )}
        >
          <LogoComplet hauteur={flottant ? 26 : 30} />
        </Link>
        {/* Les cinq liens ne tiennent à côté des boutons qu'à partir de 1 280 px ; en dessous, ils sont dans le menu. */}
        <nav aria-label="Site Étudium" className={cn("flex flex-wrap items-center max-xl:hidden", flottant ? "gap-1" : "gap-3")}>
          {LIENS_PUBLICS.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              aria-current={actif(lien.href) ? "page" : undefined}
              // Sur le verre transparent de la page d'accueil, les liens en bleu nuit restent lisibles au-dessus des photos.
              className={cn(LIEN, flottant && PILULE.lien, verre && "text-nuit", actif(lien.href) && (flottant ? PILULE.lienActif : "bg-coque"))}
            >
              {lien.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className={cn("flex flex-wrap items-center max-sm:flex-nowrap", flottant ? "gap-1.5" : "gap-3 max-sm:gap-2")}>
        {connecte ? (
          // Compte connecté : un seul bouton vers son espace (demande du 3 novembre 2026).
          // Sur téléphone, un libellé court pour tenir sur la ligne du logo (capture du 3 novembre 2026).
          <Link
            href="/accueil"
            aria-label="Accéder à l’espace membre"
            className={cn(INSCRIPTION, "h-[49px] leading-none whitespace-nowrap max-sm:h-10 max-sm:px-3 max-sm:text-sm", flottant && cn(PILULE.bouton, "max-sm:px-4"))}
          >
            <span className="max-sm:hidden">Accéder à l’espace membre</span>
            <span className="sm:hidden">Espace membre</span>
          </Link>
        ) : (
          <>
            <Link
              href="/connexion"
              className={cn(
                "focus-etudium flex items-center gap-2 font-medium whitespace-nowrap no-underline transition-colors",
                flottant
                  ? "h-10 rounded-full px-4 text-[15px] text-encre hover:bg-bleu-clair max-sm:px-3"
                  : "h-[49px] rounded-[14px] bg-coque px-4 text-base text-texte hover:bg-coque-survol max-sm:h-10 max-sm:px-3 max-sm:text-[15px]",
              )}
            >
              Se connecter
            </Link>
            <Link href="/inscription" className={cn(INSCRIPTION, "h-[49px] leading-none whitespace-nowrap max-sm:hidden", flottant && PILULE.bouton)}>
              Créer mon compte gratuit
            </Link>
          </>
        )}
        <IconButton
          ref={bouton}
          icon={ouvert ? Cancel01Icon : Menu01Icon}
          label="Menu"
          aria-expanded={ouvert}
          aria-controls={ouvert ? idMenu : undefined}
          onClick={() => setOuvertSur((o) => (o === pathname ? null : pathname))}
          className={cn("size-10 xl:hidden", flottant ? "rounded-full" : "rounded-[14px] sm:size-[49px]")}
        />
      </div>
      {ouvert && (
        <nav
          id={idMenu}
          aria-label="Menu du site"
          className={cn(
            "flex max-h-[calc(100dvh-5rem)] basis-full flex-col gap-1 overflow-y-auto rounded-carte bg-panneau p-2 xl:hidden",
            flottant ? "mt-1 mr-0 -ml-2 border-t border-bordure-carte pt-3 max-sm:-ml-1.5" : "shadow-[0_18px_44px_rgba(11,24,201,0.12)]",
          )}
        >
          {LIENS_PUBLICS.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              aria-current={actif(lien.href) ? "page" : undefined}
              onClick={fermer}
              className={cn(LIEN, "h-auto min-h-12 px-3 text-[15px]", actif(lien.href) && "bg-coque")}
            >
              {lien.label}
            </Link>
          ))}
          <Link
            href={connecte ? "/accueil" : "/inscription"}
            onClick={fermer}
            className={cn(INSCRIPTION, "mt-1 min-h-12 py-3 text-center text-[15px] leading-tight", flottant && "rounded-full font-semibold")}
          >
            {connecte ? "Accéder à l’espace membre" : "Créer mon compte gratuit"}
          </Link>
        </nav>
      )}
    </header>
  );
}
