import type { Metadata } from "next";
import { AuthHeading, AuthLayout } from "@/components/auth/AuthLayout";
import { SignInNotices } from "@/components/auth/FromAddress";
import { SignInForm } from "@/components/auth/SignInForm";
import { Photo } from "@/components/landing/Photo";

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
          // Sur téléphone, la photo des étudiants de la bannière (style de la page d'accueil, 2 décembre 2026).
          <div aria-hidden="true" className="relative h-32 overflow-hidden rounded-[20px] bg-[#C9CEDF] lg:hidden">
            <Photo fichier="amis-cotonou.jpg" position="30% 72%" sizes="100vw" />
          </div>
        }
      >
        Connectez-vous pour reprendre votre apprentissage.
      </AuthHeading>
      <SignInNotices />
      <SignInForm />
    </AuthLayout>
  );
}
