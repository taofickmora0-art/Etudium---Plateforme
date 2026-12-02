import Link from "next/link";
import {
  ArrowRight02Icon,
  Book02Icon,
  BubbleChatIcon,
  Certificate01Icon,
  ChartLineData01Icon,
  LaptopIcon,
  Mortarboard01Icon,
  PencilEdit02Icon,
  PlayIcon,
  Rocket01Icon,
  Video01Icon,
} from "@hugeicons/core-free-icons";
import { Icon, type IconSvgElement } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { ATOUTS } from "@/lib/landing/textes";
import { apparition, CARTE_CAMPUS, EnTeteSection } from "./BlocsLanding";
import { Photo } from "./Photo";

/** Le lien discret des cartes de la section : texte bleu et flèche (sur fond sombre : blanc). */
function LienCarte({ href, children, sombre = false }: { href: string; children: string; sombre?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 self-start rounded-full text-[15px] font-semibold no-underline hover:underline max-sm:text-sm",
        sombre ? "focus-blanc text-white" : "focus-etudium text-bleu",
      )}
    >
      {children}
      <Icon icon={ArrowRight02Icon} size={18} />
    </Link>
  );
}

/** Une conversation de groupe, inventée : des bulles en verre et une note vocale, jamais lues, sans lien ni bouton. */
function ConversationIllustree() {
  return (
    <div aria-hidden="true" data-illustration="conversation" className="flex flex-col gap-2">
      {[
        { initiales: "KD", fond: "bg-[#C7CCFF]", texte: "Quelqu’un a un modèle de page de garde pour le mémoire ?", nom: "Koffi D." },
        { initiales: "AM", fond: "bg-[#FDD9BF]", texte: "Oui, il est dans les ressources de la leçon 2.", nom: "Awa M." },
      ].map((bulle) => (
        <div key={bulle.initiales} className="verre verre-clair flex items-start gap-2.5 self-start rounded-[20px_20px_20px_6px] py-2.5 pr-3.5 pl-2.5">
          <span className={cn("flex size-8 flex-none items-center justify-center rounded-full text-[11px] font-bold text-nuit", bulle.fond)}>{bulle.initiales}</span>
          <span className="flex flex-col">
            <span className="text-[11.5px] leading-4 font-semibold text-ardoise-fonce">{bulle.nom}</span>
            <span className="text-[13.5px] leading-[19px] text-nuit">{bulle.texte}</span>
          </span>
        </div>
      ))}
      <div className="relative flex items-center gap-2.5 self-start rounded-[20px_20px_20px_6px] bg-bleu py-2 pr-3.5 pl-2 text-white">
        <span className="flex size-8 items-center justify-center rounded-full bg-white text-bleu">
          <Icon icon={PlayIcon} size={13} />
        </span>
        <span className="flex h-6 items-center gap-[3px]">
          {[8, 16, 22, 12, 18, 9, 15, 20, 10, 6].map((h, i) => (
            <span key={i} className={cn("w-[3px] rounded-sm", i < 5 ? "bg-white" : "bg-white/60")} style={{ height: h }} />
          ))}
        </span>
        <span className="text-[12.5px] font-semibold">0:24</span>
      </div>
    </div>
  );
}

/** Les livres dessinés de la bibliothèque : de vraies couvertures, aux couleurs des parcours (demande du 2 décembre 2026). */
const LIVRES = [
  { titre: "Réussir son mémoire", genre: "Guide", icone: Mortarboard01Icon, couverture: "bg-bleu text-white", hauteur: "h-[136px]" },
  { titre: "Excel pas à pas", genre: "Manuel", icone: ChartLineData01Icon, couverture: "bg-bleu-pale text-bleu", hauteur: "h-[150px]" },
  { titre: "Vivre du freelance", genre: "Guide", icone: LaptopIcon, couverture: "bg-digital-fonce text-white", hauteur: "h-[130px]" },
  { titre: "Créer son entreprise", genre: "Livre", icone: Rocket01Icon, couverture: "bg-business-vif text-nuit", hauteur: "h-[144px]" },
];

/**
 * Une étagère de quatre livres, dessinés pour qu'on les reconnaisse : la tranche, l'épaisseur des pages, le genre, le
 * titre et une icône sur la couverture. Décorative, jamais lue.
 */
