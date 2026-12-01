import Link from "next/link";
import { Certificate01Icon, Mortarboard01Icon, Rocket01Icon } from "@hugeicons/core-free-icons";
import { apparition, CARTE_DOUCE, TEINTES_CARTE } from "./BlocsLanding";
import { BoutonCompteHero } from "./BoutonCompteHero";
import { Etincelle, TuileVolume } from "./Decor";

/**
 * L'appel final de la landing, en carte claire (style Gradia, 1er décembre 2026) : le titre, l'inscription et le
 * catalogue, entourés de tuiles en volume. Les autres pages publiques gardent la bande bleue (`BandeAppelAction`).
 */
export function AppelFinalLanding() {
  return (
    <section aria-labelledby="titre-appel" {...apparition()} className={`${CARTE_DOUCE} ${TEINTES_CARTE.bleu} isolate overflow-hidden`}>
      <div data-decor="appel" aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 h-[80%] w-[min(760px,110%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(157,166,255,0.32),transparent)] blur-2xl" />
        <TuileVolume icon={Mortarboard01Icon} teinte="bleu" flotte className="absolute top-[18%] left-[7%] size-[72px] -rotate-12 max-lg:top-6 max-lg:left-6 max-lg:size-14" />
        <TuileVolume icon={Rocket01Icon} teinte="orange" flotte delai={1.2} className="absolute bottom-[16%] left-[13%] size-16 rotate-[10deg] max-lg:hidden" />
        <TuileVolume
          icon={Certificate01Icon}
          teinte="vert"
          flotte
          delai={2}
          className="absolute top-[22%] right-[8%] size-[76px] rotate-12 max-lg:top-7 max-lg:right-6 max-lg:size-[52px]"
        />
        <Etincelle className="absolute right-[16%] bottom-[20%] size-6 text-digital-clair max-lg:hidden" />
        <Etincelle className="absolute top-[14%] left-[24%] size-5 text-business-clair max-lg:top-20 max-lg:left-[30%] max-lg:size-4" />
      </div>
      <div className="mx-auto flex max-w-[720px] flex-col items-center px-6 py-[clamp(56px,8vw,96px)] text-center max-lg:pt-28 max-sm:px-5 max-sm:pb-10">
        <h2 id="titre-appel" className="m-0 text-[clamp(32px,4.4vw,56px)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-titre max-sm:text-[30px]">
          Commencez gratuitement dès aujourd’hui
        </h2>
        <p className="m-0 mt-5 max-w-[560px] text-[17px] leading-[27px] text-pretty text-ardoise max-sm:text-[15px] max-sm:leading-6">
          Créez votre compte en une minute, suivez les formations gratuites, puis choisissez votre formule quand vous êtes prêt.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 max-sm:w-full max-sm:flex-col">
          <BoutonCompteHero />
          <Link
            href="/formations"
            className="focus-etudium inline-flex min-h-[52px] items-center justify-center rounded-[14px] border border-bordure bg-panneau px-[22px] py-3 text-center text-base leading-tight font-semibold text-encre no-underline transition-colors hover:bg-bleu-clair max-sm:w-full"
          >
            Découvrir les formations
          </Link>
        </div>
      </div>
    </section>
  );
}
