import type { Metadata } from "next";
import { FormulaireVerification } from "@/components/certificats/FormulaireVerification";
import { BandeauPublic } from "@/components/site/BandeauPublic";
import { Heading, Lead } from "@/components/ui/Text";

export const metadata: Metadata = {
  title: "Vérifier un certificat · Étudium",
  description: "Vérifiez l’authenticité d’un certificat Étudium avec son identifiant ou son QR Code. Aucun compte n’est nécessaire.",
};

const CHAPEAU = "Scannez le QR Code du certificat ou saisissez son identifiant. Aucun compte n’est nécessaire.";

/**
 * « Vérifier un certificat » (NdVerification) : ouverte à tous, sans compte. Un visiteur (cadre public) voit le bandeau
 * de la page d'accueil (style « Étudium Campus », 2 décembre 2026) ; un compte connecté, dans son espace, garde le titre
 * d'avant : l'espace membre ne change pas. Un seul des deux titres s'affiche (l'autre est masqué, donc jamais lu).
 */
export default function Page() {
  return (
    <>
      <BandeauPublic
        className="hidden in-[.cadre-public]:grid"
        surtitre="Certificats"
        titre={
          <>
            Vérifier un <span className="surligneur">certificat</span>
          </>
        }
        chapeau={CHAPEAU}
        photo="diplomee-campus.jpg"
        position="50% 28%"
        etiquette="Vérifiable par QR Code"
      />
      <div className="mx-auto flex w-full max-w-[720px] min-w-0 flex-col gap-6 py-6 in-[.cadre-public]:py-2">
        <div className="in-[.cadre-public]:hidden">
          <Heading level="page">Vérifier un certificat</Heading>
          <Lead className="mt-2.5">{CHAPEAU}</Lead>
        </div>
        <div className="rounded-carte border border-bordure-carte bg-panneau p-6 max-sm:p-4 in-[.cadre-public]:rounded-[28px] in-[.cadre-public]:p-8 in-[.cadre-public]:max-sm:p-5">
          <FormulaireVerification />
        </div>
        <p className="m-0 text-sm leading-[22px] text-discret">
          Le résultat s’affiche sur une page à part, la même que celle du QR Code imprimé sur le certificat.
        </p>
      </div>
    </>
  );
}
