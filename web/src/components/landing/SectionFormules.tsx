import Link from "next/link";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/Icon";
import { dureeAbonnement, montantFcfa } from "@/lib/abonnement/regles";
import type { Formule } from "@/lib/abonnement/types";
import { cn } from "@/lib/cn";
import { FORMULES, PRIX_A_VENIR } from "@/lib/landing/textes";
import { apparition, CARTE_CAMPUS, EnTeteSection, SECTION_NUE } from "./BlocsLanding";

/** « Choisir » : le visiteur crée son compte, puis arrive sur la souscription de cet abonnement. */
const choisir = (code: string) => `/inscription?next=${encodeURIComponent(`/abonnement/souscrire?formule=${code}`)}`;

/**
 * Formules (NdLanding §9), cible de « Tarifs » : les trois abonnements, leur contenu et leur prix fixé au back-office
 * (lot 2). Sans prix fixé (ou sans lecture possible), « Prix annoncés au lancement » prend la place (et la hauteur) du
 * prix. Une formule désactivée par l'équipe n'est pas proposée. Style « Étudium Campus » : des cartes blanches, la
 * formule recommandée en bleu nuit avec le surligneur.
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
      <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5 max-sm:mt-7 max-sm:gap-3">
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
              className={cn(CARTE_CAMPUS, "flex flex-col p-7 max-sm:p-5", enAvant ? "bg-nuit text-white" : "text-nuit")}
            >
              <div className="flex min-h-7 items-center justify-between gap-2">
                <h3 className={cn("m-0 text-xl leading-7 font-bold", enAvant ? "text-white" : "text-nuit")}>{formule.nom}</h3>
                {enAvant && <span className="inline-flex items-center rounded-full bg-surligneur px-3 py-1 text-xs leading-[18px] font-bold text-nuit">Recommandée</span>}
              </div>
              <p className={cn("mt-1.5 mb-0 text-sm leading-[22px]", enAvant ? "text-white/75" : "text-discret")}>{formule.description}</p>
              <div className="mt-[18px] flex min-h-12 items-center max-sm:mt-3 max-sm:min-h-0">
                {prix === null ? (
                  <span className={cn("text-base leading-6 font-semibold", enAvant ? "text-white" : "text-nuit")}>{PRIX_A_VENIR}</span>
                ) : (
                  <p className="m-0 flex flex-wrap items-baseline gap-x-2">
                    <span className={cn("text-[44px] leading-[48px] font-bold tracking-[-0.03em] max-sm:text-[34px] max-sm:leading-10", enAvant ? "text-white" : "text-nuit")}>
                      {montantFcfa(prix)}
                    </span>
                    <span className={cn("text-sm leading-[22px]", enAvant ? "text-white/75" : "text-discret")}>{`pour ${dureeAbonnement(enBase?.dureeMois ?? 3)}`}</span>
                  </p>
                )}
              </div>
              <div aria-hidden="true" className={cn("my-6 h-px max-sm:my-4", enAvant ? "bg-white/14" : "bg-[#E3E6F0]")} />
              <ul className="m-0 flex flex-1 list-none flex-col gap-2.5 p-0">
                {formule.points.map((point) => (
                  <li key={point} className={cn("flex items-start gap-2.5 text-sm leading-[22px]", enAvant ? "text-white/90" : "text-texte")}>
                    <span aria-hidden="true" className={cn("mt-px flex size-5 flex-none items-center justify-center rounded-full", enAvant ? "bg-surligneur text-nuit" : "bg-bleu-clair text-bleu")}>
                      <Icon icon={Tick02Icon} size={13} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={choisir(code)}
                className={cn(
                  "mt-7 flex min-h-[50px] items-center justify-center rounded-full text-[15px] font-semibold no-underline transition-colors max-sm:mt-5",
                  enAvant ? "focus-blanc bg-surligneur text-nuit hover:bg-[#FFC800]" : "focus-etudium border border-[#DDE1EE] bg-panneau text-nuit hover:bg-bleu-clair",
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
