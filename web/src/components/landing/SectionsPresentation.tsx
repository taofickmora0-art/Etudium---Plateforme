import Link from "next/link";
import { AiIdeaIcon, ArrowRight02Icon, Home01Icon, Mortarboard01Icon, Notification01Icon, PlayIcon, UserGroupIcon, UserIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { ETAPES, MOMENTS } from "@/lib/landing/textes";
import { apparition, CARTE_CAMPUS, EnTeteSection, SECTION_NUE, SECTION_NUIT } from "./BlocsLanding";
import { Photo } from "./Photo";

/** Les faits qui rassurent, sous le haut de page : vrais, sans chiffres inventés (Q11). */
const FAITS = [
  { valeur: "3 parcours", detail: "Réussite académique, compétences digitales, entrepreneuriat" },
  { valeur: "Gratuit", detail: "pour créer votre compte et commencer" },
  { valeur: "Mobile Money", detail: "pour payer, sans carte bancaire" },
  { valeur: "QR Code", detail: "sur chaque certificat, vérifiable par un recruteur" },
];

/** Étudium en bref : une bande blanche de quatre faits, deux par ligne sur téléphone. */
export function BandeEnBref() {
  return (
    <ul
      aria-label="Étudium en bref"
      {...apparition()}
      className={cn(CARTE_CAMPUS, "m-0 grid list-none grid-cols-4 p-0 py-6 max-lg:grid-cols-2 max-lg:py-0 max-sm:rounded-[24px]")}
    >
      {FAITS.map((fait, i) => (
        <li
          key={fait.valeur}
          className={cn(
            "flex min-w-0 flex-col gap-1 px-7 max-lg:py-5 max-sm:px-4 max-sm:py-4",
            i > 0 && "lg:border-l lg:border-[#E3E6F0]",
            i % 2 === 1 && "max-lg:border-l max-lg:border-[#E3E6F0]",
            i > 1 && "max-lg:border-t max-lg:border-[#E3E6F0]",
          )}
        >
          <span className="text-[28px] leading-9 font-bold tracking-[-0.03em] text-nuit max-sm:text-xl max-sm:leading-7">{fait.valeur}</span>
          <span className="text-sm leading-5 text-discret max-sm:text-[12.5px] max-sm:leading-[17px]">{fait.detail}</span>
        </li>
      ))}
    </ul>
  );
}

/** La photo de chaque moment, des étudiants africains : en blouse sur leur campus, à l'ordinateur, diplômé. */
const PHOTOS_MOMENTS = [
  { fichier: "etudiants-blouses-campus.jpg", position: "50% 30%" },
  { fichier: "etudiante-cotonou-ordinateur.jpg", position: "50% 30%" },
  { fichier: "diplome-toge.jpg", position: "50% 22%" },
];

/**
 * Ce qu'Étudium apporte, à chaque étape (positionnement du 1er décembre 2026) : trois cartes à photo, pendant les études,
 * en parallèle (la carte au bleu Étudium), après.
 */
export function SectionMoments() {
  return (
    <section aria-labelledby="titre-moments" className={SECTION_NUE}>
      <div className="flex flex-wrap items-end gap-x-16 gap-y-5">
        <div className="min-w-0 flex-[1_1_520px]">
          <EnTeteSection
            surtitre="Pendant et après vos études"
            titre={
              <>
                Ce qu’Étudium vous apporte, <span className="surligneur">à chaque étape</span>
              </>
            }
            idTitre="titre-moments"
          />
        </div>
        <div {...apparition(1)} className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5">
          <p className="m-0 text-base leading-[26px] text-pretty text-ardoise max-sm:text-[15px] max-sm:leading-6">
            Étudium n’est pas une simple bibliothèque de vidéos. Chaque formation combine cours, exercices corrigés, accompagnement et certification.
          </p>
          <Link href="/formations" className="focus-etudium inline-flex items-center gap-2 self-start rounded-full text-[15px] font-semibold text-bleu no-underline hover:underline">
            Voir le catalogue
            <Icon icon={ArrowRight02Icon} size={18} />
          </Link>
        </div>
      </div>
      {/* Trois colonnes dès la tablette, une au téléphone : jamais deux cartes puis une seule. */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 max-lg:gap-3 max-sm:mt-7">
        {MOMENTS.map((moment, i) => (
          <article
            key={moment.quand}
            {...apparition(i)}
            className={cn(CARTE_CAMPUS, "flex flex-col p-3", i === 1 && "bg-bleu")}
          >
            <div className="relative h-[300px] overflow-hidden rounded-[20px] bg-[#C9CEDF] max-lg:h-[220px] max-sm:h-[210px] max-sm:rounded-[18px]">
              <Photo fichier={PHOTOS_MOMENTS[i].fichier} position={PHOTOS_MOMENTS[i].position} sizes="(max-width: 640px) 100vw, 420px" />
              <span className="verre verre-clair absolute top-3 left-3 rounded-full px-3.5 py-2 text-[12.5px] leading-4 font-semibold tracking-[0.04em] text-nuit uppercase max-sm:text-[11px]">
                {moment.quand}
              </span>
            </div>
            <div className="flex flex-col gap-2.5 px-3 pt-5 pb-3 max-sm:px-2 max-sm:pt-4 max-sm:pb-2">
              <h3 className={cn("m-0 text-2xl leading-[30px] font-bold tracking-[-0.025em] max-lg:text-xl max-lg:leading-[26px]", i === 1 ? "text-white" : "text-nuit")}>
                {moment.titre}
              </h3>
              <p className={cn("m-0 text-[15px] leading-6 text-pretty max-sm:text-sm max-sm:leading-[22px]", i === 1 ? "text-white/85" : "text-ardoise")}>{moment.texte}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * L'espace étudiant sur un téléphone, dessiné (« Comment ça marche ») : une formation en cours sur photo, sous un panneau en
 * verre, et la barre du bas en verre, comme sur iPhone. Inventé, donc jamais lu et sans lien ni bouton.
 */
function TelephoneIllustre() {
  return (
    <div aria-hidden="true" data-illustration="telephone" className="mx-auto w-[300px] rounded-[50px] bg-nuit-carte p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/12">
      <div className="relative flex h-[600px] flex-col gap-3 overflow-hidden rounded-[40px] bg-[#EEF0F6] px-3.5 pt-11">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-full bg-bleu-pale text-sm font-bold text-bleu">A</span>
          <span className="flex flex-1 flex-col">
            <span className="text-[15px] leading-5 font-bold text-nuit">Bonjour, Aïcha</span>
            <span className="text-[11px] leading-4 text-discret">Continuez votre apprentissage.</span>
          </span>
          <span className="flex size-9 items-center justify-center rounded-full bg-panneau text-nuit">
            <Icon icon={Notification01Icon} size={17} />
          </span>
        </div>
        <div className="relative h-[210px] flex-none overflow-hidden rounded-[22px] bg-[#C9CEDF]">
          <Photo fichier="etudiante-telephone.jpg" position="50% 24%" sizes="280px" />
          <div className="verre verre-sombre absolute inset-x-2 bottom-2 flex flex-col gap-2 rounded-[16px] p-3">
            <span className="text-[10.5px] text-white/85">Formation en cours</span>
            <span className="flex items-center gap-2">
              <span className="flex-1 text-sm leading-[18px] font-semibold text-white">Maîtriser Microsoft Excel</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-white text-bleu">
                <Icon icon={PlayIcon} size={14} />
              </span>
            </span>
            <span className="block h-1.5 overflow-hidden rounded-full bg-white/25">
              <span className="block h-full w-[68%] rounded-full bg-white" />
            </span>
            <span className="text-[10.5px] text-white/85">68 % terminé · Leçon 9 sur 14</span>
          </div>
        </div>
        <div className="flex gap-1.5">
          <span className="rounded-full bg-nuit px-3 py-1.5 text-[11px] font-semibold text-white">En cours</span>
          <span className="rounded-full bg-panneau px-3 py-1.5 text-[11px] text-ardoise">À venir</span>
          <span className="rounded-full bg-panneau px-3 py-1.5 text-[11px] text-ardoise">Terminées</span>
        </div>
        {[
          { titre: "Créer des visuels avec Canva", detail: "32 % terminé", fond: "bg-digital-vif", icone: AiIdeaIcon },
          { titre: "Rédiger son mémoire pas à pas", detail: "Session live samedi à 15 h", fond: "bg-bleu", icone: Mortarboard01Icon },
        ].map((ligne) => (
          <div key={ligne.titre} className="flex items-center gap-2.5 rounded-[16px] bg-panneau p-2.5">
            <span className={cn("flex size-10 items-center justify-center rounded-[12px] text-white", ligne.fond)}>
              <Icon icon={ligne.icone} size={19} />
            </span>
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-[12.5px] leading-4 font-semibold text-nuit">{ligne.titre}</span>
              <span className="text-[10.5px] text-discret">{ligne.detail}</span>
            </span>
          </div>
        ))}
        <div className="verre verre-clair absolute inset-x-3 bottom-3.5 flex items-center justify-between rounded-full p-1.5">
          <span className="flex h-10 items-center gap-1.5 rounded-full bg-nuit px-3.5 text-[11.5px] font-semibold text-white">
            <Icon icon={Home01Icon} size={16} />
            Accueil
          </span>
          {[Mortarboard01Icon, UserGroupIcon, UserIcon].map((icone, i) => (
            <span key={i} className="flex size-10 items-center justify-center text-nuit">
              <Icon icon={icone} size={18} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Quatre étapes, de l'inscription au certificat (NdLanding §7), sur fond nuit, à côté de l'espace étudiant dessiné. */
export function SectionEtapes() {
  return (
    <section aria-labelledby="titre-etapes" className={cn(SECTION_NUIT, "flex flex-wrap items-center gap-12")}>
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
        <EnTeteSection surtitre="Comment ça marche" titre="Quatre étapes, de l’inscription au certificat" idTitre="titre-etapes" sombre />
        <ol className="m-0 flex list-none flex-col p-0">
          {ETAPES.map((etape, i) => (
            <li key={etape.titre} {...apparition(i)} className="flex gap-[18px] border-t border-white/12 py-5 max-sm:gap-3.5 max-sm:py-4">
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-11 flex-none items-center justify-center rounded-full text-base font-bold max-sm:size-9 max-sm:text-sm",
                  i === 0 ? "bg-bleu text-white" : "bg-white/10 text-white",
                )}
              >
                {i + 1}
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-[19px] leading-[26px] font-semibold text-white max-sm:text-base max-sm:leading-[22px]">{etape.titre}</span>
                <span className="text-[15px] leading-[23px] text-pretty text-white/72 max-sm:text-[13.5px] max-sm:leading-5">{etape.texte}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div {...apparition(2)} className="flex min-w-0 flex-[1_1_340px] justify-center max-sm:hidden">
        <TelephoneIllustre />
      </div>
    </section>
  );
}
