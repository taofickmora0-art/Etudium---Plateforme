import type { ReactNode } from "react";
import { Surtitre } from "@/components/landing/BlocsLanding";
import { Photo } from "@/components/landing/Photo";
import { cn } from "@/lib/cn";

/**
 * Le haut d'une page publique pour un visiteur (catalogue, bibliothèque, vérification), au style de la page d'accueil
 * (« Étudium Campus », 2 décembre 2026) : à gauche le surtitre, le titre (h1, un mot clé au surligneur bleu) et le
 * chapeau ; à droite une photo d'étudiants africains avec son étiquette en verre. Sur téléphone, le texte puis la photo.
 */
export function BandeauPublic({
  surtitre,
  titre,
  chapeau,
  photo,
  position = "50% 40%",
  etiquette,
  className,
  children,
}: {
  surtitre: string;
  titre: ReactNode;
  chapeau?: ReactNode;
  /** Le fichier de la photo, dans public/images/accueil. */
  photo: string;
  /** Le point de la photo gardé au recadrage. */
  position?: string;
  /** L'étiquette en verre posée sur la photo. */
  etiquette?: string;
  className?: string;
  /** Sous le chapeau (un compteur, un bouton). */
  children?: ReactNode;
}) {
  return (
    <section
      data-bandeau-public=""
      className={cn(
        "box-border grid min-w-0 gap-3 overflow-hidden rounded-[36px] bg-panneau p-3 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] max-sm:rounded-[28px] max-sm:p-2",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col justify-center gap-4 px-[clamp(12px,3vw,40px)] py-[clamp(18px,3vw,40px)] max-sm:gap-3 max-sm:px-3 max-sm:pt-4 max-sm:pb-2">
        <Surtitre>
          <span aria-hidden="true" className="size-2 rounded-full bg-bleu ring-4 ring-bleu/20" />
          {surtitre}
        </Surtitre>
        <h1 className="m-0 text-[clamp(32px,3.8vw,52px)] leading-[1.06] font-bold tracking-[-0.04em] text-balance text-nuit max-sm:text-[28px] max-sm:leading-[1.1]">
          {titre}
        </h1>
        {chapeau && <p className="m-0 max-w-[620px] text-[17px] leading-[27px] text-pretty text-ardoise max-sm:text-[15px] max-sm:leading-6">{chapeau}</p>}
        {children}
      </div>
      <div className="relative min-h-[260px] overflow-hidden rounded-[26px] bg-[#C9CEDF] max-lg:min-h-[220px] max-sm:min-h-[170px] max-sm:rounded-[22px]">
        <Photo fichier={photo} position={position} sizes="(max-width: 1024px) 100vw, 520px" prioritaire />
        {etiquette && (
          <span className="verre verre-clair absolute top-3 left-3 rounded-full px-3.5 py-2 text-[12.5px] leading-4 font-semibold tracking-[0.04em] text-nuit uppercase max-sm:top-2 max-sm:left-2 max-sm:px-2.5 max-sm:py-1.5 max-sm:text-[10.5px]">
            {etiquette}
          </span>
        )}
      </div>
    </section>
  );
}
