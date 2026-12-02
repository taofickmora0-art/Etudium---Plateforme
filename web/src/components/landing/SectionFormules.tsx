import Link from "next/link";
import { ListeCochee } from "@/components/catalogue/BlocsFiche";
import { dureeAbonnement, montantFcfa } from "@/lib/abonnement/regles";
import type { Formule } from "@/lib/abonnement/types";
import { cn } from "@/lib/cn";
import { FORMULES, PRIX_A_VENIR } from "@/lib/landing/textes";
import { apparition, EnTeteSection, SECTION_NUE } from "./BlocsLanding";

/** « Choisir » : le visiteur crée son compte, puis arrive sur la souscription de cet abonnement. */
const choisir = (code: string) => `/inscription?next=${encodeURIComponent(`/abonnement/souscrire?formule=${code}`)}`;

/**
 * Le fond d'une carte : blanche, un dégradé pastel au bleu Étudium qui part de deux coins, et un bord en dégradé bleu
 * puis violet (demande du 2 décembre 2026 : garder les cartes claires et leur bord dégradé, aux couleurs de la marque,
 * et plus marqué). La formule recommandée a un dégradé et un bord plus soutenus.
 */
function fondCarte(enAvant: boolean) {
  const pastel = enAvant
    ? "radial-gradient(120% 90% at 0% 0%, #D6DCFF 0%, rgba(255,255,255,0) 62%) padding-box, radial-gradient(90% 70% at 100% 100%, #E3E7FF 0%, rgba(255,255,255,0) 60%) padding-box"
    : "radial-gradient(120% 90% at 0% 0%, #E4E8FF 0%, rgba(255,255,255,0) 60%) padding-box, radial-gradient(90% 70% at 100% 100%, #EEF0FF 0%, rgba(255,255,255,0) 60%) padding-box";
  const bord = enAvant
    ? "linear-gradient(140deg, #0B18C9 0%, #4356F5 38%, #8B5CF6 72%, #C4B5FD 100%) border-box"
    : "linear-gradient(140deg, #7180FF 0%, #C2C8FF 48%, #A78BFA 100%) border-box";
  return `${pastel}, linear-gradient(#ffffff, #ffffff) padding-box, ${bord}`;
}

/**
 * Formules (NdLanding §9), cible de « Tarifs » : les trois abonnements, leur contenu et leur prix fixé au back-office
 * (lot 2). Sans prix fixé (ou sans lecture possible), « Prix annoncés au lancement » prend la place (et la hauteur) du
 * prix. Une formule désactivée par l'équipe n'est pas proposée. Des cartes claires au bord dégradé bleu ; la formule
 * recommandée ressort par un bord plus soutenu, une ombre bleue et son bouton bleu.
 */
export function SectionFormules({ formules }: { formules: Formule[] }) {
  return (
    <section id="formules" aria-labelledby="titre-formules" className={cn(SECTION_NUE, "scroll-mt-24")}>
      <EnTeteSection
        surtitre="Formules"
        titre={
          <>
            Un abonnement de 3 mois à 1 an, <span className="surligneur">sans prélèvement automatique</span>
          </>
        }
        idTitre="titre-formules"
        chapeau="Vous renouvelez quand vous voulez. Vos formations et vos certificats restent sur votre compte."
        centre
      />
      {/* Trois colonnes dès la tablette, une au téléphone : jamais deux cartes puis une seule. */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 max-lg:gap-3 max-sm:mt-7">
        {FORMULES.map((formule, rang) => {
          const code = formule.nom.toLowerCase();
          const enBase = formules.find((f) => f.code === code);
          if (enBase && !enBase.active) return null;
          const enAvant = formule.recommandee;
          const prix = enBase?.prix ?? null;
          const { style, ...animation } = apparition(rang);
          return (
            <div
              key={formule.nom}
              data-formule={code}
              {...animation}
              style={{ ...style, background: fondCarte(enAvant) }}
              className={cn(
                "relative box-border flex min-w-0 flex-col rounded-[24px] p-7 max-lg:p-5",
                enAvant
                  ? "border-[2.5px] border-transparent shadow-[0_1px_2px_rgba(20,20,30,0.04),0_30px_60px_-28px_rgba(11,24,201,0.6)]"
                  : "border-2 border-transparent shadow-[0_1px_2px_rgba(20,20,30,0.04),0_24px_46px_-30px_rgba(11,24,201,0.4)]",
              )}
            >
              <div className="flex min-h-7 items-center justify-between gap-2">
                <h3 className="m-0 text-xl leading-7 font-semibold text-encre">{formule.nom}</h3>
                {enAvant && (
                  <span className="inline-flex items-center rounded-full bg-bleu px-3 py-1 text-xs leading-[18px] font-semibold text-white shadow-[0_6px_14px_-6px_rgba(11,24,201,0.7)]">
                    Recommandée
                  </span>
                )}
              </div>
              <p className="mt-1.5 mb-0 min-h-11 text-sm leading-[22px] text-discret max-sm:min-h-0">{formule.description}</p>
              <div className="mt-[18px] flex min-h-12 items-center max-sm:mt-3 max-sm:min-h-0">
                {prix === null ? (
                  <span className="text-base leading-6 font-medium text-titre">{PRIX_A_VENIR}</span>
                ) : (
                  <p className="m-0 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[44px] leading-[48px] font-semibold tracking-[-0.03em] text-titre max-lg:text-[30px] max-lg:leading-10 max-sm:text-[34px]">
                      {montantFcfa(prix)}
                    </span>
                    <span className="text-sm leading-[22px] text-discret">{`pour ${dureeAbonnement(enBase?.dureeMois ?? 3)}`}</span>
                  </p>
                )}
              </div>
              <div aria-hidden="true" className={cn("my-6 h-px max-sm:my-4", enAvant ? "bg-bleu-bord" : "bg-bordure-carte")} />
              <div className="flex-1">
                <ListeCochee
                  elements={formule.points}
                  couleur="text-bleu"
                  couleurTexte="text-texte"
                  taille="text-sm"
                  colonnes="grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-2.5"
                />
              </div>
              <Link
                href={choisir(code)}
                className={cn(
                  "focus-etudium mt-7 flex min-h-[52px] items-center justify-center rounded-[14px] text-base font-semibold no-underline transition-colors max-sm:mt-5",
                  enAvant
                    ? "bg-bleu text-white shadow-[0_14px_28px_-12px_rgba(11,24,201,0.7)] hover:bg-bleu-survol"
                    : "border border-bleu-bord bg-panneau text-encre hover:bg-bleu-clair",
                )}
              >
                {`Choisir ${formule.nom}`}
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
