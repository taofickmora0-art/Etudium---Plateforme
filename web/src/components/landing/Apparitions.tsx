"use client";

import { useEffect } from "react";

/**
 * Les animations d'entrée de la page d'accueil (demande du 1er décembre 2026) : chaque élément marqué `data-apparition`
 * reçoit `data-visible` en entrant à l'écran (globals.css le fait glisser vers le haut en apparaissant), puis n'est
 * plus surveillé. Les sections qui arrivent après coup (formations, formules lues en base) sont surveillées aussi.
 * `data-apparitions-pretes` sur <html> désactive le filet de secours (tout s'affiche au bout de 3 s si ce composant ne
 * s'exécute pas). Sans observateur (vieux navigateur), tout est visible tout de suite.
 */
export function Apparitions() {
  useEffect(() => {
    const racine = document.documentElement;
    racine.classList.add("apparitions");
    const montrer = (el: Element) => el.setAttribute("data-visible", "");
    // Suivis par ce montage seulement : remonté (mode strict de React, navigation), le composant surveille de nouveau
    // tout ce qui n'est pas encore apparu, plutôt que de le croire déjà surveillé.
    const suivis = new WeakSet<Element>();
    const nouveaux = () => [...document.querySelectorAll("[data-apparition]:not([data-visible])")].filter((el) => !suivis.has(el));

    if (typeof IntersectionObserver === "undefined") {
      nouveaux().forEach(montrer);
      racine.setAttribute("data-apparitions-pretes", "");
      return;
    }

    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (!entree.isIntersecting) continue;
          montrer(entree.target);
          observateur.unobserve(entree.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const surveiller = () => {
      for (const el of nouveaux()) {
        suivis.add(el);
        observateur.observe(el);
      }
    };
    surveiller();
    const mutations = new MutationObserver(surveiller);
    mutations.observe(document.body, { childList: true, subtree: true });
    racine.setAttribute("data-apparitions-pretes", "");
    // Filet de sécurité : ce qui est déjà à l'écran s'affiche au bout de 2,5 s, même si l'observateur ne s'est pas
    // déclenché (navigateur intégré capricieux) : on ne laisse jamais le haut de la page vide.
    const secours = window.setTimeout(() => {
      for (const el of document.querySelectorAll("[data-apparition]:not([data-visible])")) {
        if (el.getBoundingClientRect().top < window.innerHeight) montrer(el);
      }
    }, 2500);
    return () => {
      window.clearTimeout(secours);
      mutations.disconnect();
      observateur.disconnect();
    };
  }, []);
  return null;
}

/**
 * Posée tout en haut de la page d'accueil, avant le contenu : cache les éléments à animer dès le premier affichage
 * (sinon ils se montreraient, puis disparaîtraient le temps que la page démarre).
 */
export const SCRIPT_APPARITIONS = "document.documentElement.classList.add('apparitions')";
