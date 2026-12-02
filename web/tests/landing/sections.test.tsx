// @vitest-environment jsdom
import { existsSync } from "node:fs";
import { join } from "node:path";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppelCampus } from "@/components/landing/AppelCampus";
import { apparition } from "@/components/landing/BlocsLanding";
import { HeroLanding } from "@/components/landing/HeroLanding";
import { SectionCommunaute } from "@/components/landing/SectionCommunaute";
import { SectionFaq } from "@/components/landing/SectionFaq";
import { SectionFormules } from "@/components/landing/SectionFormules";
import { SectionParcours } from "@/components/landing/SectionParcours";
import { BandeEnBref, SectionEtapes, SectionMoments } from "@/components/landing/SectionsPresentation";

// La page d'accueil au style « Étudium Campus » (2 décembre 2026) : de vraies photos d'étudiants africains, du verre
// façon iPhone posé dessus, un surligneur jaune sur quelques mots clés.

function toutesLesSections() {
  return render(
    <>
      <HeroLanding />
      <BandeEnBref />
      <SectionMoments />
      <SectionParcours />
      <SectionEtapes />
      <SectionFormules formules={[]} />
      <SectionCommunaute />
      <SectionFaq />
      <AppelCampus />
    </>,
  );
}

const masque = (texte: string) => screen.getByText(texte).closest('[aria-hidden="true"]');

/** Le fichier d'une photo affichée par next/image (`/_next/image?url=%2Fimages%2F…` ou l'adresse directe). */
function fichierDe(img: HTMLImageElement) {
  const src = img.getAttribute("src") ?? "";
  const url = src.startsWith("/_next/image") ? new URLSearchParams(src.split("?")[1]).get("url") ?? "" : src;
  return decodeURIComponent(url);
}