function EtagereIllustree() {
  return (
    <div aria-hidden="true" data-illustration="bibliotheque" className="relative mt-3 flex items-end gap-3.5 px-1 pb-2.5 max-sm:gap-2">
      {LIVRES.map((livre) => (
        <span key={livre.titre} className={cn("relative block w-[100px] flex-none max-sm:w-[calc((100%-24px)/4)] max-sm:flex-1", livre.hauteur)}>
          {/* L'épaisseur des pages, derrière la couverture. */}
          <span className="absolute top-1 -right-1 bottom-0 left-2 rounded-[2px_6px_6px_2px] bg-[#E9ECF4] shadow-[inset_-2px_0_0_#D6DBE7]" />
          <span
            className={cn(
              "absolute inset-0 flex flex-col overflow-hidden rounded-[3px_8px_8px_3px] py-2.5 pr-2 pl-[15px] shadow-[0_12px_20px_-10px_rgba(10,14,51,0.5)] max-sm:pl-3",
              livre.couverture,
            )}
          >
            {/* La tranche (le dos du livre) et son pli. */}
            <span className="absolute inset-y-0 left-0 w-[7px] bg-black/20 max-sm:w-[5px]" />
            <span className="absolute inset-y-0 left-[7px] w-px bg-white/35 max-sm:left-[5px]" />
            <span className="text-[8.5px] leading-3 font-semibold tracking-[0.08em] uppercase opacity-75">{livre.genre}</span>
            <span className="mt-1 text-[11.5px] leading-[14px] font-bold break-words hyphens-auto max-sm:text-[10px] max-sm:leading-3">{livre.titre}</span>
            <span className="mt-auto flex items-center justify-between gap-1">
              <Icon icon={livre.icone} size={18} />
              <span className="text-[7.5px] font-semibold tracking-[0.04em] uppercase opacity-70 max-sm:hidden">Étudium</span>
            </span>
          </span>
        </span>
      ))}
      {/* L'étagère. */}
      <span className="absolute inset-x-0 bottom-0 h-2.5 rounded-full bg-[#E3E6F0] shadow-[inset_0_-2px_0_#D2D8E6]" />
    </div>
  );
}

/** Les icônes des quatre atouts de l'accompagnement (§10), dans l'ordre des textes. */
const ICONES_ATOUTS: IconSvgElement[] = [Video01Icon, PencilEdit02Icon, BubbleChatIcon, ChartLineData01Icon];

/**
 * Vous n'apprenez jamais seul (NdLanding §10 et §11), cible de « Communauté » dans l'en-tête : la communauté par parcours
 * (une étudiante qui écrit sur son téléphone), les lives et leurs replays (une étudiante en session devant son
 * ordinateur), la bibliothèque, les certificats, puis les quatre
 * atouts de l'accompagnement sur une bande nuit. « Voir la communauté » mène à l'Accueil, qui est la communauté.
 */
