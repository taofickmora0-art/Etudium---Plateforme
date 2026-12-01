// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppelFinalLanding } from "@/components/landing/AppelFinalLanding";
import { HeroLanding } from "@/components/landing/HeroLanding";
import { SectionCommunaute } from "@/components/landing/SectionCommunaute";
import { SectionFaq } from "@/components/landing/SectionFaq";
import { SectionFormules } from "@/components/landing/SectionFormules";
import { SectionAccompagnement, SectionEtapes, SectionMoments, SectionProblemes, SectionSolution } from "@/components/landing/SectionsPresentation";

function toutesLesSections() {
  return render(
    <>
      <HeroLanding />
      <SectionMoments />
      <SectionProblemes />
      <SectionSolution />
      <SectionEtapes />
      <SectionFormules formules={[]} />
      <SectionAccompagnement />
      <SectionCommunaute />
      <SectionFaq />
    </>,
  );
}

const masque = (texte: string) => screen.getByText(texte).closest('[aria-hidden="true"]');

describe("Sections à texte fixe de la landing (NdLanding)", () => {
  it("un seul titre de niveau 1 : la phrase du hero", () => {
    toutesLesSections();
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent("L’écosystème des étudiants, pendant et après leurs études.");
  });

  it("chaque section est reliée à son titre", () => {
    const { container } = toutesLesSections();
    const sections = [...container.querySelectorAll("section")];
    expect(sections).toHaveLength(9);
    for (const section of sections) {
      const id = section.getAttribute("aria-labelledby");
      expect(id, section.outerHTML.slice(0, 80)).toBeTruthy();
      expect(["H1", "H2"]).toContain(document.getElementById(id ?? "")?.tagName);
    }
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      "Ce qu’Étudium vous apporte, à chaque étape",
      "Le diplôme ne suffit plus. Les outils et les compétences font la différence.",
      "Un seul endroit pour apprendre, pratiquer et être accompagné",
      "Quatre étapes, de l’inscription au certificat",
      "Un abonnement de 3 mois à 1 an, sans prélèvement automatique",
      "Vous n’apprenez jamais seul",
      "Une communauté par parcours",
      "Tout ce qu’il faut savoir avant de commencer",
    ]);
  });

  it("le positionnement : pendant, en parallèle et après les études, dans cet ordre", () => {
    toutesLesSections();
    const moments = screen.getByRole("heading", { level: 2, name: "Ce qu’Étudium vous apporte, à chaque étape" }).closest("section") as HTMLElement;
    expect(within(moments).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Réussir votre parcours universitaire",
      "Développer vos propres revenus",
      "Préparer votre avenir professionnel",
    ]);
    for (const quand of ["Pendant vos études", "En parallèle de vos études", "Après vos études"]) expect(within(moments).getByText(quand)).toBeInTheDocument();
    // Chaque carte a sa tuile en volume, décorative.
    const tuiles = moments.querySelectorAll("[data-tuile]");
    expect(tuiles).toHaveLength(3);
    for (const tuile of tuiles) expect(tuile.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it("les ancres de l'en-tête et du pied de page existent", () => {
    const { container } = toutesLesSections();
    for (const id of ["formules", "communaute", "faq"]) expect(container.querySelector(`#${id}`), id).not.toBeNull();
  });

  it("formules sans prix (Q10) : « Prix annoncés au lancement » dans chaque carte, pas de « Voir le détail »", () => {
    toutesLesSections();
    expect(screen.getAllByText("Prix annoncés au lancement")).toHaveLength(3);
    expect(screen.getByText("Recommandée")).toBeInTheDocument();
    expect(screen.queryByText("Voir le détail")).toBeNull();
    expect(screen.queryByText(/\[PRIX\]|FCFA/)).toBeNull();
  });

  it("ni témoignages ni chiffres inventés (Q11)", () => {
    toutesLesSections();
    expect(screen.queryByText("Ils ont suivi Étudium")).toBeNull();
    expect(screen.queryByText(/\[NOMBRE\]|\[Prénom N\.\]/)).toBeNull();
  });

  it("les 7 questions fréquentes, la première dépliée", () => {
    toutesLesSections();
    const faq = document.getElementById("faq") as HTMLElement;
    const boutons = within(faq).getAllByRole("button");
    expect(boutons).toHaveLength(7);
    expect(boutons.map((b) => b.getAttribute("aria-expanded"))).toEqual(["true", "false", "false", "false", "false", "false", "false"]);
    expect(within(faq).getByText(/Il donne accès aux formations gratuites/)).toBeInTheDocument();
  });

  it("les illustrations inventées ne sont pas lues et ne contiennent ni lien ni bouton", () => {
    toutesLesSections();
    for (const texte of ["Koffi D.", "Dr Mireille Adjovi", "ET-2026-EXC-4821"]) {
      const illustration = masque(texte);
      expect(illustration, texte).not.toBeNull();
      expect(illustration?.querySelector("a, button, [tabindex]"), texte).toBeNull();
    }
  });

  it("le hero clair (essai du 1er décembre 2026) : un décor de tuiles et d'étincelles, jamais lu ni cliquable", () => {
    const { container } = render(<HeroLanding />);
    const decor = container.querySelectorAll('[data-decor="hero"]');
    expect(decor).toHaveLength(1);
    expect(decor[0]).toHaveAttribute("aria-hidden", "true");
    expect(decor[0].querySelector("a, button, [tabindex]")).toBeNull();
    expect(decor[0].querySelectorAll("[data-tuile]")).toHaveLength(4);
    // L'ancienne illustration (une formation, un certificat, une session) a disparu : plus de fausse carte à lire.
    expect(screen.queryByText("Maîtriser Microsoft Excel")).toBeNull();
    expect(screen.queryByText("Certificat obtenu")).toBeNull();
  });

  it("l'appel final, en carte claire : le titre, l'inscription, le catalogue ; son décor n'est pas lu", () => {
    const { container } = render(<AppelFinalLanding />);
    expect(screen.getByRole("heading", { level: 2, name: "Commencez gratuitement dès aujourd’hui" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Créer mon compte gratuit" })).toHaveAttribute("href", "/inscription");
    expect(screen.getByRole("link", { name: "Découvrir les formations" })).toHaveAttribute("href", "/formations");
    const decor = container.querySelector('[data-decor="appel"]');
    expect(decor).toHaveAttribute("aria-hidden", "true");
    expect(decor?.querySelector("a, button, [tabindex]")).toBeNull();
  });

  it("les boutons et les puces du hero", () => {
    render(<HeroLanding />);
    expect(screen.getByRole("link", { name: "Créer mon compte gratuit" })).toHaveAttribute("href", "/inscription");
    expect(screen.getByRole("link", { name: "Découvrir les formations" })).toHaveAttribute("href", "/formations");
    for (const nom of ["Réussite académique", "Compétences digitales", "Entrepreneuriat"]) {
      expect(screen.getByRole("link", { name: nom })).toHaveAttribute("href", "#parcours");
    }
  });

  it("« Voir la communauté » mène à l'Accueil, qui est la communauté", () => {
    render(<SectionCommunaute />);
    expect(screen.getByRole("link", { name: "Voir la communauté" })).toHaveAttribute("href", "/accueil");
  });

  it("problèmes et étapes en listes numérotées, numéros non lus", () => {
    render(
      <>
        <SectionProblemes />
        <SectionEtapes />
      </>,
    );
    const listes = screen.getAllByRole("list");
    expect(listes.map((l) => l.tagName)).toEqual(["OL", "OL"]);
    expect(within(listes[0]).getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getAllByText("01")[0]).toHaveAttribute("aria-hidden", "true");
  });
});
