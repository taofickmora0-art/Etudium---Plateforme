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
 * En-tête des pages publiques (NdLanding, NdCataloguePublic, NdFormationPublic), collé en haut de l'écran quand la page
 * défile (demande du 15 octobre 2026), sur le fond de la page. Il tient toujours sur une ligne : sous 1 280 px, logo,
 * « Se connecter » (et l'inscription dès 640 px) et un bouton « Menu » qui déplie les liens et l'inscription.
 */
export function EnTetePublic() {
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
    <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 bg-page py-5 pr-1 max-sm:gap-2 max-sm:py-3 max-sm:pr-0">
      <div className="flex min-w-0 flex-wrap items-center gap-3">
        <Link
          href="/"
          aria-label="Étudium, accueil"
          className="focus-etudium flex h-[49px] items-center rounded-[14px] bg-coque px-3.5 no-underline max-sm:h-10 max-sm:px-3 max-sm:[&_svg]:h-6 max-sm:[&_svg]:w-auto"
        >
          <LogoComplet hauteur={30} />
        </Link>
        {/* Les cinq liens ne tiennent à côté des boutons qu'à partir de 1 280 px ; en dessous, ils sont dans le menu. */}
        <nav aria-label="Site Étudium" className="flex flex-wrap items-center gap-3 max-xl:hidden">
          {LIENS_PUBLICS.map((lien) => (
            <Link key={lien.href} href={lien.href} aria-current={actif(lien.href) ? "page" : undefined} className={cn(LIEN, actif(lien.href) && "bg-coque")}>
              {lien.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex flex-wrap items-center gap-3 max-sm:flex-nowrap max-sm:gap-2">
        {connecte ? (
          // Compte connecté : un seul bouton vers son espace (demande du 3 novembre 2026).
          // Sur téléphone, un libellé court pour tenir sur la ligne du logo (capture du 3 novembre 2026).
          <Link
            href="/accueil"
            aria-label="Accéder à l’espace membre"
            className={cn(INSCRIPTION, "h-[49px] leading-none whitespace-nowrap max-sm:h-10 max-sm:px-3 max-sm:text-sm")}
          >
            <span className="max-sm:hidden">Accéder à l’espace membre</span>
            <span className="sm:hidden">Espace membre</span>
          </Link>
        ) : (
          <>
            <Link
              href="/connexion"
              className="focus-etudium flex h-[49px] items-center gap-2 rounded-[14px] bg-coque px-4 text-base font-medium whitespace-nowrap text-texte no-underline transition-colors hover:bg-coque-survol max-sm:h-10 max-sm:px-3 max-sm:text-[15px]"
            >
              Se connecter
            </Link>
            <Link href="/inscription" className={cn(INSCRIPTION, "h-[49px] leading-none whitespace-nowrap max-sm:hidden")}>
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
          className="size-10 rounded-[14px] max-sm:size-10 sm:size-[49px] xl:hidden"
        />
      </div>
      {ouvert && (
        <nav
          id={idMenu}
          aria-label="Menu du site"
          className="flex max-h-[calc(100dvh-5rem)] basis-full flex-col gap-1 overflow-y-auto rounded-carte bg-panneau p-2 shadow-[0_18px_44px_rgba(11,24,201,0.12)] xl:hidden"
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
            className={cn(INSCRIPTION, "mt-1 min-h-12 py-3 text-center text-[15px] leading-tight")}
          >
            {connecte ? "Accéder à l’espace membre" : "Créer mon compte gratuit"}
          </Link>
        </nav>
      )}
    </header>
  );
}
