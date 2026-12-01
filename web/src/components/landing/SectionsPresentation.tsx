import type { CSSProperties, ReactNode } from "react";
import {
  AiIdeaIcon,
  AssignmentsIcon,
  BookOpen01Icon,
  Briefcase01Icon,
  BubbleChatIcon,
  Certificate01Icon,
  CheckmarkCircle02Icon,
  ComputerIcon,
  MoneyBag02Icon,
  Mortarboard01Icon,
  PlayCircleIcon,
  QrCodeIcon,
  Quiz01Icon,
  Rocket01Icon,
  Target02Icon,
  TeachingIcon,
  UserAdd01Icon,
  Video01Icon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons";
import { Avatar, AvatarGroup } from "@/components/ui/Avatar";
import { Icon, type IconSvgElement } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { TuileParcours } from "@/components/ui/TuilesParcours";
import { cn } from "@/lib/cn";
import { ATOUTS, ETAPES, MOMENTS, PROBLEMES } from "@/lib/landing/textes";
import { apparition, CARTE_DOUCE, EnTeteSection, SECTION_NUE, TEINTES_CARTE, type TeinteCarte } from "./BlocsLanding";
import { TuileVolume, type TeinteTuile } from "./Decor";

// Sections à texte fixe de la landing (NdLanding §4, §5, §7, §10) et le positionnement (1er décembre 2026), au style
// clair de Gradia (essai du 1er décembre 2026) : en-têtes centrés, cartes douces, tuiles en volume.

const NUMERO = (n: number) => String(n + 1).padStart(2, "0");

/** Une tuile en volume, posée (sans flotter), toujours décorative. */
function TuilePosee({ icon, teinte, className }: { icon: IconSvgElement; teinte: TeinteTuile; className: string }) {
  return (
    <span aria-hidden="true" className="flex flex-none">
      <TuileVolume icon={icon} teinte={teinte} className={className} />
    </span>
  );
}

/** La tuile, le fond et l'accent de chaque moment : les études (bleu), les revenus (violet), le travail (vert). */
const STYLE_MOMENTS: { icon: IconSvgElement; teinte: TeinteTuile; fond: string; accent: string }[] = [
  { icon: Mortarboard01Icon, teinte: "bleu", fond: "bg-bleu-clair", accent: "text-bleu" },
  { icon: Rocket01Icon, teinte: "violet", fond: "bg-digital-fond", accent: "text-premium-texte" },
  { icon: Briefcase01Icon, teinte: "vert", fond: "bg-[#EEF9F2]", accent: "text-reussite-texte" },
];

/**
 * Le positionnement, juste sous le hero : ce qu'Étudium apporte pendant les études, en parallèle, puis après. Trois
 * cartes pastel, chacune avec sa tuile en volume qui déborde du coin (les « Services » de Gradia).
 */
export function SectionMoments() {
  return (
    <section aria-labelledby="titre-moments" className={SECTION_NUE}>
      <EnTeteSection pastille="Pendant et après vos études" ton="blanc" titre="Ce qu’Étudium vous apporte, à chaque étape" idTitre="titre-moments" centre />
      <div className="mt-16 grid grid-cols-[repeat(auto-fill,minmax(min(100%,max(270px,calc((100%-40px)/3))),1fr))] gap-x-5 gap-y-12 max-sm:mt-12 max-sm:gap-y-10">
        {MOMENTS.map((moment, i) => (
          <div
            key={moment.quand}
            {...apparition(i)}
            className={cn(
              "relative box-border flex min-w-0 flex-col rounded-bloc border border-white p-[clamp(22px,2.6vw,32px)] pt-[clamp(30px,3.4vw,40px)] shadow-[0_18px_40px_-24px_rgba(11,24,201,0.35)] max-sm:p-5 max-sm:pt-7",
              STYLE_MOMENTS[i].fond,
            )}
          >
            <span aria-hidden="true" className="absolute -top-8 right-6 max-sm:-top-7 max-sm:right-5">
              <TuileVolume icon={STYLE_MOMENTS[i].icon} teinte={STYLE_MOMENTS[i].teinte} className="size-[76px] rotate-[10deg] max-sm:size-16" />
            </span>
            <span className={cn("pr-20 text-[13px] leading-5 font-semibold tracking-[0.04em] uppercase", STYLE_MOMENTS[i].accent)}>{moment.quand}</span>
            {/* Deux lignes réservées : les textes des trois cartes partent à la même hauteur. */}
            <h3 className="mt-1 mb-0 min-h-[60px] text-[22px] leading-[30px] font-semibold tracking-[-0.015em] text-encre max-sm:min-h-0 max-sm:text-xl max-sm:leading-7">
              {moment.titre}
            </h3>
            <p className="mt-2 mb-0 text-[15px] leading-6 text-pretty text-ardoise">{moment.texte}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** L'icône, la couleur et la place de chaque difficulté : deux grandes cartes en dégradé, deux petites (bento). */
const STYLE_PROBLEMES: { icon: IconSvgElement; couleur: string; teinte: TeinteCarte; large: boolean }[] = [
  { icon: BookOpen01Icon, couleur: "text-bleu", teinte: "bleu", large: true },
  { icon: ComputerIcon, couleur: "text-premium-texte", teinte: "aucune", large: false },
  { icon: AiIdeaIcon, couleur: "text-business-texte", teinte: "aucune", large: false },
  { icon: MoneyBag02Icon, couleur: "text-reussite-texte", teinte: "orange", large: true },
];

/** « Vous vous reconnaissez ? » (§4) : quatre difficultés, en grille de cartes (les « Features » de Gradia). */
export function SectionProblemes() {
  return (
    <section aria-labelledby="titre-problemes" className={SECTION_NUE}>
      <EnTeteSection
        pastille="Vous vous reconnaissez ?"
        ton="orange"
        titre="Le diplôme ne suffit plus. Les outils et les compétences font la différence."
        idTitre="titre-problemes"
        centre
      />
      <ol className="mt-12 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 max-sm:mt-8 max-sm:gap-3">
        {PROBLEMES.map((probleme, i) => {
          const style = STYLE_PROBLEMES[i];
          return (
            <li
              key={probleme.titre}
              {...apparition(i % 2)}
              className={cn(CARTE_DOUCE, TEINTES_CARTE[style.teinte], "min-h-[220px] p-[clamp(22px,2.4vw,30px)] max-sm:min-h-0 max-sm:p-5", style.large && "lg:col-span-2")}
            >
              <div className="flex items-start justify-between gap-3">
                <span className={cn("flex", style.couleur)}>
                  <Icon icon={style.icon} size={28} />
                </span>
                <span aria-hidden="true" className="text-[15px] leading-6 font-semibold tracking-[-0.01em] text-discret/70">
                  {NUMERO(i)}
                </span>
              </div>
              <h3 className="mt-auto mb-0 pt-10 text-xl leading-7 font-semibold tracking-[-0.01em] text-encre max-sm:pt-6 max-sm:text-lg max-sm:leading-[26px]">{probleme.titre}</h3>
              <p className="mt-2 mb-0 max-w-[560px] text-[15px] leading-6 text-pretty text-ardoise">{probleme.texte}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Une ligne des illustrations de « La solution » (LIGNE-MINI) : icône, texte coupé, élément de fin. */
function LigneMini({ debut, texte, fin }: { debut: ReactNode; texte: string; fin: ReactNode }) {
  return (
    <div className="flex min-h-12 items-center gap-3 text-sm leading-[22px] text-texte [&+&]:border-t [&+&]:border-bordure-carte">
      {debut}
      <span className="min-w-0 flex-1 truncate font-medium">{texte}</span>
      {fin}
    </div>
  );
}

const icone = (icon: IconSvgElement, couleur: string) => (
  <span className={cn("flex flex-none", couleur)}>
    <Icon icon={icon} size={20} />
  </span>
);
const discret = (texte: string) => <span className="text-[13px] text-discret">{texte}</span>;

const PILE_AVATARS = (
  <AvatarGroup>
    <Avatar initials="RH" size={32} tone="violet" />
    <Avatar initials="FA" size={32} tone="bleu" />
    <Avatar initials="SD" size={32} tone="ambre" />
  </AvatarGroup>
);

/** Les quatre cartes de « La solution » (§5) : texte, tuile en volume et une illustration (inventée, non lue). */
const SOLUTIONS: { icon: IconSvgElement; teinte: TeinteTuile & TeinteCarte; titre: string; texte: string; illustration: ReactNode }[] = [
  {
    icon: Video01Icon,
    teinte: "bleu",
    titre: "Des formations courtes",
    texte: "Des vidéos découpées en leçons, des ressources à télécharger et une progression toujours visible.",
    illustration: (
      <>
        <LigneMini debut={icone(CheckmarkCircle02Icon, "text-bleu")} texte="Trier et filtrer" fin={discret("08:12")} />
        <LigneMini debut={icone(PlayCircleIcon, "text-bleu")} texte="Les tableaux croisés dynamiques" fin={discret("12:40")} />
        <LigneMini debut={icone(PlayCircleIcon, "text-discret")} texte="Les graphiques avancés" fin={discret("10:05")} />
      </>
    ),
  },
  {
    icon: AssignmentsIcon,
    teinte: "orange",
    titre: "De la pratique",
    texte: "Des quiz et des exercices corrigés par un formateur pour vérifier que vous savez faire.",
    illustration: (
      <>
        <LigneMini debut={icone(Quiz01Icon, "text-business-texte")} texte="Quiz du module 3" fin={<Tag tone="reussi">Réussi</Tag>} />
        <LigneMini debut={icone(AssignmentsIcon, "text-business-texte")} texte="Exercice pratique" fin={<Tag tone="valide">Validé</Tag>} />
        <LigneMini debut={icone(AssignmentsIcon, "text-discret")} texte="Exercice : nettoyer une enquête" fin={<Tag tone="aCorriger">À rendre</Tag>} />
      </>
    ),
  },
  {
    icon: TeachingIcon,
    teinte: "violet",
    titre: "Un accompagnement",
    texte: "Des sessions live, une messagerie avec votre formateur et une communauté qui s’entraide.",
    illustration: (
      <>
        <LigneMini debut={<Avatar initials="MA" size={32} />} texte="Dr Mireille Adjovi" fin={discret("Votre formatrice")} />
        <LigneMini debut={icone(Video01Icon, "text-premium-texte")} texte="Session live · samedi · 15 h 00" fin={PILE_AVATARS} />
        <LigneMini debut={icone(BubbleChatIcon, "text-premium-texte")} texte="Espace Académique" fin={discret("24 réponses")} />
      </>
    ),
  },
  {
    icon: Certificate01Icon,
    teinte: "vert",
    titre: "Des certificats vérifiables",
    texte: "Chaque certificat porte un QR Code : un recruteur peut vérifier son authenticité en un instant.",
    illustration: null,
  },
];

/** L'illustration de la carte « Des certificats vérifiables » : un certificat et son QR Code. */
function CertificatIllustre() {
  return (
    <div className="flex items-center gap-4 py-3 max-sm:gap-3">
      {/* La pile laisse la place au texte sur les plus petits écrans. */}
      <span className="flex flex-none max-[400px]:hidden">
        <TuileParcours parcours="academique" className="size-[52px] -rotate-6" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-xs leading-[18px] tracking-[0.04em] text-discret uppercase">Certificat de réussite</span>
        <span className="text-base leading-6 font-semibold text-encre">Maîtriser Microsoft Excel</span>
        <span className="text-[13px] leading-5 text-discret">ET-2026-EXC-4821</span>
      </span>
      <span className="flex size-[60px] flex-none items-center justify-center rounded-champ bg-[#EAF7EF] text-[#15803D] max-sm:size-12">
        <Icon icon={QrCodeIcon} size={36} />
      </span>
    </div>
  );
}

/** « La solution » (§5) : quatre cartes douces sur deux colonnes, illustrées (l'« About » de Gradia). */
export function SectionSolution() {
  return (
    <section aria-labelledby="titre-solution" className={SECTION_NUE}>
      <EnTeteSection
        pastille="La solution"
        ton="violet"
        titre="Un seul endroit pour apprendre, pratiquer et être accompagné"
        idTitre="titre-solution"
        chapeau="Étudium n’est pas une simple bibliothèque de vidéos. Chaque formation combine cours, exercices corrigés, accompagnement et certification."
        centre
      />
      <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,max(320px,calc((100%-20px)/2))),1fr))] gap-5 max-sm:mt-8 max-sm:gap-3">
        {SOLUTIONS.map((solution, i) => (
          <div key={solution.titre} {...apparition(i % 2)} className={cn(CARTE_DOUCE, TEINTES_CARTE[solution.teinte], "p-[clamp(22px,2.6vw,32px)] max-sm:p-5")}>
            <TuilePosee icon={solution.icon} teinte={solution.teinte} className="size-12 -rotate-6" />
            <h3 className="mt-[22px] mb-0 text-[22px] leading-[30px] font-semibold tracking-[-0.015em] text-encre max-sm:mt-4 max-sm:text-xl max-sm:leading-7">{solution.titre}</h3>
            <p className="mt-2 mb-0 max-w-[480px] text-[15px] leading-6 text-pretty text-ardoise">{solution.texte}</p>
            <div aria-hidden="true" className="mt-[26px] flex flex-1 items-end max-sm:mt-5">
              <div className="box-border w-full rounded-[18px] bg-panneau/85 px-4 py-1 shadow-[0_10px_26px_-18px_rgba(11,24,201,0.4)] ring-1 ring-bordure-carte max-sm:px-3">
                {solution.illustration ?? <CertificatIllustre />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** La tuile et le dégradé de chaque étape : l'inscription, la formule, l'apprentissage, le certificat. */
const STYLE_ETAPES: { icon: IconSvgElement; teinte: TeinteTuile & TeinteCarte }[] = [
  { icon: UserAdd01Icon, teinte: "bleu" },
  { icon: Wallet01Icon, teinte: "violet" },
  { icon: PlayCircleIcon, teinte: "orange" },
  { icon: Certificate01Icon, teinte: "vert" },
];

/**
 * « Comment ça marche » (§7) : quatre étapes en cartes larges qui s'empilent en défilant (les « Steps » de Gradia) :
 * chacune s'arrête un peu plus bas que la précédente.
 */
export function SectionEtapes() {
  return (
    <section aria-labelledby="titre-etapes" className={SECTION_NUE}>
      <EnTeteSection pastille="Comment ça marche" ton="bleu" titre="Quatre étapes, de l’inscription au certificat" idTitre="titre-etapes" centre />
      <ol className="mx-auto mt-12 flex max-w-[720px] list-none flex-col gap-5 p-0 max-sm:mt-8 max-sm:gap-3">
        {ETAPES.map((etape, i) => (
          <li
            key={etape.titre}
            data-apparition=""
            style={{ "--rang": i } as CSSProperties}
            className={cn(
              CARTE_DOUCE,
              TEINTES_CARTE[STYLE_ETAPES[i].teinte],
              "sticky top-[calc(104px+var(--rang)*18px)] flex-row items-start gap-5 p-7 max-sm:top-[calc(84px+var(--rang)*14px)] max-sm:gap-4 max-sm:p-5",
            )}
          >
            <TuilePosee icon={STYLE_ETAPES[i].icon} teinte={STYLE_ETAPES[i].teinte} className="size-12 -rotate-6 max-sm:size-11" />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="m-0 text-xl leading-7 font-semibold tracking-[-0.01em] text-encre max-sm:text-lg max-sm:leading-[26px]">{etape.titre}</h3>
                <span aria-hidden="true" className="text-[15px] leading-6 font-semibold text-discret/70">
                  {NUMERO(i)}
                </span>
              </div>
              <p className="mt-2 mb-0 text-[15px] leading-6 text-pretty text-ardoise">{etape.texte}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const TUILES_ATOUTS: { icon: IconSvgElement; teinte: TeinteTuile }[] = [
  { icon: Video01Icon, teinte: "bleu" },
  { icon: AssignmentsIcon, teinte: "orange" },
  { icon: BubbleChatIcon, teinte: "violet" },
  { icon: Target02Icon, teinte: "vert" },
];

/** « Vous n'apprenez jamais seul » (§10) : quatre atouts en cartes douces, la première en dégradé. */
export function SectionAccompagnement() {
  return (
    <section aria-labelledby="titre-accompagnement" className={SECTION_NUE}>
      <EnTeteSection
        pastille="Accompagnement"
        ton="vert"
        titre="Vous n’apprenez jamais seul"
        idTitre="titre-accompagnement"
        chapeau="Un formateur suit votre progression, corrige vos exercices et répond à vos questions."
        centre
      />
      <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,max(220px,calc((100%-60px)/4))),1fr))] gap-5 max-sm:mt-8 max-sm:gap-3">
        {ATOUTS.map((atout, i) => (
          <div key={atout.titre} {...apparition(i)} className={cn(CARTE_DOUCE, TEINTES_CARTE[i === 0 ? "bleu" : "aucune"], "p-6 max-sm:p-5")}>
            <TuilePosee icon={TUILES_ATOUTS[i].icon} teinte={TUILES_ATOUTS[i].teinte} className="size-11 -rotate-6" />
            <h3 className="mt-[22px] mb-0 text-[17px] leading-6 font-semibold text-encre max-sm:mt-4 max-sm:text-base">{atout.titre}</h3>
            <p className="mt-1.5 mb-0 text-sm leading-[22px] text-pretty text-ardoise">{atout.texte}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
