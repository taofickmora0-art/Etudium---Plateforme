import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { CARTE_DOUCE, TEINTES_CARTE } from "@/components/ui/Doux";
import { TrioParcours } from "@/components/ui/TuilesParcours";
import { Etincelle } from "@/components/ui/TuileVolume";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Page introuvable · Étudium" };

/**
 * Page introuvable (Nd404), pour toute adresse inconnue, au style clair de la page d'accueil (1er décembre 2026) : fond
 * rayé, logo dans une pilule, une carte douce avec les trois parcours en tuiles, « 404 » en grand et le retour à
 * l'accueil.
 */
export default function NotFound() {
  return (
    <div className="trame-diagonale flex min-h-dvh flex-col bg-page px-2 pb-2 sm:px-5 sm:pb-5">
      <header className="mx-auto my-3 flex w-full max-w-[1240px] items-center">
        <Link
          href="/"
          aria-label="Étudium, accueil"
          className="focus-etudium flex h-[52px] items-center rounded-full border border-white bg-white/85 px-4 no-underline shadow-[0_14px_36px_-22px_rgba(11,24,201,0.5)] backdrop-blur-md"
        >
          <Logo />
        </Link>
      </header>
      <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col">
        <section className={cn(CARTE_DOUCE, TEINTES_CARTE.bleu, "flex flex-1 items-center justify-center overflow-hidden p-[clamp(28px,5vw,64px)]")}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Etincelle className="absolute top-[18%] left-[16%] size-6 text-bleu-moyen max-sm:hidden" />
            <Etincelle className="absolute right-[18%] bottom-[22%] size-5 text-business-clair max-sm:hidden" />
          </div>
          <div className="relative flex max-w-[640px] flex-col items-center gap-[18px] text-center">
            <TrioParcours taille="md" />
            <span
              aria-hidden="true"
              className="mt-2 bg-[linear-gradient(160deg,#5B66FF,#0B18C9)] bg-clip-text text-[clamp(110px,17vw,220px)] leading-[0.9] font-semibold tracking-[-0.06em] text-transparent"
            >
              404
            </span>
            <span className="inline-flex items-center rounded-full bg-bleu-clair px-[13px] py-1.5 text-[13px] leading-[18px] font-semibold text-bleu ring-1 ring-bleu/12 ring-inset">
              Erreur 404
            </span>
            <h1 className="m-0 text-[clamp(30px,3.6vw,46px)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-titre">Page introuvable</h1>
            <p className="m-0 max-w-[440px] text-[17px] leading-[27px] text-pretty text-ardoise">
              Cette page n’existe pas ou a été déplacée. Vérifiez l’adresse, ou repartez de l’accueil.
            </p>
            <div className="mt-2.5 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="focus-etudium inline-flex h-[52px] items-center justify-center rounded-bouton bg-bleu px-[22px] text-base font-semibold whitespace-nowrap text-white no-underline shadow-[0_14px_28px_-12px_rgba(11,24,201,0.7)] transition-colors hover:bg-bleu-survol"
              >
                Retour à l’accueil
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
