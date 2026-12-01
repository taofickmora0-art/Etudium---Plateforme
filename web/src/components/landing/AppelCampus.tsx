import Link from "next/link";
import { apparition, Surtitre } from "./BlocsLanding";
import { BoutonCompteHero } from "./BoutonCompteHero";
import { Photo } from "./Photo";

/**
 * L'appel final de la page d'accueil (style « Étudium Campus », 2 décembre 2026) : la photo d'un étudiant heureux, et
 * dessus, à gauche (son visage reste visible), un panneau en verre clair avec le titre, l'inscription et le catalogue. Les fiches et le catalogue gardent leur
 * propre appel final (`AppelFinalLanding`).
 */
export function AppelCampus() {
  return (
    <section
      aria-labelledby="titre-appel"
      className="relative isolate box-border flex min-h-[540px] min-w-0 items-center overflow-hidden rounded-[36px] bg-[#2A2F55] p-7 max-lg:items-end max-sm:min-h-[600px] max-sm:rounded-[28px] max-sm:p-2.5"
    >
      <Photo fichier="etudiant-joie.jpg" position="38% 30%" sizes="(max-width: 1024px) 100vw, 1240px" />
      <div
        {...apparition()}
        className="verre verre-clair mr-auto flex w-full max-w-[560px] flex-col gap-[18px] rounded-[30px] p-10 max-lg:mx-auto max-sm:gap-3.5 max-sm:rounded-[22px] max-sm:p-5"
      >
        <Surtitre>Compte gratuit · sans engagement</Surtitre>
        <h2 id="titre-appel" className="m-0 text-[clamp(30px,3.6vw,50px)] leading-[1.06] font-bold tracking-[-0.04em] text-balance text-nuit max-sm:text-[27px] max-sm:leading-[1.1]">
          Votre parcours commence <span className="surligneur">aujourd’hui</span>.
        </h2>
        <p className="m-0 text-base leading-[25px] text-pretty text-[#2B3050] max-sm:text-sm max-sm:leading-[21px]">
          Créez votre compte et accédez tout de suite aux formations gratuites. Vous choisirez votre formule quand vous serez prêt.
        </p>
        <div className="flex flex-wrap gap-2.5 max-sm:flex-col max-sm:items-stretch">
          <BoutonCompteHero campus />
          <Link
            href="/formations"
            className="focus-etudium inline-flex min-h-[54px] items-center justify-center rounded-full border border-nuit/12 bg-white/70 px-6 text-[15.5px] font-semibold text-nuit no-underline transition-colors hover:bg-white max-sm:min-h-[50px] max-sm:text-[15px]"
          >
            Découvrir les formations
          </Link>
        </div>
      </div>
    </section>
  );
}
