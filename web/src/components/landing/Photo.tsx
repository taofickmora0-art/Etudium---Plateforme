import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Une photo de la page d'accueil (dossier public/images/accueil, photos Pexels libres de droits, choisies le
 * 2 décembre 2026 : des étudiants africains, en Afrique). Elle remplit son parent, qui doit être positionné et dimensionné.
 * Décorative : le texte voisin porte le sens. `prioritaire` : la photo du haut de page, chargée tout de suite.
 */
export function Photo({
  fichier,
  position = "50% 50%",
  sizes,
  prioritaire = false,
  className,
}: {
  fichier: string;
  /** Le point de la photo gardé au recadrage (object-position). */
  position?: string;
  sizes: string;
  prioritaire?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={`/images/accueil/${fichier}`}
      alt=""
      fill
      sizes={sizes}
      loading={prioritaire ? "eager" : "lazy"}
      fetchPriority={prioritaire ? "high" : undefined}
      className={cn("object-cover", className)}
      style={{ objectPosition: position }}
    />
  );
}
