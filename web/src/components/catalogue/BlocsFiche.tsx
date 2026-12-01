import type { ReactNode } from "react";
import Link from "next/link";
import { Clock01Icon, AssignmentsIcon, PlayCircleIcon, Quiz01Icon, SmartPhone01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Avatar } from "@/components/ui/Avatar";
import { AppelFinalLanding } from "@/components/landing/AppelFinalLanding";
import { Icon, type IconSvgElement } from "@/components/ui/Icon";
import { dureeLisible, leconsApercu, nombreDExercices, nombreDeLecons, nombreDeQuiz } from "@/lib/catalogue/regles";
import type { FicheFormation, FormateurFiche } from "@/lib/catalogue/types";
import { cn } from "@/lib/cn";

/** Initiales d'un nom, sans les titres (« Dr Mireille Adjovi » → « MA »). */
export function initialesDe(nom: string) {
  const mots = nom
    .split(/\s+/)
    .filter((m) => m && !/^(dr|pr|me|mme|m)\.?$/i.test(m));
  return ((mots[0]?.[0] ?? "") + (mots.length > 1 ? (mots.at(-1)?.[0] ?? "") : "")).toUpperCase() || "?";
}

/** Ce que contient la formation, d'après ses données (le design liste aussi quiz, exercices, communauté et certificat : lots 3 et 5). */
export function elementsInclus(fiche: FicheFormation): { icone: IconSvgElement; texte: string }[] {
  const apercu = leconsApercu(fiche).length;
  const duree = dureeLisible(fiche.dureeSecondes);
  return [
    fiche.nbLecons > 0 && { icone: PlayCircleIcon, texte: duree ? `${nombreDeLecons(fiche.nbLecons)}, ${duree} au total` : nombreDeLecons(fiche.nbLecons) },
    Boolean(fiche.nbQuiz) && { icone: Quiz01Icon, texte: `${nombreDeQuiz(fiche.nbQuiz)} pour vérifier vos acquis` },
    Boolean(fiche.nbExercices) && {
      icone: AssignmentsIcon,
      texte: `${nombreDExercices(fiche.nbExercices)} ${(fiche.nbExercices ?? 0) > 1 ? "pratiques" : "pratique"}, à faire ou à rendre`,
    },
    apercu > 0 && { icone: Clock01Icon, texte: `${apercu} ${apercu > 1 ? "leçons" : "leçon"} en aperçu gratuit` },
    { icone: SmartPhone01Icon, texte: "Sur ordinateur et sur téléphone" },
  ].filter((e): e is { icone: IconSvgElement; texte: string } => Boolean(e));
}

/**
 * Liste à coches (« Ce que vous allez apprendre », « Inclus dans la formation », formules de la landing).
 * `couleurTexte` : texte blanc sur la formule mise en avant (fond bleu).
 */
export function ListeCochee({
  elements,
  couleur,
  taille = "text-[15px]",
  colonnes,
  couleurTexte = "text-texte",
}: {
  elements: string[];
  couleur: string;
  taille?: string;
  colonnes: string;
  couleurTexte?: string;
}) {
  return (
    <ul className={cn("m-0 grid list-none p-0", colonnes)}>
      {elements.map((element) => (
        <li key={element} className={cn("flex items-start gap-2.5 leading-[22px]", couleurTexte, taille)}>
          <span className={cn("mt-0.5 flex flex-none", couleur)}>
            <Icon icon={Tick02Icon} size={18} />
          </span>
          <span>{element}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Le formateur, d'après la fiche de la formation : le bloc d'avant, gardé en repli quand sa fiche publique ne se lit pas
 * (sans la migration 0070) : nom, titre, présentation et initiales, sans lien, survol ni « Message ».
 */
export function CarteFormateur({ formateur }: { formateur: FormateurFiche }) {
  return (
    <div className="box-border flex min-w-0 flex-col rounded-carte border border-bordure-carte bg-panneau p-5 max-sm:p-4">
      <h2 className="m-0 text-base leading-6 font-semibold text-encre max-sm:text-[15px] max-sm:leading-[22px]">Votre formateur·rice</h2>
      <div className="mt-3.5 flex items-center gap-3">
        <Avatar initials={initialesDe(formateur.nom)} size={44} />
        <span className="flex min-w-0 flex-col">
          <span className="text-[15px] leading-[22px] font-medium text-encre max-sm:text-sm max-sm:leading-5">{formateur.nom}</span>
          <span className="text-[13px] leading-5 text-discret max-sm:text-xs max-sm:leading-[18px]">{formateur.titre}</span>
        </span>
      </div>
      {formateur.presentation && <p className="m-0 mt-3 text-sm leading-[22px] text-pretty text-texte max-sm:text-[13px] max-sm:leading-5">{formateur.presentation}</p>}
    </div>
  );
}

/** Pas encore d'avis : jamais de note inventée (spec §7). La phrase des 50 % s'efface quand le bouton est là. */
export function AvisVides({ variante, phrase = true }: { variante: "public" | "connecte"; phrase?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <p className={cn("m-0 font-medium text-encre", variante === "public" ? "text-lg leading-[26px]" : "text-base leading-6")}>Pas encore d’avis</p>
      {phrase && <p className="m-0 text-[13px] leading-5 text-pretty text-discret">Vous pourrez laisser un avis à partir de 50 % de progression.</p>}
    </div>
  );
}

export const MOTIF_BLEU = "bg-bleu trame-points text-white";

/**
 * L'appel final des pages publiques (fiches) : la même carte claire que la page d'accueil depuis le 1er décembre 2026
 * (titre, inscription, catalogue, tuiles en volume), au lieu de la bande bleue.
 */
export function BandeAppelAction() {
  return <AppelFinalLanding />;
}

export function LienContourBlanc({ href, hauteur, children }: { href: string; hauteur: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "focus-blanc box-border inline-flex items-center justify-center gap-2 rounded-[14px] border border-white/45 bg-transparent text-center leading-tight font-semibold text-white no-underline transition-colors hover:bg-white/14",
        hauteur,
      )}
    >
      {children}
    </Link>
  );
}

/** Bouton blanc sur fond bleu (BTN-BLANC) : le texte passe à la ligne plutôt que de déborder sur un petit écran. */
export function LienBlanc({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="focus-blanc inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] bg-white px-[22px] py-3 text-center text-base leading-tight font-semibold text-bleu no-underline transition-colors hover:bg-bleu-clair"
    >
      {children}
    </Link>
  );
}
