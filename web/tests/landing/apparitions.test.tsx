// @vitest-environment jsdom
import { StrictMode } from "react";
import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Apparitions } from "@/components/landing/Apparitions";

// Les animations d'entrée de la page d'accueil (demande du 1er décembre 2026) : chaque élément marqué
// `data-apparition` reçoit `data-visible` en entrant à l'écran, puis n'est plus surveillé.

type Rappel = (entrees: { target: Element; isIntersecting: boolean }[]) => void;
let rappel: Rappel = () => {};
const surveilles = new Set<Element>();

class FauxObservateur {
  constructor(r: Rappel) {
    rappel = r;
  }
  observe = (el: Element) => surveilles.add(el);
  unobserve = (el: Element) => surveilles.delete(el);
  disconnect = () => surveilles.clear();
}

afterEach(() => {
  vi.unstubAllGlobals();
  surveilles.clear();
  document.documentElement.classList.remove("apparitions");
  document.documentElement.removeAttribute("data-apparitions-pretes");
});

describe("Les animations d'entrée de la page d'accueil", () => {
  it("un élément apparaît en entrant à l'écran, puis n'est plus surveillé ; la page se dit prête", () => {
    vi.stubGlobal("IntersectionObserver", FauxObservateur);
    const { container } = render(
      <>
        <Apparitions />
        <div data-apparition="">Titre</div>
        <div data-apparition="">Carte</div>
      </>,
    );
    const [titre, carte] = container.querySelectorAll("[data-apparition]");
    expect(document.documentElement).toHaveClass("apparitions");
    expect(document.documentElement).toHaveAttribute("data-apparitions-pretes");
    expect(surveilles.size).toBe(2);
    act(() => rappel([{ target: titre, isIntersecting: true }]));
    expect(titre).toHaveAttribute("data-visible");
    expect(carte).not.toHaveAttribute("data-visible");
    expect(surveilles.has(titre)).toBe(false);
  });

  it("monté deux fois (mode strict de React, remontage), il surveille encore tout ce qui n'est pas apparu", () => {
    vi.stubGlobal("IntersectionObserver", FauxObservateur);
    const { container } = render(
      <StrictMode>
        <Apparitions />
        <div data-apparition="">Titre</div>
        <div data-apparition="">Carte</div>
      </StrictMode>,
    );
    expect(surveilles.size).toBe(2);
    const [titre] = container.querySelectorAll("[data-apparition]");
    act(() => rappel([{ target: titre, isIntersecting: true }]));
    expect(titre).toHaveAttribute("data-visible");
  });

  it("les sections qui arrivent après coup (formations, formules) sont surveillées aussi", async () => {
    vi.stubGlobal("IntersectionObserver", FauxObservateur);
    const { container } = render(<Apparitions />);
    const tardive = document.createElement("div");
    tardive.setAttribute("data-apparition", "");
    await act(async () => {
      container.appendChild(tardive);
      await new Promise((fin) => setTimeout(fin, 50));
    });
    expect(surveilles.has(tardive)).toBe(true);
  });

  it("en quittant la page d'accueil (démontage), la page suivante n'est plus cachée : la classe et la marque s'en vont", () => {
    vi.stubGlobal("IntersectionObserver", FauxObservateur);
    const { unmount } = render(<Apparitions />);
    expect(document.documentElement).toHaveClass("apparitions");
    unmount();
    expect(document.documentElement).not.toHaveClass("apparitions");
    expect(document.documentElement).not.toHaveAttribute("data-apparitions-pretes");
  });

  it("sans observateur (vieux navigateur), tout est visible tout de suite", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const { container } = render(
      <>
        <Apparitions />
        <div data-apparition="">Titre</div>
      </>,
    );
    expect(container.querySelector("[data-apparition]")).toHaveAttribute("data-visible");
  });
});
