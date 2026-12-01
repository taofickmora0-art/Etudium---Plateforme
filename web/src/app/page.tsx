import { Suspense } from "react";
import type { Metadata } from "next";
import { ContenuLanding, FormationsDepuisBase, FormulesDepuisBase } from "@/components/landing/ContenuLanding";
import { FormationsEnAttente } from "@/components/landing/SectionFormations";
import { SectionFormules } from "@/components/landing/SectionFormules";
import { CadrePublic } from "@/components/site/CadrePublic";

export const metadata: Metadata = {
  title: "Étudium · L’écosystème des étudiants, pendant et après leurs études",
  description:
    "Étudium accompagne les étudiants et les jeunes diplômés pendant et après leurs études : des compétences pratiques, académiques et digitales pour réussir leur parcours universitaire, développer des revenus et préparer leur avenir professionnel.",
};

/**
 * La racine : la landing publique (spec du lot 1, §2 et §9), pour tous : un compte connecté la voit aussi, avec
 * « Accéder à l'espace membre » dans l'en-tête et en haut de page (demande du 3 novembre 2026). Les formations sont lues en base pendant que le reste s'affiche, leur place
 * réservée.
 */
export default function Racine() {
  return (
    <CadrePublic campus>
      <ContenuLanding
        formations={
          <Suspense fallback={<FormationsEnAttente />}>
            <FormationsDepuisBase />
          </Suspense>
        }
        formules={
          <Suspense fallback={<SectionFormules formules={[]} />}>
            <FormulesDepuisBase />
          </Suspense>
        }
      />
    </CadrePublic>
  );
}
