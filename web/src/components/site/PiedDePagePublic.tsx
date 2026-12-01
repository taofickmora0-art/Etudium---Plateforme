import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/cn";

/**
 * Colonnes du pied de page (NdLanding §16). Les ancres mènent aux sections de la landing (« Tarifs » : les formules,
 * jusqu'à la page Tarifs du lot 2). « Contact » viendra avec l'adresse e-mail de contact.
 */
const COLONNES = [
  {
    titre: "Plateforme",
    liens: [
      { href: "/formations", label: "Formations" },
      { href: "/#parcours", label: "Parcours" },
      { href: "/#formules", label: "Tarifs" },
    ],
  },
  {
    titre: "Ressources",
    liens: [
      { href: "/#faq", label: "Questions fréquentes" },
      { href: "/verifier", label: "Vérifier un certificat" },
      { href: "/#communaute", label: "Communauté" },
    ],
  },
  {
    titre: "Légal",
    liens: [
      { href: "/conditions", label: "Conditions d’utilisation" },
      { href: "/confidentialite", label: "Confidentialité" },
    ],
  },
];

/**
 * Pied de page public : bleu nuit à motif de points, dernier élément du bloc gris-bleu de la page. `clair` : la carte
 * claire à dégradé des pages publiques (style Gradia, 1er décembre 2026). `nuit` : la page d'accueil (« Étudium
 * Campus », 2 décembre 2026), une carte nuit unie aux grands arrondis.
 */
export function PiedDePagePublic({ clair = false, nuit = false }: { clair?: boolean; nuit?: boolean }) {
  return (
    <footer
      data-variante={clair ? "clair" : nuit ? "nuit" : undefined}
      className={cn(
        "box-border flex flex-wrap gap-x-12 gap-y-8 rounded-panneau p-[clamp(28px,4.5vw,56px)]",
        clair
          ? "border border-white bg-panneau bg-[radial-gradient(120%_90%_at_0%_0%,#E2E6FF_0%,rgba(255,255,255,0)_55%),radial-gradient(90%_80%_at_100%_100%,#F0EDFF_0%,rgba(255,255,255,0)_60%)] text-ardoise shadow-[0_1px_2px_rgba(20,20,30,0.04),0_24px_46px_-30px_rgba(11,24,201,0.38)]"
          : nuit
            ? "rounded-[36px] bg-nuit text-white/75 max-sm:rounded-[28px]"
            : "bg-[#060F75] trame-points text-[#C2C8FF]",
      )}
    >
      <div className="flex max-w-[360px] flex-[1_1_280px] flex-col gap-3.5">
        <Logo hauteur={36} inverse={!clair} className="self-start" />
        <span className="text-[15px] leading-6">L’écosystème des étudiants et des jeunes diplômés, pendant et après leurs études.</span>
      </div>
      {COLONNES.map((colonne) => (
        <nav key={colonne.titre} aria-label={colonne.titre} className="flex flex-[0_1_180px] flex-col gap-1">
          <span className={cn("mb-2 text-[13px] font-semibold tracking-[0.04em] uppercase", clair ? "text-discret" : "text-[#9DA6FF]")}>{colonne.titre}</span>
          {colonne.liens.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              className={cn(
                "flex min-h-[34px] items-center text-[15px] font-medium no-underline hover:underline",
                clair ? "focus-etudium text-encre" : "focus-blanc text-white",
              )}
            >
              {lien.label}
            </Link>
          ))}
        </nav>
      ))}
      <div className={cn("flex-[1_1_100%] border-t pt-5 text-[13px] leading-5", clair ? "border-bordure-carte text-discret" : "border-white/16")}>
        © 2026 Étudium. Tous droits réservés.
      </div>
    </footer>
  );
}
