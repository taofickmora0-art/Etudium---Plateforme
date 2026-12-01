import Link from "next/link";
import { ListeCochee } from "@/components/catalogue/BlocsFiche";
import { Button } from "@/components/ui/Button";
import { dureeAbonnement, montantFcfa } from "@/lib/abonnement/regles";
import type { Formule } from "@/lib/abonnement/types";
import { cn } from "@/lib/cn";
import { FORMULES, PRIX_A_VENIR } from "@/lib/landing/textes";
import { apparition, CARTE_DOUCE, EnTeteSection, SECTION_NUE, TEINTES_CARTE } from "./BlocsLanding";

/** « Choisir » : le visiteur crée son compte, puis arrive sur la souscription de cet abonnement. */
const choisir = (code: string) => `/inscription?next=${encodeURIComponent(`/abonnement/souscrire?formule=${code}`)}`;

/**
 * Formules (NdLanding §9), cible de « Tarifs » : les trois abonnements, leur contenu et leur prix fixé au back-office
 * (lot 2). Sans prix fixé (ou sans lecture possible), « Prix annoncés au lancement » prend la place (et la hauteur) du
 * prix. Une formule désactivée par l'équipe n'est pas proposée.
 */
export function SectionFormules({ formules }: { formules: Formule[] }) {
  return (
    <section id="formules" aria-labelledby="titre-formules" className={SECTION_NUE}>
      <EnTeteSection
        pastille="Formules"
        ton="violet"
        titre="Un abonnement de 3 mois à 1 an, sans prélèvement automatique"
        idTitre="titre-formules"
        chapeau="Vous renouvelez quand vous voulez. Vos formations et vos certificats restent sur votre compte."
        centre
      />
      <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,max(270px,calc((100%-40px)/3))),1fr))] gap-5 max-sm:mt-8 max-sm:gap-3">
        {FORMULES.map((formule, rang) => {
          const code = formule.nom.toLowerCase();
          const enBase = formules.find((f) => f.code === code);
          if (enBase && !enBase.active) return null;
          const enAvant = formule.recommandee;
          const prix = enBase?.prix ?? null;
          return (
            <div
              key={formule.nom}
              data-formule={code}
              {...apparition(rang)}
              className={cn(
                CARTE_DOUCE,
                "p-7 max-sm:p-5",
                // La formule recommandée : un dégradé bleu et violet, et une ombre plus marquée (style Gradia).
                enAvant ? cn(TEINTES_CARTE.violet, "shadow-[0_1px_2px_rgba(20,20,30,0.04),0_30px_60px_-30px_rgba(109,40,217,0.55)] ring-2 ring-premium-texte/15") : TEINTES_CARTE.bleu,
              )}
            >
              <div className="flex min-h-7 items-center justify-between gap-2">
                <h3 className="m-0 text-xl leading-7 font-semibold text-encre">{formule.nom}</h3>
                {enAvant && (
                  <span className="inline-flex items-center rounded-full bg-digital-fond px-2.5 py-1 text-xs leading-[18px] font-semibold text-premium-texte ring-1 ring-premium-texte/15 ring-inset">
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
                    <span className="text-[44px] leading-[48px] font-semibold tracking-[-0.03em] text-titre max-sm:text-[34px] max-sm:leading-10">
                      {montantFcfa(prix)}
                    </span>
                    <span className="text-sm leading-[22px] text-discret">{`pour ${dureeAbonnement(enBase?.dureeMois ?? 3)}`}</span>
                  </p>
                )}
              </div>
              <div aria-hidden="true" className="my-6 h-px bg-bordure-carte max-sm:my-4" />
              <div className="flex-1">
                <ListeCochee
                  elements={formule.points}
                  couleur={enAvant ? "text-premium-texte" : "text-bleu"}
                  couleurTexte="text-texte"
                  taille="text-sm"
                  colonnes="grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-2.5"
                />
              </div>
              <Button
                asChild
                size="lg"
                variant={enAvant ? "principal" : "contour"}
                className={cn("mt-7 w-full max-sm:mt-5", enAvant ? "shadow-[0_14px_28px_-12px_rgba(11,24,201,0.7)]" : "bg-panneau")}
              >
                <Link href={choisir(code)}>{`Choisir ${formule.nom}`}</Link>
              </Button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
