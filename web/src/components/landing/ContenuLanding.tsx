import type { ReactNode } from "react";
import { unstable_rethrow } from "next/navigation";
import { lireFormules } from "@/lib/abonnement/data";
import { listCatalogue } from "@/lib/catalogue/data";
import { SCRIPT_APPARITIONS } from "@/lib/landing/apparitions";
import { AppelCampus } from "./AppelCampus";
import { Apparitions } from "./Apparitions";
import { HeroLanding } from "./HeroLanding";
import { SectionCommunaute } from "./SectionCommunaute";
import { SectionFaq } from "./SectionFaq";
import { SectionFormations } from "./SectionFormations";
import { SectionFormules } from "./SectionFormules";
import { SectionParcours } from "./SectionParcours";
import { BandeEnBref, SectionEtapes, SectionMoments } from "./SectionsPresentation";

/**
 * Une lecture en base qui échoue donne une liste vide (et une trace), plutôt qu'une page en erreur. Les interruptions
 * de Next (pré-rendu, rendu dynamique) ne sont pas des échecs : elles repartent.
 */
async function lireOuRien<T>(lire: () => Promise<T[]>, quoi: string): Promise<T[]> {
  try {
    return await lire();
  } catch (erreur) {
    unstable_rethrow(erreur);
    console.error(`Landing : lecture des ${quoi} impossible`, erreur);
    return [];
  }
}

/** « Pour bien commencer » ; une lecture impossible retire la section (comme une base sans formation publiée). */
export async function FormationsDepuisBase() {
  return <SectionFormations cartes={await lireOuRien(listCatalogue, "formations")} />;
}

/** Les formules et leurs prix (lot 2) ; une lecture impossible les montre sans prix. */
export async function FormulesDepuisBase() {
  return <SectionFormules formules={await lireOuRien(lireFormules, "formules")} />;
}

/**
 * La landing (NdLanding, spec du lot 1 §9), au style « Étudium Campus » depuis le 2 décembre 2026 : de vraies photos
 * d'étudiants africains, du verre façon iPhone, un surligneur au bleu Étudium. Le haut de page, les faits en bref, le
 * positionnement (« pendant, en parallèle, après »), les parcours, les étapes, les formations, les formules, la communauté
 * et l'accompagnement, les questions fréquentes, l'appel final. Témoignages et chiffres sont absents tant qu'il n'y a ni
 * vrais témoignages ni chiffres parlants (Q11). Les formations et les prix des formules sont lus en base : ils arrivent
 * en propriété (Suspense).
 */
export function ContenuLanding({ formations, formules }: { formations: ReactNode; formules: ReactNode }) {
  return (
    <>
      {/* Les animations d'entrée : les éléments sont cachés dès le premier affichage, puis apparaissent (1er décembre 2026). */}
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_APPARITIONS }} />
      <Apparitions />
      <HeroLanding />
      <BandeEnBref />
      <SectionMoments />
      <SectionParcours />
      <SectionEtapes />
      {formations}
      {formules}
      <SectionCommunaute />
      <SectionFaq />
      <AppelCampus />
    </>
  );
}
