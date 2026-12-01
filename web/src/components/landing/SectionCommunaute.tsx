import Link from "next/link";
import {
  ArrowRight02Icon,
  Book02Icon,
  BubbleChatIcon,
  Certificate01Icon,
  ChartLineData01Icon,
  PencilEdit02Icon,
  PlayIcon,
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
        <div key={bulle.initiales} className="verre verre-clair flex max-w-[330px] items-start gap-2.5 self-start rounded-[20px_20px_20px_6px] py-2.5 pr-3.5 pl-2.5">
          <span className={cn("flex size-8 flex-none items-center justify-center rounded-full text-[11px] font-bold text-nuit", bulle.fond)}>{bulle.initiales}</span>
          <span className="flex flex-col">
            <span className="text-[11.5px] leading-4 font-semibold text-ardoise-fonce">{bulle.nom}</span>
            <span className="text-[13.5px] leading-[19px] text-nuit">{bulle.texte}</span>
          </span>
        </div>
      ))}
      <div className="flex items-center gap-2.5 self-end rounded-[20px_20px_6px_20px] bg-bleu py-2 pr-3.5 pl-2 text-white">
        <span className="flex size-8 items-center justify-center rounded-full bg-surligneur text-nuit">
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

/** Les icônes des quatre atouts de l'accompagnement (§10), dans l'ordre des textes. */
const ICONES_ATOUTS: IconSvgElement[] = [Video01Icon, PencilEdit02Icon, BubbleChatIcon, ChartLineData01Icon];

/**
 * Vous n'apprenez jamais seul (NdLanding §10 et §11), cible de « Communauté » dans l'en-tête : la communauté par parcours
 * sur une photo d'étudiantes en discussion, les lives et leurs replays, la bibliothèque, les certificats, puis les quatre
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

      <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-5 max-lg:grid-cols-1 max-sm:gap-3">
        <div {...apparition(0)} className="relative flex min-h-[480px] flex-col justify-between gap-6 overflow-hidden rounded-[28px] bg-[#C9CEDF] p-4 max-sm:min-h-[420px] max-sm:justify-end max-sm:rounded-[24px] max-sm:p-2.5">
          <Photo fichier="etudiantes-discussion.jpg" position="50% 35%" sizes="(max-width: 1024px) 100vw, 720px" />
          <div className="verre verre-sombre flex max-w-[350px] flex-col gap-2.5 rounded-[22px] p-[18px] max-sm:rounded-[18px] max-sm:p-4">
            <h3 className="m-0 text-[21px] leading-[27px] font-bold tracking-[-0.02em] text-white max-sm:text-lg max-sm:leading-6">Une communauté par parcours</h3>
            <p className="m-0 text-sm leading-[21px] text-pretty text-white/88 max-sm:text-[13px] max-sm:leading-5">
              Posez vos questions, partagez vos réussites et entraidez-vous. Un espace général ouvert à tous, et un espace privé pour chaque parcours.
            </p>
            <LienCarte href="/accueil" sombre>
              Voir la communauté
            </LienCarte>
          </div>
          {/* Sur téléphone, les bulles cacheraient les visages : la photo et le panneau suffisent. */}
          <div className="self-end max-sm:hidden">
            <ConversationIllustree />
          </div>
        </div>

        <div {...apparition(1)} className="relative flex min-h-[480px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#C9CEDF] p-4 max-sm:min-h-[380px] max-sm:rounded-[24px] max-sm:p-2.5">
          <Photo fichier="etudiants-bibliotheque.jpg" position="55% 40%" sizes="(max-width: 1024px) 100vw, 520px" />
          <span aria-hidden="true" className="verre verre-clair absolute top-1/2 left-1/2 flex size-[76px] -translate-x-1/2 -translate-y-[85%] items-center justify-center rounded-full text-nuit max-sm:size-16">
            <Icon icon={PlayIcon} size={26} />
          </span>
          <div className="verre verre-sombre flex flex-col gap-2 rounded-[22px] p-[18px] max-sm:rounded-[18px] max-sm:p-4">
            <h3 className="m-0 text-[21px] leading-[27px] font-bold tracking-[-0.02em] text-white max-sm:text-lg max-sm:leading-6">Les lives et leurs replays</h3>
            <p className="m-0 text-sm leading-[21px] text-pretty text-white/88 max-sm:text-[13px] max-sm:leading-5">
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
          <div aria-hidden="true" className="mt-2 flex items-end gap-3 max-sm:gap-2">
            {[
              { titre: "Méthodo du mémoire", fond: "bg-bleu text-white", h: "h-[118px]" },
              { titre: "Excel pas à pas", fond: "bg-surligneur text-nuit", h: "h-[130px]" },
              { titre: "Le guide du freelance", fond: "bg-digital-fonce text-white", h: "h-[112px]" },
              { titre: "Créer son entreprise", fond: "bg-nuit text-white", h: "h-[124px]" },
            ].map((livre) => (
              <span key={livre.titre} className={cn("flex w-[84px] items-end rounded-[10px] p-2.5 text-[11px] leading-[14px] font-bold max-sm:w-[22%] max-sm:text-[10px]", livre.fond, livre.h)}>
                {livre.titre}
              </span>
            ))}
          </div>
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
            <span aria-hidden="true" className="flex size-11 flex-none items-center justify-center rounded-[14px] bg-white/8 text-surligneur">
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
