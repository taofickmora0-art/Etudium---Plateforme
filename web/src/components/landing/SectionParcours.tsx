import Link from "next/link";
import { AiIdeaIcon, ArrowRight02Icon, ArrowUpRight01Icon, Mortarboard01Icon, Rocket01Icon } from "@hugeicons/core-free-icons";
import { Icon, type IconSvgElement } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { CouleurParcours } from "@/lib/contenus/libelles";
import { PARCOURS_LANCEMENT } from "@/lib/landing/textes";
import { apparition, CARTE_CAMPUS, EnTeteSection } from "./BlocsLanding";
import { Photo } from "./Photo";

/**
 * Par parcours : l'icône qui parle (la toque des études, l'ampoule du digital, la fusée de l'entrepreneuriat), sa couleur
 * et sa photo d'étudiants africains (bibliothèque, duo à l'ordinateur, entrepreneure à Kinshasa).
 */
const PARCOURS: Record<CouleurParcours, { icone: IconSvgElement; fond: string; photo: string; position: string }> = {
  academique: { icone: Mortarboard01Icon, fond: "bg-bleu text-white", photo: "etudiant-bibliotheque.jpg", position: "62% 35%" },
  digital: { icone: AiIdeaIcon, fond: "bg-digital-vif text-white", photo: "duo-ordinateur.jpg", position: "50% 30%" },
  business: { icone: Rocket01Icon, fond: "bg-business-vif text-nuit", photo: "entrepreneure-kinshasa.jpg", position: "58% 30%" },
};

/** Carte d'un parcours : une grande photo, et dessus un panneau en verre sombre avec le nom, la description et le lien. */
function CarteParcours({ parcours, rang }: { parcours: (typeof PARCOURS_LANCEMENT)[number]; rang: number }) {
  const { icone, fond, photo, position } = PARCOURS[parcours.couleur] ?? PARCOURS.academique;
  return (
    <div {...apparition(rang)} className="relative flex min-h-[520px] min-w-0 flex-col justify-end overflow-hidden rounded-[28px] bg-[#C9CEDF] p-3 max-lg:min-h-[480px] max-lg:p-2 max-sm:min-h-[400px] max-sm:rounded-[24px]">
      <Photo fichier={photo} position={position} sizes="(max-width: 640px) 100vw, 420px" />
      <div className="verre verre-sombre flex flex-col gap-3 rounded-[22px] p-[18px] max-sm:gap-2.5 max-sm:rounded-[18px] max-sm:p-3.5">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className={cn("flex size-11 flex-none items-center justify-center rounded-[14px] max-sm:size-10", fond)}>
            <Icon icon={icone} size={22} />
          </span>
          <h3 className="m-0 min-w-0 flex-1 text-[21px] leading-[26px] font-bold tracking-[-0.02em] text-white max-lg:text-[17px] max-lg:leading-[22px] max-sm:text-lg max-sm:leading-6">
            {parcours.nom}
          </h3>
        </div>
        <p className="m-0 text-[14.5px] leading-[22px] text-pretty text-white/90 max-lg:text-[13px] max-lg:leading-[19px]">{parcours.description}</p>
        <Link
          href={`/formations?parcours=${parcours.slug}`}
          className="focus-blanc mt-1 flex min-h-11 items-center justify-between gap-2 rounded-full bg-white/14 py-1.5 pr-1.5 pl-4 text-[14.5px] leading-5 font-semibold text-white no-underline transition-colors hover:bg-white/22 max-sm:text-sm"
        >
          <span>
            Voir les formations du parcours <span className="sr-only">{parcours.nom}</span>
          </span>
          <span aria-hidden="true" className="flex size-8 flex-none items-center justify-center rounded-full bg-white text-bleu">
            <Icon icon={ArrowUpRight01Icon} size={16} />
          </span>
        </Link>
      </div>
    </div>
  );
}

/** Les trois parcours du lancement (NdLanding §6), cible de « Parcours » dans l'en-tête : une grande carte blanche. */
export function SectionParcours() {
  return (
    <section
      id="parcours"
      aria-labelledby="titre-parcours"
      className={cn(CARTE_CAMPUS, "scroll-mt-24 rounded-[36px] px-[clamp(12px,3vw,40px)] py-[clamp(28px,5vw,64px)] max-sm:rounded-[28px] max-sm:px-2.5")}
    >
      <EnTeteSection
        surtitre="Trois parcours au lancement"
        titre={
          <>
            Choisissez la direction qui vous <span className="surligneur">ressemble</span>
          </>
        }
        idTitre="titre-parcours"
        chapeau="Chaque parcours regroupe des formations qui se complètent. D’autres parcours arriveront."
        centre
      />
      {/* Trois colonnes dès la tablette, une au téléphone : jamais deux cartes puis une seule. */}
      <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-3 max-lg:gap-3 max-sm:mt-7">
        {PARCOURS_LANCEMENT.map((p, i) => (
          <CarteParcours key={p.slug} parcours={p} rang={i} />
        ))}
      </div>
      <div className="mt-10 flex justify-center max-sm:mt-7">
        <Link
          href="/formations"
          className="focus-etudium inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-bleu px-6 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-bleu-survol"
        >
          Voir tout le catalogue
          <Icon icon={ArrowRight02Icon} size={18} />
        </Link>
      </div>
    </section>
  );
}
