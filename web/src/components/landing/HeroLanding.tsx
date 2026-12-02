import Link from "next/link";
import { Mortarboard01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/Icon";
import { apparition, Surtitre } from "./BlocsLanding";
import { BoutonCompteHero } from "./BoutonCompteHero";
import { Photo } from "./Photo";

/** Le bouton secondaire des sections claires de la page d'accueil : pilule blanche bordée. */
export const BOUTON_SECONDAIRE =
  "focus-etudium inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#DDE1EE] bg-panneau px-6 text-[15.5px] leading-tight font-semibold text-nuit no-underline transition-colors hover:bg-bleu-clair max-sm:min-h-[52px] max-sm:w-full max-sm:text-[15px]";

/** Une étiquette en verre posée sur une photo du haut de page. */
function EtiquetteVerre({ children, className }: { children: string; className?: string }) {
  return (
    <span
      data-etiquette=""
      className={`verre verre-clair absolute top-3 left-3 rounded-full px-3.5 py-2 text-[12.5px] leading-4 font-semibold tracking-[0.04em] text-nuit uppercase max-sm:top-2 max-sm:left-2 max-sm:px-2.5 max-sm:py-1.5 max-sm:text-[10.5px] ${className ?? ""}`}
    >
      {children}
    </span>
  );
}

/**
 * Une formation en cours, dans une carte en verre posée sur le ciel de la grande photo : on voit le verre dès l'arrivée
 * sur la page (demande du 2 décembre 2026). Inventée, donc jamais lue ; cachée sur téléphone, où elle couvrirait les
 * visages.
 */
function CarteVerreFormation() {
  return (
    <div aria-hidden="true" data-illustration="formation" className="verre verre-clair absolute top-3 right-3 flex w-[244px] flex-col gap-2 rounded-[20px] px-3 py-2.5 max-lg:hidden">
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 flex-none items-center justify-center rounded-[10px] bg-bleu text-white">
          <Icon icon={Mortarboard01Icon} size={16} />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-[13px] leading-4 font-semibold text-nuit">Maîtriser Microsoft Excel</span>
          <span className="text-[11px] leading-4 text-nuit/80">Leçon 9 sur 14</span>
        </span>
      </div>
      <span className="flex items-center gap-2">
        <span className="block h-1.5 flex-1 overflow-hidden rounded-full bg-nuit/12">
          <span className="block h-full w-[68%] rounded-full bg-bleu" />
        </span>
        <span className="text-[11px] leading-4 font-semibold text-nuit">68 %</span>
      </span>
    </div>
  );
}

/**
 * Le haut de la page d'accueil (style « Étudium Campus », 2 décembre 2026) : la promesse et l'inscription à gauche ; à
 * droite, trois photos d'étudiants africains qui disent le slogan, chacune avec son étiquette en verre : en parallèle des
 * études (des étudiants et leurs ordinateurs à Cotonou), pendant (un amphi), après (une jeune diplômée). Sur téléphone,
 * le texte puis les photos.
 */
export function HeroLanding() {
  return (
    <section
      aria-labelledby="titre-accueil"
      className="relative isolate box-border grid min-w-0 gap-3 overflow-hidden rounded-[36px] bg-panneau p-3 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] max-sm:rounded-[28px] max-sm:p-2"
    >
      <div className="flex min-w-0 flex-col justify-center gap-6 px-[clamp(12px,3.2vw,44px)] py-[clamp(20px,3.6vw,48px)] max-sm:gap-5 max-sm:px-3 max-sm:pt-5 max-sm:pb-3">
        <div {...apparition(0)}>
          <Surtitre>
            <span aria-hidden="true" className="size-2 rounded-full bg-bleu ring-4 ring-bleu/20" />
            Pour les étudiants et les jeunes diplômés
          </Surtitre>
        </div>
        <h1
          {...apparition(1)}
          id="titre-accueil"
          className="m-0 text-[clamp(38px,4.5vw,62px)] leading-[1.04] font-bold tracking-[-0.04em] text-balance text-nuit max-sm:text-[33px] max-sm:leading-[1.08]"
        >
          L’écosystème des étudiants, <span className="surligneur">pendant et après</span> leurs études.
        </h1>
        <p {...apparition(2)} className="m-0 max-w-[560px] text-[17px] leading-[27px] text-pretty text-ardoise max-sm:text-[15px] max-sm:leading-6">
          Les compétences pratiques, académiques et digitales pour réussir votre parcours universitaire, développer vos propres revenus et
          préparer votre avenir professionnel.
        </p>
        <div {...apparition(3)} className="flex flex-wrap items-center gap-3 max-sm:flex-col max-sm:items-stretch">
          <BoutonCompteHero campus />
          <Link href="/formations" className={BOUTON_SECONDAIRE}>
            Découvrir les formations
          </Link>
        </div>
        <p {...apparition(4)} className="m-0 text-sm leading-[22px] text-discret max-sm:text-[13px] max-sm:leading-5">
          Compte gratuit, sans engagement. Paiement par Mobile Money quand vous êtes prêt.
        </p>
      </div>

      <div
        {...apparition(2)}
        data-photos="hero"
        className="grid min-h-[clamp(440px,44vw,620px)] min-w-0 grid-cols-2 grid-rows-[minmax(0,1.65fr)_minmax(0,1fr)] gap-3 max-lg:min-h-[clamp(420px,62vw,560px)] max-sm:min-h-0 max-sm:grid-rows-[230px_150px] max-sm:gap-2"
      >
        <div className="relative col-span-2 overflow-hidden rounded-[26px] bg-[#C9CEDF] max-sm:rounded-[22px]">
          <Photo fichier="amis-cotonou.jpg" position="30% 78%" sizes="(max-width: 1024px) 100vw, 640px" prioritaire />
          <EtiquetteVerre>En parallèle de vos études</EtiquetteVerre>
          <CarteVerreFormation />
        </div>
        <div className="relative overflow-hidden rounded-[22px] bg-[#C9CEDF] max-sm:rounded-[18px]">
          <Photo fichier="amphi-cours.jpg" position="50% 55%" sizes="(max-width: 1024px) 50vw, 320px" />
          <EtiquetteVerre>Pendant</EtiquetteVerre>
        </div>
        <div className="relative overflow-hidden rounded-[22px] bg-[#C9CEDF] max-sm:rounded-[18px]">
          <Photo fichier="diplomee-campus.jpg" position="50% 28%" sizes="(max-width: 1024px) 50vw, 320px" />
          <EtiquetteVerre>Après</EtiquetteVerre>
        </div>
      </div>
    </section>
  );
}
