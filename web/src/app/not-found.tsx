import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { BandeauPublic } from "@/components/site/BandeauPublic";

export const metadata: Metadata = { title: "Page introuvable · Étudium" };

/**
 * Page introuvable (Nd404), pour toute adresse inconnue, au style de la page d'accueil (2 décembre 2026) : fond uni, logo
 * dans une pilule, le bandeau des pages publiques (« 404 » en grand, le titre au surligneur bleu, une photo d'étudiants
 * avec son étiquette en verre) et le retour à l'accueil.
 */
export default function NotFound() {
  return (
    // Dans le cadre public (une fiche introuvable), son en-tête et son pied de page suffisent : ni logo en double, ni marges.
    <div className="flex min-h-dvh flex-col bg-[#EEF0F6] px-2 pb-2 sm:px-5 sm:pb-5 in-[.cadre-public]:min-h-0 in-[.cadre-public]:p-0!">
      <header className="mx-auto my-3 flex w-full max-w-[1320px] items-center in-[.cadre-public]:hidden">
        <Link
          href="/"
          aria-label="Étudium, accueil"
          className="focus-etudium flex h-[52px] items-center rounded-full border border-white bg-white/85 px-4 no-underline shadow-[0_14px_36px_-22px_rgba(11,24,201,0.5)] backdrop-blur-md"
        >
          <Logo />
        </Link>
      </header>
      <main className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col">
        <BandeauPublic
          surtitre="Erreur 404"
          titre={
            <>
              Page <span className="surligneur">introuvable</span>
            </>
          }
          chapeau="Cette page n’existe pas ou a été déplacée. Vérifiez l’adresse, ou repartez de l’accueil."
          photo="amis-cotonou.jpg"
          position="30% 72%"
          etiquette="Retour au campus"
          className="flex-1 lg:min-h-[520px]"
        >
          <span
            aria-hidden="true"
            className="order-first bg-[linear-gradient(160deg,#5B66FF,#0B18C9)] bg-clip-text text-[clamp(90px,12vw,170px)] leading-[0.9] font-bold tracking-[-0.06em] text-transparent"
          >
            404
          </span>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              href="/"
              className="focus-etudium inline-flex h-[52px] items-center justify-center rounded-full bg-bleu px-6 text-base font-semibold whitespace-nowrap text-white no-underline shadow-[0_14px_28px_-12px_rgba(11,24,201,0.7)] transition-colors hover:bg-bleu-survol"
            >
              Retour à l’accueil
            </Link>
          </div>
        </BandeauPublic>
      </main>
    </div>
  );
}
