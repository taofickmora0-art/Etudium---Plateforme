import type { Metadata } from "next";
import { AuthHeading, AuthLayout } from "@/components/auth/AuthLayout";
import { SignInNotices } from "@/components/auth/FromAddress";
import { SignInForm } from "@/components/auth/SignInForm";
import { TrioParcours } from "@/components/ui/TuilesParcours";

export const metadata: Metadata = { title: "Connexion · Étudium" };

/**
 * Connexion (NdConnexion, NdConnexionErreur, NdSessionExpiree, NdMobConnexion).
 * Page statique : l'adresse (session expirée, retour de Google, page demandée) est lue dans le navigateur.
 */
export default function ConnexionPage() {
  return (
    <AuthLayout aside="connexion">
      <AuthHeading
        title="Content de vous revoir"
        illustration={
          // Les trois parcours en tuiles, sur téléphone (style de la page d'accueil, 1er décembre 2026).
          <TrioParcours taille="sm" className="lg:hidden" />
        }
      >
        Connectez-vous pour reprendre votre apprentissage.
      </AuthHeading>
      <SignInNotices />
      <SignInForm />
    </AuthLayout>
  );
}