export function SectionCommunaute() {
  return (
    <section id="communaute" aria-labelledby="titre-communaute" className="box-border flex min-w-0 scroll-mt-24 flex-col gap-5 max-sm:gap-3">
      <div className="mb-5 max-sm:mb-3">
        <EnTeteSection
          surtitre="Communauté et accompagnement"
          titre={
            <>
              Vous n’apprenez <span className="surligneur">jamais seul</span>
            </>
          }
          idTitre="titre-communaute"
          chapeau="Un formateur suit votre progression, corrige vos exercices et répond à vos questions."
          centre
        />
      </div>

      {/*
        La communauté et les lives se vivent en ligne (demande du 2 décembre 2026) : une étudiante qui écrit sur son téléphone,
        une autre en session devant son ordinateur. La photo en haut de la carte, le texte dessous : rien ne cache le
        téléphone ni l'ordinateur, sur ordinateur comme sur téléphone.
      */}
      <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-5 max-lg:grid-cols-1 max-sm:gap-3">
        <div {...apparition(0)} className={cn(CARTE_CAMPUS, "flex flex-col p-3")}>
          <div className="relative h-[320px] overflow-hidden rounded-[20px] bg-[#C9CEDF] max-sm:h-[250px] max-sm:rounded-[18px]">
            <Photo fichier="communaute-telephone.jpg" position="50% 45%" sizes="(max-width: 1024px) 100vw, 740px" />
            <div className="absolute top-3 left-3 max-w-[300px] max-sm:hidden">
              <ConversationIllustree />
            </div>
          </div>
          <div className="flex flex-col gap-2.5 px-3 pt-5 pb-3 max-sm:px-2 max-sm:pt-4 max-sm:pb-2">
            <h3 className="m-0 text-[22px] leading-7 font-bold tracking-[-0.02em] text-nuit max-sm:text-lg max-sm:leading-6">Une communauté par parcours</h3>
            <p className="m-0 text-[15px] leading-[23px] text-pretty text-ardoise max-sm:text-sm max-sm:leading-[22px]">
              Posez vos questions, partagez vos réussites et entraidez-vous. Un espace général ouvert à tous, et un espace privé pour chaque parcours.
            </p>
            <LienCarte href="/accueil">Voir la communauté</LienCarte>
          </div>
        </div>

        <div {...apparition(1)} className={cn(CARTE_CAMPUS, "flex flex-col p-3")}>
          <div className="relative h-[320px] overflow-hidden rounded-[20px] bg-[#C9CEDF] max-sm:h-[250px] max-sm:rounded-[18px]">
            <Photo fichier="live-ordinateur.jpg" position="72% 40%" sizes="(max-width: 1024px) 100vw, 540px" />
            <span
              aria-hidden="true"
              className="verre verre-sombre absolute top-3 left-3 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] leading-4 font-semibold text-white max-sm:text-[11.5px]"
            >
              <span className="size-2 rounded-full bg-[#F87171]" />
              Live · samedi · 15 h 00
            </span>
            <span aria-hidden="true" className="verre verre-clair absolute top-3 right-3 flex size-12 items-center justify-center rounded-full text-nuit max-sm:size-10">
              <Icon icon={PlayIcon} size={20} />
            </span>
          </div>
          <div className="flex flex-col gap-2.5 px-3 pt-5 pb-3 max-sm:px-2 max-sm:pt-4 max-sm:pb-2">
            <h3 className="m-0 text-[22px] leading-7 font-bold tracking-[-0.02em] text-nuit max-sm:text-lg max-sm:leading-6">Les lives et leurs replays</h3>
            <p className="m-0 text-[15px] leading-[23px] text-pretty text-ardoise max-sm:text-sm max-sm:leading-[22px]">
              Avec Google Meet ou Zoom, programmés dans votre tableau de bord. Le replay reste ensuite dans l’espace de la communauté.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-5 max-lg:grid-cols-1 max-sm:gap-3">
        <div {...apparition(0)} className={cn(CARTE_CAMPUS, "flex flex-col gap-3 p-7 max-sm:p-5")}>
          <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-2xl bg-bleu-clair text-bleu">
            <Icon icon={Book02Icon} size={22} />
          </span>
          <h3 className="m-0 text-[22px] leading-7 font-bold tracking-[-0.02em] text-nuit max-sm:text-lg max-sm:leading-6">Une bibliothèque numérique</h3>
          <p className="m-0 text-[15px] leading-[23px] text-ardoise max-sm:text-sm max-sm:leading-[22px]">Des livres et des guides à lire en ligne, classés par parcours.</p>
          <EtagereIllustree />
          <div className="mt-2">
            <LienCarte href="/bibliotheque">Voir la bibliothèque</LienCarte>
          </div>
        </div>

        <div {...apparition(1)} className={cn(CARTE_CAMPUS, "flex flex-wrap items-center gap-6 p-7 max-sm:p-5")}>
          <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-3">
            <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-2xl bg-reussite-fond text-reussite-texte">
              <Icon icon={Certificate01Icon} size={22} />
            </span>
            <h3 className="m-0 text-[22px] leading-7 font-bold tracking-[-0.02em] text-nuit max-sm:text-lg max-sm:leading-6">Des certificats vérifiables</h3>
            <p className="m-0 text-[15px] leading-[23px] text-ardoise max-sm:text-sm max-sm:leading-[22px]">
              Chaque certificat porte un QR Code : un recruteur peut vérifier son authenticité en un instant.
            </p>
            <LienCarte href="/verifier">Vérifier un certificat</LienCarte>
          </div>
          <div aria-hidden="true" data-illustration="certificat" className="flex min-w-0 flex-[1_1_250px] flex-col gap-2.5 rounded-[20px] border border-[#E3E6F0] bg-[#F6F7FB] p-5">
            <span className="text-[11px] font-semibold tracking-[0.08em] text-discret uppercase">Certificat de réussite</span>
            <span className="text-lg leading-[23px] font-bold text-nuit">Maîtriser Microsoft Excel</span>
            <span className="text-[13px] text-ardoise">Décerné à Aïcha K.</span>
            <span className="mt-1 flex items-end justify-between gap-2.5">
              <span className="text-xs text-discret">ET-2026-EXC-4821</span>
              <svg viewBox="0 0 7 7" className="size-14 fill-nuit" shapeRendering="crispEdges">
                <rect x="0" y="0" width="3" height="3" />
                <rect x="4" y="0" width="3" height="3" />
                <rect x="0" y="4" width="3" height="3" />
                <rect x="1" y="1" width="1" height="1" className="fill-[#F6F7FB]" />
                <rect x="5" y="1" width="1" height="1" className="fill-[#F6F7FB]" />
                <rect x="1" y="5" width="1" height="1" className="fill-[#F6F7FB]" />
                <rect x="3" y="1" width="1" height="1" />
                <rect x="3" y="3" width="1" height="1" />
                <rect x="4" y="4" width="1" height="1" />
                <rect x="6" y="4" width="1" height="1" />
                <rect x="5" y="5" width="1" height="1" />
                <rect x="4" y="6" width="1" height="1" />
                <rect x="6" y="6" width="1" height="1" />
                <rect x="3" y="5" width="1" height="1" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      <ul {...apparition(0)} className="m-0 grid list-none grid-cols-4 gap-x-8 gap-y-6 rounded-[28px] bg-nuit p-8 max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:rounded-[24px] max-sm:p-5">
        {ATOUTS.map((atout, i) => (
          <li key={atout.titre} className="flex min-w-0 items-start gap-3.5">
            <span aria-hidden="true" className="flex size-11 flex-none items-center justify-center rounded-[14px] bg-white/8 text-bleu-moyen">
              <Icon icon={ICONES_ATOUTS[i] ?? Video01Icon} size={21} />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-base leading-[22px] font-semibold text-white">{atout.titre}</span>
              <span className="text-sm leading-[21px] text-pretty text-white/72">{atout.texte}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
