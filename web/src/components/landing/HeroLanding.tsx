import Link from "next/link";
import { AiIdeaIcon, Certificate01Icon, Mortarboard01Icon, Rocket01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/cn";
import { Pastille } from "./BlocsLanding";
import { BoutonCompteHero } from "./BoutonCompteHero";
import { Etincelle, TuileVolume } from "./Decor";

/** Les trois parcours du lancement (bande du bas du hero) : texte fixe, comme « Trois parcours au lancement » (Q3). */
const PUCES_PARCOURS = [
  { nom: "Réussite académique", couleur: "bg-bleu" },
  { nom: "Compétences digitales", couleur: "bg-digital-vif" },
  { nom: "Entrepreneuriat", couleur: "bg-business-vif" },
];

/**
 * Le décor du hero : quatre tuiles en volume (les études, le digital, l'entrepreneuriat, le certificat) et des
 * étincelles, autour du texte à partir de 1 280 px. En dessous (tablette, téléphone), deux tuiles au-dessus du titre,
 * le reste masqué : rien ne chevauche le texte. Jamais lu.
 */
function DecorHero() {
  return (
    <div data-decor="hero" aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Le halo bleu et violet derrière le titre. */}
      <div className="absolute top-[8%] left-1/2 h-[70%] w-[min(900px,120%)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(157,166,255,0.38),rgba(196,181,253,0.18)_55%,transparent)] blur-2xl" />
      <TuileVolume
        icon={Mortarboard01Icon}
        teinte="bleu"
        flotte
        className="absolute top-[13%] left-[6%] size-[88px] -rotate-12 2xl:left-[9%] max-xl:top-7 max-xl:left-8 max-xl:size-16 max-sm:top-6 max-sm:left-5 max-sm:size-14"
      />
      <TuileVolume
        icon={Rocket01Icon}
        teinte="orange"
        flotte
        delai={1.6}
        className="absolute bottom-[30%] left-[5%] size-[76px] rotate-[9deg] 2xl:left-[7%] max-xl:hidden"
      />
      <TuileVolume
        icon={AiIdeaIcon}
        teinte="violet"
        flotte
        delai={0.8}
        className="absolute top-[12%] right-[6%] size-[80px] rotate-12 2xl:right-[9%] max-xl:top-8 max-xl:right-8 max-xl:size-[60px] max-sm:top-7 max-sm:right-5 max-sm:size-[52px]"
      />
      <TuileVolume
        icon={Certificate01Icon}
        teinte="vert"
        flotte
        delai={2.4}
        className="absolute right-[5%] bottom-[31%] size-[84px] -rotate-[8deg] 2xl:right-[7%] max-xl:hidden"
      />
      <Etincelle className="absolute top-[32%] left-[13%] size-7 text-bleu-moyen 2xl:left-[16%] max-xl:top-24 max-xl:left-[20%] max-xl:size-5 max-sm:left-[22%] max-sm:size-4" />
      <Etincelle className="absolute bottom-[24%] left-[18%] size-4 text-digital-clair max-xl:hidden" />
      <Etincelle className="absolute top-[40%] right-[15%] size-6 text-business-clair 2xl:right-[19%] max-xl:top-20 max-xl:right-[22%] max-xl:size-5 max-sm:right-[24%] max-sm:size-4" />
      <Etincelle className="absolute right-[14%] bottom-[22%] size-4 text-bleu-moyen max-xl:hidden" />
    </div>
  );
}

/**
 * Hero de la landing, version claire (essai du 1er décembre 2026, d'après gradia.framer.website, aux couleurs et à la
 * police d'Étudium) : la promesse au centre, entourée de tuiles en volume ; l'inscription ; les trois parcours.
 */
export function HeroLanding() {
  return (
    <section
      aria-labelledby="titre-accueil"
      className="relative isolate box-border min-w-0 overflow-hidden rounded-panneau border border-white bg-[linear-gradient(180deg,#F7F8FF_0%,#FFFFFF_70%)] shadow-[0_24px_60px_-40px_rgba(11,24,201,0.45)]"
    >
      <div aria-hidden="true" className="trame-diagonale absolute inset-0 -z-10 [mask-image:linear-gradient(180deg,#000_30%,transparent)]" />
      <DecorHero />
      <div className="relative mx-auto flex max-w-[900px] flex-col items-center px-6 pt-[clamp(64px,9vw,120px)] pb-[clamp(40px,6vw,72px)] text-center max-xl:pt-32 max-sm:px-5 max-sm:pt-28 max-sm:pb-9">
        <Pastille ton="bleu" className="self-center">
          Formation · Pratique · Accompagnement
        </Pastille>
        <h1
          id="titre-accueil"
          className="m-0 mt-6 max-w-[840px] text-[clamp(40px,5.2vw,72px)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-titre max-sm:mt-5 max-sm:text-[34px] max-sm:leading-[1.08]"
        >
          L’écosystème des étudiants, pendant et après leurs études.
        </h1>
        <p className="m-0 mt-6 max-w-[620px] text-lg leading-[29px] text-pretty text-ardoise max-sm:mt-4 max-sm:text-base max-sm:leading-[26px]">
          Les compétences pratiques, académiques et digitales pour réussir votre parcours universitaire, développer vos propres revenus et
          préparer votre avenir professionnel.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3 max-sm:mt-7 max-sm:w-full max-sm:flex-col">
          <BoutonCompteHero />
          <Link
            href="/formations"
            className="focus-etudium inline-flex min-h-[52px] items-center justify-center rounded-[14px] border border-bordure bg-panneau px-[22px] py-3 text-center text-base leading-tight font-semibold text-encre no-underline transition-colors hover:bg-bleu-clair max-sm:w-full"
          >
            Découvrir les formations
          </Link>
        </div>
        <p className="m-0 mt-5 text-sm leading-[22px] text-discret">Compte gratuit, sans engagement. Paiement par Mobile Money quand vous êtes prêt.</p>
      </div>
      <div className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-3 border-t border-bordure-carte px-6 py-6 max-sm:px-5 max-sm:py-5">
        <span className="mr-1 w-full text-center text-sm leading-[22px] text-discret sm:w-auto">Trois parcours au lancement</span>
        {PUCES_PARCOURS.map((puce) => (
          <a
            key={puce.nom}
            href="#parcours"
            className="focus-etudium inline-flex min-h-10 items-center gap-[9px] rounded-full border border-bordure-carte bg-panneau py-2 pr-4 pl-3 text-sm leading-5 font-medium text-encre no-underline shadow-pastille transition-colors hover:bg-bleu-clair max-sm:min-h-9"
          >
            <span aria-hidden="true" className={cn("size-2.5 flex-none rounded-full", puce.couleur)} />
            {puce.nom}
          </a>
        ))}
      </div>
    </section>
  );
}