describe("La page d'accueil « Étudium Campus »", () => {
  it("un seul titre de niveau 1 : la phrase du hero, « pendant et après » au surligneur", () => {
    toutesLesSections();
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent("L’écosystème des étudiants, pendant et après leurs études.");
    expect(h1[0].querySelector(".surligneur")).toHaveTextContent("pendant et après");
  });

  it("chaque section est reliée à son titre, dans l'ordre de la page", () => {
    const { container } = toutesLesSections();
    const sections = [...container.querySelectorAll("section")];
    expect(sections).toHaveLength(8);
    for (const section of sections) {
      const id = section.getAttribute("aria-labelledby");
      expect(id, section.outerHTML.slice(0, 80)).toBeTruthy();
      expect(["H1", "H2"]).toContain(document.getElementById(id ?? "")?.tagName);
    }
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      "Ce qu’Étudium vous apporte, à chaque étape",
      "Choisissez la direction qui vous ressemble",
      "Quatre étapes, de l’inscription au certificat",
      "Un abonnement de 3 mois à 1 an, sans prélèvement automatique",
      "Vous n’apprenez jamais seul",
      "Tout ce qu’il faut savoir avant de commencer",
      "Votre parcours commence aujourd’hui.",
    ]);
  });

  it("toutes les photos viennent du dossier de la page d'accueil, existent et sont décoratives", () => {
    const { container } = toutesLesSections();
    const photos = [...container.querySelectorAll("img")];
    expect(photos.length).toBeGreaterThanOrEqual(12);
    for (const img of photos) {
      const fichier = fichierDe(img);
      expect(fichier, fichier).toMatch(/^\/images\/accueil\/[a-z-]+\.jpg$/);
      expect(existsSync(join(process.cwd(), "public", fichier)), fichier).toBe(true);
      expect(img).toHaveAttribute("alt", "");
    }
  });

  it("le hero : l'inscription, le catalogue, et trois photos aux étiquettes en verre (en parallèle, pendant, après)", () => {
    const { container } = render(<HeroLanding />);
    expect(screen.getByRole("link", { name: "Créer mon compte gratuit" })).toHaveAttribute("href", "/inscription");
    expect(screen.getByRole("link", { name: "Découvrir les formations" })).toHaveAttribute("href", "/formations");
    const photos = container.querySelector('[data-photos="hero"]') as HTMLElement;
    expect(photos.querySelectorAll("img")).toHaveLength(3);
    expect([...photos.querySelectorAll("[data-etiquette]")].map((e) => e.textContent)).toEqual(["En parallèle de vos études", "Pendant", "Après"]);
    for (const e of photos.querySelectorAll("[data-etiquette]")) expect(e).toHaveClass("verre");
    // Une formation en cours, en verre sur la grande photo : dessinée, donc jamais lue ni cliquable.
    const carte = photos.querySelector('[data-illustration="formation"]');
    expect(carte).toHaveAttribute("aria-hidden", "true");
    expect(carte).toHaveClass("verre");
    expect(carte?.querySelector("a, button, [tabindex]")).toBeNull();
    // La première photo, en haut de page, est chargée tout de suite.
    expect(photos.querySelector("img")).toHaveAttribute("loading", "eager");
  });

  it("en bref : quatre faits vrais, sans chiffres inventés", () => {
    render(<BandeEnBref />);
    const liste = screen.getByRole("list", { name: "Étudium en bref" });
    expect(within(liste).getAllByRole("listitem").map((li) => li.firstChild?.textContent)).toEqual(["3 parcours", "Gratuit", "Mobile Money", "QR Code"]);
  });

  it("le positionnement : pendant, en parallèle et après les études, dans cet ordre, chaque carte sur une photo", () => {
    toutesLesSections();
    const moments = screen.getByRole("heading", { level: 2, name: "Ce qu’Étudium vous apporte, à chaque étape" }).closest("section") as HTMLElement;
    expect(within(moments).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Réussir votre parcours universitaire",
      "Développer vos propres revenus",
      "Préparer votre avenir professionnel",
    ]);
    for (const quand of ["Pendant vos études", "En parallèle de vos études", "Après vos études"]) expect(within(moments).getByText(quand)).toHaveClass("verre");
    expect(moments.querySelectorAll("article img")).toHaveLength(3);
    expect(within(moments).getByRole("link", { name: "Voir le catalogue" })).toHaveAttribute("href", "/formations");
  });

  it("les ancres de l'en-tête et du pied de page existent", () => {
    const { container } = toutesLesSections();
    for (const id of ["parcours", "formules", "communaute", "faq"]) expect(container.querySelector(`#${id}`), id).not.toBeNull();
  });

  it("formules sans prix (Q10) : « Prix annoncés au lancement » dans chaque carte, la recommandée en évidence", () => {
    toutesLesSections();
    expect(screen.getAllByText("Prix annoncés au lancement")).toHaveLength(3);
    expect(screen.getByText("Recommandée")).toBeInTheDocument();
    expect(screen.queryByText(/\[PRIX\]|FCFA/)).toBeNull();
    for (const point of ["Toutes les formations et tous les parcours", "Les certificats vérifiables"]) expect(screen.getAllByText(point)).toHaveLength(3);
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

  it("les illustrations inventées (téléphone, conversation, certificat) ne sont pas lues et ne contiennent ni lien ni bouton", () => {
    toutesLesSections();
    for (const texte of ["Bonjour, Aïcha", "Koffi D.", "ET-2026-EXC-4821", "Leçon 9 sur 14"]) {
      const illustration = masque(texte);
      expect(illustration, texte).not.toBeNull();
      expect(illustration?.querySelector("a, button, [tabindex]"), texte).toBeNull();
    }
  });

  it("les étapes en liste numérotée, numéros non lus", () => {
    render(<SectionEtapes />);
    const liste = screen.getByRole("list");
    expect(liste.tagName).toBe("OL");
    expect(within(liste).getAllByRole("listitem")).toHaveLength(4);
    expect(within(liste).getByText("1")).toHaveAttribute("aria-hidden", "true");
  });

  it("la communauté : « Voir la communauté » mène à l'Accueil ; la bibliothèque et la vérification des certificats ; les quatre atouts", () => {
    render(<SectionCommunaute />);
    expect(screen.getByRole("link", { name: "Voir la communauté" })).toHaveAttribute("href", "/accueil");
    expect(screen.getByRole("link", { name: "Voir la bibliothèque" })).toHaveAttribute("href", "/bibliotheque");
    expect(screen.getByRole("link", { name: "Vérifier un certificat" })).toHaveAttribute("href", "/verifier");
    for (const titre of ["Une communauté par parcours", "Les lives et leurs replays", "Une bibliothèque numérique", "Des certificats vérifiables"]) {
      expect(screen.getByRole("heading", { level: 3, name: titre })).toBeInTheDocument();
    }
    for (const atout of ["Sessions live", "Exercices corrigés", "Messagerie", "Suivi de progression"]) expect(screen.getByText(atout)).toBeInTheDocument();
  });

  it("l'appel final : une photo, et dessus un panneau en verre avec le titre, l'inscription et le catalogue", () => {
    const { container } = render(<AppelCampus />);
    const titre = screen.getByRole("heading", { level: 2, name: "Votre parcours commence aujourd’hui." });
    expect(titre.closest(".verre")).not.toBeNull();
    expect(screen.getByRole("link", { name: "Créer mon compte gratuit" })).toHaveAttribute("href", "/inscription");
    expect(screen.getByRole("link", { name: "Découvrir les formations" })).toHaveAttribute("href", "/formations");
    expect(container.querySelectorAll("img")).toHaveLength(1);
  });

  it("une section chargée en différé peut être déjà apparue quand React la reprend : l'écart est voulu", () => {
    expect(apparition(2)).toMatchObject({ "data-apparition": "", suppressHydrationWarning: true });
  });
});
