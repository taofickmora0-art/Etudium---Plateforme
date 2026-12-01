/**
 * Posé tout en haut de la page d'accueil, avant le contenu : cache les éléments à animer dès le premier affichage
 * (sinon ils se montreraient, puis disparaîtraient le temps que la page démarre). Dans un module ordinaire, pas dans
 * le composant client Apparitions : un composant serveur ne doit importer d'un module client que des composants.
 */
export const SCRIPT_APPARITIONS = "document.documentElement.classList.add('apparitions')";
