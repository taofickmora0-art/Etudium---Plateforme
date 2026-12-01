import { Accordion } from "@/components/ui/Accordion";
import { cn } from "@/lib/cn";
import { QUESTIONS_FREQUENTES } from "@/lib/site/faq";
import { apparition, CARTE_DOUCE, EnTeteSection, SECTION_NUE } from "./BlocsLanding";

/** Les 7 questions fréquentes dans leur boîte blanche (§14), la première dépliée : landing et page Aide. */
export function BoiteQuestions({ className }: { className?: string }) {
  return (
    <div className={cn(CARTE_DOUCE, "px-[clamp(18px,3vw,32px)] pt-1.5 pb-2.5", className)}>
      <Accordion items={QUESTIONS_FREQUENTES.map((q) => ({ question: q.question, answer: q.reponse }))} defaultOpen={[0]} />
    </div>
  );
}

/** Questions fréquentes (NdLanding §14), cible de « Questions fréquentes » dans le pied de page. */
export function SectionFaq() {
  return (
    <section id="faq" aria-labelledby="titre-faq" className={cn(SECTION_NUE, "scroll-mt-24")}>
      <EnTeteSection surtitre="Questions fréquentes" titre="Tout ce qu’il faut savoir avant de commencer" idTitre="titre-faq" centre />
      <div {...apparition(1)} className="mx-auto mt-10 w-full max-w-[860px] max-sm:mt-7">
        <BoiteQuestions />
      </div>
    </section>
  );
}
