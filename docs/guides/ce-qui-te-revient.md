# Ce qui te revient (lots 0 et 1)

Les manipulations que je ne peux pas faire à ta place, parce qu’elles touchent à tes comptes ou à ton ordinateur, puis la validation des tâches. Rien ne presse dans l’ordre, sauf Windows (voir plus bas).

---

## 1. Créer la base de test Supabase (`etudium-dev`), 10 minutes

1. Va sur https://supabase.com et connecte-toi.
2. **New project** :
   - Name : `etudium-dev`
   - Database password : clique sur **Generate a password** et garde-le dans ton gestionnaire de mots de passe. Ne me l’envoie pas, l’application n’en a pas besoin.
   - Region : **West EU (Paris)**
   - Plan : **Free**
3. Attends que le projet soit prêt (1 à 2 minutes).
4. Va dans **Project Settings → Data API** et copie la **Project URL** (`https://xxxx.supabase.co`).
5. Va dans **Project Settings → API Keys** et copie la **Publishable key** (elle commence par `sb_publishable_`).
   - **Ne copie jamais la Secret key** (`sb_secret_…`). L’application refuse de démarrer si elle en trouve une.
6. Dans le dossier `web`, copie le fichier `.env.example` sous le nom `.env.local`, ouvre-le avec le Bloc-notes et remplis :
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```
7. Lance l’application (voir le point 4 plus bas) et ouvre http://localhost:3000/etat. Tu dois lire **« Base connectée »**.
8. Continue avec le guide **[Brancher la connexion](brancher-la-connexion.md)** : il règle l’inscription, les e-mails et Google sur ce projet.

Tu peux m’envoyer l’URL et la clé **publique** si tu veux que je vérifie : elles ne donnent accès à rien de sensible. Rien d’autre.

> Un projet gratuit se met en pause après une semaine sans activité. La page `/etat` affiche alors « Le projet Supabase est en pause » : il suffit de cliquer **Restore project** dans le tableau de bord.

---

## 2. Créer le dépôt GitHub privé, 3 minutes

Il sert de sauvegarde : si l’ordinateur tombe en panne, tout le code est sur GitHub.

1. Va sur https://github.com et connecte-toi (compte `taofickmora0-art`, celui qui signe déjà les commits).
2. En haut à droite : **+ → New repository**.
   - Repository name : `etudium-plateforme`
   - **Private**
   - Ne coche rien d’autre (pas de README, pas de .gitignore, pas de licence) : le projet en a déjà.
3. **Create repository**.
4. Dis-moi « dépôt créé ». J’ajoute l’adresse au projet et j’envoie les deux branches (`main` et `lot-0-fondations`). Au premier envoi, une fenêtre GitHub s’ouvrira sur ton ordinateur pour te demander de te connecter : c’est normal, c’est toi qui valides.

Active aussi la **double authentification** sur GitHub (Settings → Password and authentication), si ce n’est pas déjà fait.

---

## 3. Windows : passer à Windows 11 (gratuit)

### Pourquoi c’est urgent

Ta version de Windows 10 (1903) ne reçoit plus de correctifs de sécurité depuis 2020. Windows 10 en général n’en reçoit plus depuis octobre 2025, sauf pour les ordinateurs inscrits au programme de mises à jour étendues, **qui s’arrête lui aussi le 13 octobre 2026**. Tes comptes (GitHub, Supabase, Google, paiements) passent par cet ordinateur : un système sans correctifs est la porte d’entrée la plus simple pour un vol de mots de passe. Le projet continue de tourner en attendant, mais ne laisse pas traîner.

Ton processeur (AMD Ryzen 7 3750H) fait partie de ceux que Microsoft accepte pour Windows 11, et ton disque est déjà au bon format (UEFI/GPT). Il manque très probablement deux réglages dans le BIOS.

### Étapes

1. **Sauvegarde d’abord.** Copie tes documents sur un disque externe ou une clé USB (ou OneDrive). Le code du projet sera sur GitHub après le point 2. La mise à jour garde normalement tous tes fichiers et logiciels, mais on ne prend pas de risque.
2. **Vérifie la compatibilité.** Télécharge « Contrôle d’intégrité du PC » (PC Health Check) sur le site de Microsoft, puis clique **Vérifier maintenant**.
   - Si tout est vert : passe à l’étape 4.
   - S’il parle de **TPM 2.0** ou de **démarrage sécurisé** : étape 3.
3. **Active le TPM et le démarrage sécurisé dans le BIOS** (ordinateur ASUS) :
   - Redémarre et appuie plusieurs fois sur **F2** dès le logo ASUS.
   - Passe en mode avancé (**F7**) si besoin.
   - Cherche **AMD fTPM** (parfois « TPM », « Security Device Support », dans *Advanced* ou *Security*) et mets-le sur **Enabled**.
   - Cherche **Secure Boot** (dans *Boot* ou *Security*) et mets-le sur **Enabled**.
   - Au passage, mets **SVM Mode** (virtualisation, dans *Advanced → CPU Configuration*) sur **Enabled** : cela permettra plus tard de faire tourner une base de données directement sur ton ordinateur.
   - **F10** pour enregistrer et redémarrer. Relance « Contrôle d’intégrité du PC » : tout doit être vert.
   - Les noms exacts varient selon le modèle. Si tu ne trouves pas, envoie-moi une photo de l’écran du BIOS.
4. **Mets d’abord Windows 10 à jour** : Paramètres → Mise à jour et sécurité → Windows Update → **Rechercher des mises à jour**, jusqu’à arriver à la version **22H2**. Depuis la 1903, l’outil de Windows 11 ne s’installe pas directement : c’est une étape obligatoire. Si Windows Update ne la propose pas, utilise l’**Assistant Mise à jour Windows 10** sur la page de téléchargement de Windows 10 de Microsoft.
5. **Installe Windows 11** avec l’**Assistant d’installation de Windows 11**, sur la page de téléchargement de Windows 11 de Microsoft. Choisis de **conserver les fichiers et les applications**. Compte une à deux heures, ordinateur branché sur le secteur.

### En attendant

- Double authentification sur GitHub, Google et Supabase.
- Un gestionnaire de mots de passe (Bitwarden est gratuit) au lieu de mots de passe notés ou réutilisés.

---

## 4. Valider les tâches 0.2, 0.3 et 0.4

1. Dans un terminal ouvert sur le dossier du projet :
   ```
   npm --prefix web run dev
   ```
2. **Composants (0.2)** : ouvre http://localhost:3000/vitrine. Pour chaque section (Fondations, Boutons, Formulaires, Cartes, Navigation, Messages, Menus, Modales), compare avec la planche correspondante de l’artefact design.
3. **Coque de l’application (0.3)** : ouvre http://localhost:3000/accueil.
   - Tant que la base n’est pas branchée, l’application tourne en **mode démonstration** : l’espace connecté s’ouvre sans compte, avec Aïcha Kpadé, l’utilisatrice des écrans du design. Une fois la base branchée, il faut un compte (point 5).
   - Passe par toutes les entrées de la barre latérale : chacune ouvre sa page, ou une page « Bientôt disponible » qui dit à quel lot elle arrive.
   - Ouvre la cloche, puis le rond de profil, puis « Se déconnecter » : cela mène à la page de connexion.
   - Tape une adresse inventée (par exemple http://localhost:3000/nimporte-quoi) : la page « Page introuvable » s’affiche.
   - Refais le tour en réduisant la fenêtre, ou sur ton téléphone : la barre du bas remplace la barre latérale, et l’onglet « Profil » ouvre le menu du téléphone.
4. **Écrans de compte (0.4)**, même sans base : http://localhost:3000/connexion, `/inscription`, `/mot-de-passe-oublie`, `/nouveau-mot-de-passe`. Compare-les avec les écrans du design (connexion, inscription, code, mot de passe). Les pages `/conditions` et `/confidentialite` ont un texte provisoire : dis-moi s’il te convient en attendant le texte définitif.
5. **Connexion pour de vrai (0.4)** : suis le guide [Brancher la connexion](brancher-la-connexion.md) jusqu’à sa vérification finale.
   - **Rôles (0.6)** : à la fin de ce guide, la section « Devenir super-administrateur » donne ton rôle et explique comment vérifier qu’un compte étudiant ne peut pas ouvrir `/admin`. Sans base, en mode démonstration, `/admin` et `/formateur` s’ouvrent déjà : l’utilisatrice de démonstration a ces rôles.
   - **Mon profil (0.5)** : sans base, http://localhost:3000/profil montre déjà les trois onglets avec les données d’Aïcha (les enregistrements répondent « Une erreur est survenue… »). Une fois la base branchée, avec les trois fichiers SQL appliqués (étape 1 du guide : 0001, 0002 et 0003) :
     1. Modifie tes informations, recharge la page : elles restent.
     2. Change ta photo : elle apparaît dans l’en-tête et dans le menu du profil.
     3. Change deux interrupteurs de l’onglet Notifications, recharge : ils restent.
     4. Connecte-toi dans deux navigateurs (Chrome et Edge). Change ton mot de passe dans le premier (onglet Sécurité). Dans le second, clique sur n’importe quelle page : la connexion s’ouvre avec « Votre session a expiré ».
     5. Avec un compte de test (créé avec une autre adresse), onglet Sécurité → « Supprimer mon compte », saisis SUPPRIMER : la connexion s’ouvre avec « Votre compte a été supprimé », et le compte a disparu de **Table Editor → profils**.
   - **Appli installable (0.7)** :
     1. Ouvre http://localhost:3000 dans **Chrome**, sur l’ordinateur. À droite de la barre d’adresse apparaît l’icône **« Installer Étudium »** (un petit écran avec une flèche).
     2. Clique dessus, puis sur **Installer** : Étudium s’ouvre dans sa propre fenêtre, avec son logo dans la barre des tâches. L’onglet du navigateur montre aussi le logo Étudium.
        - Si l’icône n’apparaît pas : menu **⋮** de Chrome (en haut à droite) → **« Caster, enregistrer et partager »** → **« Installer la page en tant qu’appli… »** (ou **« Installer Étudium… »**).
     3. Sur téléphone, l’installation demande une adresse en `https` : on la vérifiera à la mise en ligne.
6. Dis-moi ce qui ne te va pas : une couleur, un texte, un espacement, un comportement. Je corrige avant d’attaquer la suite.

> Pour tester sur ton téléphone pendant que l’application tourne sur l’ordinateur, les deux doivent être sur le même Wi-Fi ; dis-le-moi et je te donne la marche à suivre.

---

## 5. Lot 1 : la base des contenus (tâches 1.1 et 1.2), 5 minutes

Les formations, leur programme et la règle « qui voit quoi » vivent dans la base. Dans Supabase, **SQL Editor → New query**, comme pour les fichiers précédents, et dans cet ordre :

1. Colle `web/supabase/migrations/0004_contenus.sql`, puis **Run**. Résultat attendu : **« Success. No rows returned »**.
2. Colle `web/supabase/migrations/0005_back_office.sql`, puis **Run**. Même résultat attendu. Il sert au back-office : ranger les éléments (monter, descendre) et n’accepter que les fichiers prévus.
3. Colle `web/supabase/exemples/lot-1.sql`, puis **Run**. Ce fichier ajoute les 3 parcours et les 10 formations du design, avec le programme d’Excel. **Seulement sur la base de test** `etudium-dev`, jamais sur celle du site en ligne.
4. Vérifie dans **Table Editor** :
   - `parcours` : 3 lignes ;
   - `formations` : 10 lignes ;
   - `modules` : 4 lignes ;
   - `lecons` : 12 lignes.
5. Dans **Storage**, un espace **ressources** est apparu. Il est privé : il recevra les fichiers des leçons.

> Applique toujours les fichiers SQL dans l’ordre de leur numéro, et ne recolle jamais un ancien fichier après un plus récent : il pourrait défaire ce que le plus récent a changé.

---

## 6. Valider le back-office (tâche 1.2), 20 minutes

Il faut ton compte **super-administrateur** (section « Devenir super-administrateur » du guide [Brancher la connexion](brancher-la-connexion.md)) et la section 5 ci-dessus.

1. Connecte-toi, puis ouvre http://localhost:3000/admin (ou rond de profil → **Back-office**). Tu vois trois rubriques : Parcours (3), Formateurs (1), Formations (10 publiées).
2. **Formations → Nouvelle formation** : donne un titre, puis **Créer le brouillon**. La fiche de la formation s’ouvre.
3. Onglet **Informations** : coche un parcours, active **Formation gratuite**, remplis le résumé et quelques objectifs (un par ligne), puis **Enregistrer**.
4. Onglet **Programme** : ajoute **2 modules**, puis **2 leçons** dans chacun (« Ajouter la leçon » ouvre la page de la leçon).
5. Sur chaque page de leçon :
   - colle le lien d’une vidéo YouTube (le champ affiche « Reconnu : YouTube · … ») ;
   - saisis sa durée (par exemple 12:40) ;
   - sur la première leçon, active **Leçon d’aperçu** ;
   - **Enregistrer**, puis **Retour au programme**.
6. Sur une leçon, dépose un **PDF** dans « Ressources », puis active **Consultation seule**. Essaie aussi un fichier qui n’est pas accepté (un .exe, par exemple) : il est refusé avec un message.
7. Dans le programme, range une leçon avec la flèche **Monter**.
8. Onglet **Publication** → **Publier**. La formation passe en « Publiée » ; son adresse ne peut plus changer.
9. Vérifie dans **Table Editor → formations** que ta formation a le statut `publiee`, et dans **Storage → ressources** que ton PDF est rangé dans le dossier de la formation.

Dis-moi ce qui coince ou ce qui manque : c’est le moment, avant d’afficher le catalogue (tâche 1.3).

---

## 7. Valider le catalogue et la fiche formation (tâche 1.3), 10 minutes

Il faut la section 5 (tables et exemples du lot 1). Sans elles, le catalogue affiche l’avertissement « Les tables du lot 1 ne sont pas encore dans la base ».

1. Ouvre une **fenêtre de navigation privée** (sans compte), puis http://localhost:3000/formations :
   - le bandeau bleu « Toutes les formations », la recherche, le niveau et les puces de filtre ;
   - 10 formations, chacune avec la puce de son parcours ;
   - filtre **Business** puis **Gratuites** : « Aucune formation ne correspond » ; **Effacer les filtres** les ramène ;
   - tape « zotéro » dans la recherche : Zotero apparaît ;
   - recharge la page : les filtres sont gardés.
2. Ouvre **Maîtriser Microsoft Excel** :
   - fiche publique, avec la carte d’offre « Incluse dans le parcours » ;
   - dans le programme, les 2 premières leçons portent le lien **Aperçu** ;
   - la page de leçon elle-même arrive avec la tâche 1.5 : pour l’instant, ce lien mène à « Page introuvable ».
3. Connecte-toi (fenêtre normale) :
   - **Toutes les formations** : le même catalogue dans l’appli, avec « Trier : … » ;
   - **Formations gratuites** : Zotero et Canva ;
   - une fiche payante : leçons fermées par un cadenas, sauf l’aperçu ;
   - une fiche gratuite (Zotero, Canva, ou celle que tu as créée en 1.2) : bouton **Commencer**.
4. Ouvre http://localhost:3000/formations/maitriser-microsoft-excel puis, dans un autre onglet, l’adresse de son image de partage : clic droit sur la page → **Afficher le code source**, cherche `og:image`, et ouvre l’adresse indiquée. L’image bleue avec le titre s’affiche.
5. Le vrai test WhatsApp (coller le lien dans une conversation) demande l’adresse en ligne : on le fera à la mise en production.

## 8. Valider Mes parcours (tâche 1.4), 5 minutes

Il faut la section 5 (tables et exemples du lot 1). Connecte-toi, puis ouvre **Mes parcours** dans le menu :

1. Un onglet par parcours (Académique, Digital, Business), chacun avec un petit cadenas : au lot 1, personne n’a encore de formule.
2. Chaque parcours affiche sa couleur, sa description, le badge « Non inclus », puis le bloc « Ce parcours n’est pas inclus dans votre compte gratuit » avec le bouton **Voir les formules** (la page des formules arrive au lot 2).
3. Dessous, les formations du parcours, numérotées 01, 02… dans l’ordre du back-office :
   - Zotero (Académique) et Canva (Digital) portent « Gratuite », les autres « Verrouillée » ;
   - chaque ligne ouvre la fiche de la formation.
4. Au back-office, ajoute une formation publiée à un parcours (onglet Informations de la formation), puis recharge Mes parcours : elle apparaît en dernier dans ce parcours. Pour l’instant, on ne peut pas changer cet ordre au back-office.
5. La progression (« 0 % du parcours », barres vides) se remplira avec la tâche 1.7.

## 9. Valider la page leçon (tâche 1.5), 15 minutes

Il faut la section 5 (tables et exemples du lot 1).

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0006_notes.sql` (notes privées), comme les précédents.
2. Au back-office, ouvre **Maîtriser Microsoft Excel** → onglet Programme → leçon **Découvrir l’interface** (aperçu), colle le lien d’une vidéo YouTube et saisis sa durée exacte (par exemple 6:10) : le temps regardé se mesure par rapport à elle (tâche 1.6).
3. Dans une **fenêtre de navigation privée** (sans compte), ouvre cette leçon depuis la fiche (lien **Aperçu**) :
   - la vidéo se lit ; un bandeau « Vous regardez un aperçu gratuit » propose de créer un compte ;
   - dans le programme à gauche, les leçons non-aperçu ont un cadenas ;
   - **Leçon suivante** jusqu’à « Les formules essentielles » : un verrou remplace la vidéo, avec « Créer un compte gratuit » et « Voir l’aperçu gratuit ».
4. Connecte-toi (fenêtre normale) et ouvre une leçon de la formation que tu as créée en 1.2 (en tant qu’admin, toutes les leçons te sont ouvertes) :
   - le programme, **Leçon précédente / suivante** ;
   - onglet **Ressources** : **Télécharger** ouvre le fichier ; **Consulter** reste grisé jusqu’à la tâche 1.8 ;
   - onglet **Notes** : écris une note, **Enregistrer la note**, recharge la page : elle est toujours là.
5. Sur ton téléphone (ou en rétrécissant la fenêtre) : en haut, la flèche de retour et le titre de la formation ; sous la vidéo, les onglets **Programme**, **Ressources** et **Notes** ; en bas, la barre **Leçon précédente / Leçon suivante**.
6. Ce qui arrive ensuite : le lecteur aux couleurs d’Étudium et le temps réellement regardé (1.6), « Marquer comme terminée » et la progression (1.7), le visualiseur de fichiers (1.8).

## 10. Valider le lecteur vidéo (tâche 1.6), 15 minutes

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0007_visionnage.sql` (temps regardé).
2. Connecté, ouvre une leçon qui a une vidéo YouTube (celle de la section 9) :
   - les commandes Étudium : bouton central, barre de lecture, son, vitesse (1× → 1,25× → 1,5× → 2× → 0,75×), plein écran, sous-titres si la vidéo en a ;
   - sous la vidéo : « Temps réellement regardé : 0 % » • « Seuil de validation fixé par la formatrice : 90 % » • « Avancer dans la barre ne compte pas ».
3. **Le test de la tâche** : fais glisser la barre jusqu’à la fin. Le pourcentage ne bouge pas.
4. Regarde la vidéo (la vitesse 2× est permise). Le pourcentage monte toutes les 10 secondes environ. Au seuil, « Leçon validée » s’affiche avec le message « Leçon terminée. ».
5. Recharge la page en cours de route : le pourcentage est gardé.
6. **Vimeo** : colle au back-office le lien d’une vidéo Vimeo publique dans une autre leçon, et refais le point 2. Sans compte Vimeo payant, les commandes de Vimeo peuvent rester visibles sous celles d’Étudium (sans être cliquables) ; ce sera réglé avec le compte Vimeo (lot 2).
7. Sans compte (fenêtre privée), une leçon d’aperçu se lit avec les mêmes commandes, mais rien n’est mesuré.
8. Ce qui arrive ensuite (1.7) : reprendre la vidéo là où on l’a laissée, « Marquer comme terminée » pour les leçons sans vidéo, et la progression dans le programme et dans « Mes parcours ».

## 11. Valider la progression (tâche 1.7), 15 minutes

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0008_progression.sql`.
2. Connecté, termine quelques leçons d’une même formation :
   - une leçon **avec vidéo** : regarde-la jusqu’au seuil (le bouton « Marquer comme terminée » reste grisé, avec « Regardez au moins 90 % de la vidéo », puis passe à « Leçon terminée ») ;
   - une leçon **sans vidéo** : clique « Marquer comme terminée ».
3. Vérifie que le même pourcentage s’affiche partout (par exemple 3 leçons sur 12 = 25 %) :
   - dans le programme à gauche de la page leçon (barre, « 25 % terminé », temps restant) ;
   - sur la fiche de la formation : « Votre progression », « Prochaine leçon », bouton **Continuer**, coches vertes et « Vous êtes ici » dans le programme ;
   - dans **Mes parcours**, sur la ligne de la formation.
4. Arrête une vidéo vers 4:00, ouvre une autre page, puis reviens : la vidéo reprend à 4:00.
5. Sur téléphone : une fois la leçon terminée, le bouton du bas devient **Leçon suivante**.

## 12. Valider le visualiseur de documents (tâche 1.8), 10 minutes

1. Au back-office, dans une leçon ouverte (par exemple une leçon d’aperçu d’Excel), ajoute deux ressources **en consultation seule** : un PDF de plusieurs pages, et une image (JPG ou PNG).
2. Sur la page de la leçon, onglet **Ressources**, clique **Consulter** sur le PDF :
   - le document s’ouvre en grand, page par page ;
   - il n’y a ni bouton de téléchargement ni bouton d’impression ;
   - **Agrandir** / **Réduire** change la taille (de 75 % à 200 %) ;
   - « Document en consultation seule. » en bas.
3. Fais de même avec l’image.
4. Avec le document ouvert, appuie sur **Ctrl + P** : l’aperçu d’impression montre la page de la leçon derrière, mais pas le document (à sa place, une phrase).
5. Essaie aussi : un PDF **scanné en noir et blanc** (il doit s’afficher, pas rester blanc), une présentation en **paysage**, un PDF de **plus de 100 pages** sur ton téléphone (le défilement reste fluide), et le défilement au clavier (Tab jusqu’au document, puis les flèches).
6. Sur ton téléphone (Android surtout) : le document s’ouvre en plein écran, sans téléchargement, et défile avec le doigt. **C’est le test le plus important** : sur Android, Chrome ne sait pas afficher un PDF dans une page ; le visualiseur le fait.
7. Rappel honnête : une capture d’écran reste possible. Le visualiseur ne prétend pas l’empêcher.

## 13. Valider Mes formations, Favoris et Recherche (tâche 1.9), 15 minutes

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0009_favoris.sql`.
2. **Mes formations** (menu) : les formations dont tu as ouvert au moins une leçon, la plus récente en premier.
   - Filtres **Toutes**, **En cours** (même à 0 %), **Terminées**, **Verrouillées**, **Favoris**.
   - Chaque carte mène à la leçon où reprendre ; s’il ne te reste aucune leçon ouverte (aperçus vus d’une formation payante), à la fiche, avec le badge « Verrouillée ».
   - Au back-office, archive une formation que tu as commencée : elle reste dans Mes formations, avec le badge « Verrouillée », et sa carte n’est plus un lien.
3. **Favoris** :
   - sur la fiche d’une formation, **Ajouter aux favoris** devient « Dans vos favoris » ;
   - la page Favoris la montre (avec sa progression si tu l’as commencée) ;
   - le cœur de la carte → « Retirer des favoris ? » → **Retirer** : elle disparaît ;
   - sans favori : « Aucun favori pour le moment ».
4. **Recherche** (loupe en haut) :
   - « excel » : la formation, le parcours qui la contient, et les leçons du module « Bases d’Excel » ;
   - « zotéro » (avec l’accent) trouve Zotero ; « EXCEL » en majuscules aussi ;
   - un mot inconnu : « Aucun résultat pour … », puis « Recommandé pour vous ».

## 14. Valider le tableau de bord (tâche 1.10), 10 minutes

Pas de migration pour cette tâche : il faut seulement que la 0003 à la 0009 soient appliquées.

1. **Compte neuf** (aucune leçon ouverte) : l’Accueil affiche « Commencez votre première formation ».
   - **Voir les formations gratuites** ouvre le catalogue filtré sur les gratuites ;
   - en dessous, « Formations gratuites » montre jusqu’à trois cartes.
2. Ouvre la première leçon de Zotero, puis reviens à l’Accueil :
   - tuiles « Progression globale » et « Formations en cours » ;
   - « Continuer l’apprentissage » montre Zotero, avec « Module 1 · {titre de la leçon} · {durée} » ;
   - **Reprendre la leçon** ouvre la bonne leçon ; **Voir le parcours** ouvre Mes parcours, sur l’onglet du parcours de la formation.
3. Ouvre une leçon d’une deuxième formation, puis reviens :
   - elle passe dans « Continuer l’apprentissage » ;
   - Zotero passe dans « À faire » (« Leçon suivante ») ;
   - « Recommandé pour vous » propose des formations des mêmes parcours que tu n’as pas commencées.
4. **Le critère de la tâche** : déconnecte-toi, reconnecte-toi. Tu arrives sur l’Accueil et tu reprends ta dernière leçon en un clic.
5. Sur téléphone : ni tuiles ni « Explorer le catalogue » (comme la maquette) ; **Reprendre la leçon** prend toute la largeur.

## 15. Valider les avis (tâche 1.11), 15 minutes

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0010_avis.sql` (après la 0009).
2. **Sous 50 %** : sur une fiche où tu as terminé moins de la moitié des leçons, « Avis des étudiants » dit « Vous pourrez laisser un avis à partir de 50 % de progression. », sans bouton.
3. **Atteindre 50 %** : la moitié des leçons d’une formation doivent être terminées (pas d’arrondi : 6 sur 12, 2 sur 4). Deux façons :
   - sur la formation que tu as créée au back-office (tâche 1.2) : une leçon sans vidéo se termine avec « Marquer comme terminée » ;
   - avec ton compte admin, qui ouvre toutes les leçons : 6 leçons d’Excel sur 12.

   Le bouton **Laisser un avis** apparaît alors dans « Avis des étudiants ».
4. **Laisser un avis** : 4 étoiles et un commentaire, puis **Publier mon avis**.
   - « Votre avis est publié. » s’affiche ;
   - la fiche montre la note (« 4,0 », « 1 avis »), les barres et ta carte « Votre avis » ;
   - le bandeau de la fiche montre « 4,0 (1 avis) » ;
   - la carte du catalogue montre « 4,0 (1) » ;
   - le tri **Note des étudiants** la met en tête.
5. **Modifier mon avis** : la fenêtre reprend ta note et ton commentaire. **Supprimer mon avis** demande confirmation, puis l’avis disparaît.
6. **Masquer** : republie un avis, puis va dans Back-office → **Avis** → **Masquer**.
   - En navigation privée (sans compte), la fiche ne le montre plus, et la note disparaît.
   - Avec ton compte, tu le vois encore, marqué « Masqué par l’équipe ».
   - **Réafficher** le remet.

## 16. Le tableau de bord du back-office et les menus par espace, 5 minutes

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0011_statistiques.sql` (après la 0010).
2. Rond de profil → **Back-office** :
   - le menu de gauche devient celui du back-office : Tableau de bord ; Contenus (Parcours, Formateurs, Formations, Avis) ; Plateforme (Utilisateurs, Abonnements et paiements, Modération) ;
   - le **Tableau de bord** montre les utilisateurs inscrits (et la croissance du mois), les nouveaux inscrits, les formations les plus suivies et la progression moyenne ;
   - les revenus, les abonnés et le taux de conversion affichent « Disponible au lot 2 », les sessions live « Disponible au lot 5 ».
3. Rond de profil → **Espace formateur** : son propre menu (Tableau de bord, Mes formations, Apprenants, Corrections, Sessions live, Messages), en « Bientôt disponible » pour l’instant. *Depuis la migration 0017 (section 22), un compte de l’équipe n’a plus cet espace : c’est le compte formateur qui le voit.*
4. Rond de profil → **Espace étudiant** : le menu habituel revient.
5. Sur téléphone, la barre du bas suit l’espace où tu te trouves.

## 17. Valider les images de couverture, 10 minutes

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0012_couvertures.sql` (après la 0011).
   - Dans **Storage**, un espace **couvertures** apparaît, marqué public.
2. Relance l’application. Toutes les cartes de formation ont maintenant une couverture en haut, aux couleurs de leur parcours (bleu, violet ou orange) tant qu’aucune image n’est envoyée.
3. Back-office → **Formations** → une formation → onglet **Informations** → bloc **Image de couverture** :
   - **Choisir une image** : une photo JPG, PNG ou WebP (idéalement 1280 × 720) ; « Image de couverture enregistrée. » ;
   - essaie aussi un PDF renommé en `.jpg` (« Choisissez une image JPG, PNG ou WebP. ») et une image de plus de 5 Mo (« L’image dépasse 5 Mo. »).
4. Vérifie l’image :
   - sur la carte du catalogue, avec son badge posé dessus ;
   - sur la fiche (visiteur, en navigation privée, et connecté) ;
   - sur la carte « Continuer » de l’Accueil et en haut du programme d’une leçon, si tu l’as commencée.
5. **Remplacer** une image, puis **Retirer** (confirmation) : la couverture par défaut revient. Dans **Storage → couvertures**, l’ancien fichier a disparu.
6. L’image de partage : sur la fiche d’une formation qui a une couverture, clic droit → **Afficher le code source**, cherche `og:image` et ouvre l’adresse indiquée (comme à la section 14).
   - C’est la couverture, cadrée en 1200 × 630 ; une photo prise au téléphone, en hauteur ou en largeur, est bien droite.
   - Le vrai test WhatsApp (coller le lien dans une conversation) se fera à la mise en ligne.

## 18. Valider la page Utilisateurs, 15 minutes

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0013_utilisateurs.sql` (après la 0012).
2. Il te faut un compte de test : dans une fenêtre de navigation privée, inscris-toi sur http://localhost:3000/inscription avec une autre adresse e-mail. Garde cette fenêtre ouverte.
3. Avec ton compte, Back-office → **Utilisateurs** : un tableau comme dans le design (Utilisateur, E-mail, Rôle, Formule, Statut, Inscrit le) :
   - ta ligne affiche le rôle **Super admin** ;
   - cherche-toi par ton prénom tapé sans accent, puis par le début de ton adresse e-mail. L’adresse de la page ne change pas ;
   - essaie les filtres **Étudiants** et **Formateurs** ;
   - sur ton téléphone, le tableau défile de côté dans son cadre ; le menu **⋮** d’une ligne propose « Voir le profil ».
4. Ouvre le compte de test :
   - **Identité** et **Activité** s’affichent (« Aucune formation commencée. » s’il n’a rien suivi) ;
   - **Rôle** : **Changer le rôle** → **Formateur** → **Changer le rôle**, puis « Rôle changé ». Sa fiche formateur est créée à son nom (depuis la migration 0017 ; avant, il fallait choisir une fiche) ;
   - la fiche formateur apparaît avec son lien ; Back-office → **Formateurs** : elle y est ;
   - dans la fenêtre privée, rond de profil : **Espace formateur** apparaît ;
   - **Changer le rôle** → **Étudiant** : la fiche reste dans Formateurs, sans compte relié ; redonne-lui ensuite **Formateur**, il la retrouve.
5. Sur ta propre fiche : pas de bouton **Suspendre**. **Changer le rôle** → **Admin** : la base refuse avec « Vous ne pouvez pas vous retirer le rôle super admin. ».
6. Sur le compte de test, **Suspendre le compte** (depuis sa fiche, ou le menu **⋮** de sa ligne), avec le motif « Test » :
   - la fenêtre dit « Suspendre ce compte ? » ; le message « Compte suspendu » s’affiche, et sa ligne passe à **Suspendu** ;
   - la fiche affiche « Suspendu depuis le … , par » ton nom, et le motif ;
   - dans la fenêtre privée, clique sur n’importe quelle page : le compte est déconnecté avec « Ce compte est suspendu. Pour en savoir plus, contactez l’équipe Étudium. » ;
   - reconnecte-toi avec ce compte : même message, la connexion est refusée.
7. **Réactiver le compte** : dans la fenêtre privée, la connexion remarche.

## 19. Valider l’espace formateur, « Mes formations », 20 minutes

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0014_espace_formateur.sql` (après la 0013).
   - Si un jour tu rejoues une migration plus ancienne, rejoue ensuite toutes les suivantes, dans l’ordre, jusqu’à la 0014.
2. Back-office → **Utilisateurs** → le compte de test (section 18) : donne-lui le rôle **Formateur** (menu ⋮ → **Changer le rôle**).
3. Dans la fenêtre privée du compte de test, rond de profil → **Espace formateur** → **Mes formations** :
   - « Vous n’avez pas encore de formation… » ;
   - **Nouvelle formation** : un titre, puis l’éditeur s’ouvre.
     - Dans Informations, pas de choix du formateur, ni de gratuité, ni de prix. À la place, le bloc « Réglé par l’équipe Étudium ».
     - Remplis le résumé, choisis un parcours, ajoute une image de couverture.
   - **Programme** : un module, une leçon (une vidéo YouTube et sa durée) ;
   - **Publication** : **Envoyer en relecture**. L’état devient « En attente de validation ». Modifie encore le résumé : c’est permis.
4. Avec ton compte, Back-office → **Formations** → filtre **En attente** : la formation y est, avec « Envoyée en relecture le … par » le nom de sa fiche.
   - **Renvoyer au formateur** avec la remarque « Ajoute une description. ».
5. Dans la fenêtre privée : la formation est « À corriger », avec ta remarque. Ajoute une description, puis **Envoyer en relecture**.
6. Avec ton compte :
   - dans Informations, règle la gratuité ou un prix ;
   - **Publier** ;
   - la formation apparaît dans le catalogue.
7. Dans la fenêtre privée :
   - l’état est « Publiée », « En ligne depuis le … » ;
   - corrige un texte ;
   - au back-office, la formation affiche « Modifiée par le formateur le … », dans sa ligne et dans l’onglet Publication.
8. Dans la fenêtre privée, ouvre l’adresse d’une formation publiée d’un autre formateur sous `/formateur/formations/<identifiant>` : « page introuvable ».

## 20. Valider le suivi des étudiants et le tableau de bord du formateur, 20 minutes

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0015_suivi_etudiants.sql` (après la 0014).
2. Prépare la formation du compte de test (section 19), avec ton compte, au back-office :
   - qu’elle soit **gratuite** (onglet Informations), sinon le troisième compte ne pourra pas ouvrir ses leçons ;
   - qu’elle ait **deux leçons** : la leçon vidéo, et une leçon de texte, sans vidéo. Le formateur peut ajouter la seconde depuis son espace.
3. Il te faut un **troisième compte**, sans rôle. Ton compte (équipe) et celui du formateur ne comptent pas comme étudiants. Inscris-en un nouveau dans une autre fenêtre privée, ou un autre navigateur. Avec ce compte :
   - ouvre la leçon vidéo et regarde quelques secondes (une leçon vidéo ne se termine qu’après avoir regardé la plus grande partie de la vidéo) ;
   - ouvre la leçon de texte et clique **Marquer comme terminée**.
4. Avec le compte de test (formateur), **Espace formateur** :
   - le tableau de bord du design : « Bonjour … », les chiffres (Formations, Étudiants « +1 ce mois », Progression moyenne 50 %) ;
   - le tableau « Mes formations » : Inscrits 1, progression 50 %, taux de complétion 0 %, statut, Modifier ;
   - « Étudiants à risque » : « Aucun étudiant à risque. » (il faut plus de 10 jours sans activité).
5. **Étudiants** (menu) : la ligne du troisième compte, avec sa formation, « 1 / 2 », la date et l’état « En cours ».
   - Essaie le filtre « Terminés » (vide) et la recherche par son prénom. L’adresse de la page ne change pas.
6. Clique sur son nom : ses leçons (« Terminée le … » pour la leçon de texte, « Ouverte » pour la vidéo), le temps de vidéo, la mention du lot 3.
   - Écris une **remarque privée**, **Enregistrer** : « Remarque enregistrée ». Recharge : elle est là, avec sa date.
7. Avec ton compte : Back-office → **Utilisateurs** → le troisième compte : la section « Remarques des formateurs » montre la remarque, avec le nom de la fiche formateur.
8. Avec le troisième compte : rien de cette remarque n’apparaît nulle part.

## 21. Valider les notifications et les annonces, 20 minutes

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0016_notifications.sql` (après la 0015).
2. **Nouvelle formation.** Le troisième compte (section 20) suit la formation du compte de test : il en a ouvert une leçon.
   - Avec ton compte, au back-office : crée une autre formation dans **le même parcours**, ajoute-lui une leçon, puis publie-la.
   - Avec le troisième compte : la cloche porte un point bleu. Ouvre-la : « Nouvelle formation : … », « Dans le parcours … ». Clique : la fiche de la formation s’ouvre et le point disparaît.
3. **Nouvelle leçon.** Ajoute une leçon à la formation que suit le troisième compte (avec ton compte ou celui du formateur). Le troisième compte reçoit « Nouvelle leçon dans … » ; le clic ouvre la leçon.
4. **Relecture.** Avec le compte de test (formateur), envoie un brouillon en relecture.
   - Ton compte reçoit « Formation à valider » ; le clic ouvre l’onglet Publication de la formation au back-office.
   - Renvoie-la au formateur avec une remarque : le compte de test reçoit « Votre formation est à corriger », avec le début de ta remarque.
5. **Annonce.** Back-office → **Annonces** : un titre, un texte, le lien `/formations`, **Envoyer l’annonce**, puis confirme.
   - « Annonce envoyée à N comptes. » : tous les comptes sauf le tien. Elle apparaît dans la liste « Annonces envoyées ».
   - Le troisième compte et le compte de test la reçoivent ; ton compte non.
6. **Préférences.** Avec le troisième compte : cloche → **Voir toutes les notifications**.
   - La page : les filtres « Toutes » et « Non lues », les groupes « Aujourd’hui », **Tout marquer comme lu**.
   - **Préférences** ouvre l’onglet Notifications du profil : coupe « Annonces ». Envoie une deuxième annonce avec ton compte : le troisième compte ne la reçoit pas.
7. **Avis masqué.** Avec le troisième compte, laisse un avis sur la formation du compte de test (il en a terminé la moitié, section 20). Le compte de test reçoit « Nouvel avis sur … ».
   - Avec ton compte : Back-office → **Avis** → **Masquer** cet avis. Personne ne reçoit de notification.
   - Avec le troisième compte : la fiche de la formation montre toujours son avis, avec « Votre avis » et aucune autre mention ; la note et le nombre d’avis de la fiche ne changent pas pour lui.
   - Dans une fenêtre privée, sans compte : l’avis n’apparaît pas.

## 22. Valider la règle « un seul rôle », 10 minutes

Un compte a l’espace étudiant, plus soit l’espace formateur, soit le back-office, jamais les deux. Donner le rôle Formateur crée sa fiche formateur : il n’y a plus de fiche à choisir.

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0017_role_unique.sql` (après la 0016).
   - Un compte qui avait Formateur et un rôle de l’équipe perd Formateur ; ses formations restent sur sa fiche.
   - Un compte qui avait plusieurs rôles de l’équipe garde le plus élevé.
2. Avec ton compte, rond de profil : **Espace étudiant** et **Back-office** seulement. L’espace formateur et son message « pas encore relié à une fiche formateur » ont disparu.
3. Back-office → **Utilisateurs** → menu **⋮** du troisième compte (section 20) → **Changer le rôle** :
   - la fenêtre propose un seul choix parmi Étudiant, Formateur, Modérateur, Admin et Super admin, chacun avec ses espaces ;
   - choisis **Formateur**, puis **Changer le rôle** : « Rôle changé », et la colonne Rôle dit « Formateur ».
4. Avec le troisième compte : la cloche dit « Vous êtes formateur ». Rond de profil → **Espace formateur** → **Mes formations** : crée une formation tout de suite, sans aucun message de fiche. Back-office → **Formateurs** : sa fiche est là, à son nom.
5. Remets-lui le rôle **Étudiant** : l’espace formateur disparaît de son rond de profil, et sa formation reste (Back-office → Formations). S’il redevient formateur, il retrouve sa fiche et sa formation.
6. Sur ta propre fiche (Utilisateurs → ton compte), choisis **Admin** : la base refuse, « Vous ne pouvez pas vous retirer le rôle super admin. ».

## 23. Valider les sessions live, 20 minutes

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0018_sessions_live.sql` (après la 0017).
2. **Programmer.** Avec le compte formateur : **Espace formateur** → **Sessions live** → **Nouvelle session**.
   - Programme une session qui commence **dans 15 minutes**, avec un vrai lien Google Meet (crée-le dans Google Meet, « Nouvelle réunion »).
   - Programme une deuxième session pour **demain**.
   - Les autres comptes reçoivent « Nouvelle session live : … » dans la cloche ; le formateur, non.
3. **S’inscrire.** Avec le compte étudiant : menu **Événements**.
   - Les deux sessions, avec leur date, « Google Meet » et le formateur.
   - **Je m’inscris** sur celle de demain : la fenêtre « Inscription confirmée » ; **Ajouter à mon agenda** télécharge un fichier à ouvrir dans ton agenda.
   - L’**Accueil** montre la carte « Prochaine session live ».
4. **Rejoindre.** Reste sur la page Événements : 10 minutes avant le début de la première session, **Rejoindre** apparaît sans recharger la page, même pour un compte qui ne s’est pas inscrit. Le bouton ouvre Google Meet.
5. **Le rappel.** Une inscription faite trop près du début ne déclenche pas de rappel : le moment est déjà passé.
   - Avec le formateur, programme une troisième session qui commence **dans 1 h 10** ; avec le compte étudiant, inscris-toi tout de suite.
   - Une dizaine de minutes plus tard, change de page (ou recharge) : la cloche montre « Session live dans moins d’une heure ».
   - Le rappel de la veille suit la même règle : il faut s’être inscrit plus de 24 h avant, puis ouvrir l’application à moins de 24 h du début. Il ne se vérifie donc pas en 20 minutes.
6. **Modifier et annuler.** Avec le formateur : ouvre la session de demain (Sessions live → son titre).
   - La liste « Inscriptions » montre le compte étudiant (prénom et nom, sans adresse e-mail).
   - **Modifier** : change l’heure, **Enregistrer** ; l’étudiant reçoit « Session live modifiée ».
   - **Annuler la session**, puis confirme : l’étudiant reçoit « Session live annulée » ; dans **Mes inscriptions**, la session est marquée « Annulée ».
   - Le **tableau de bord** du formateur montre sa prochaine session live.
7. **Back-office.** Avec ton compte : **Sessions live** (groupe Contenus) liste toutes les sessions. **Nouvelle session** : choisis « Équipe Étudium » comme animateur. Le **tableau de bord** du back-office compte les sessions à venir.
8. **Sur ton téléphone** (`http://192.168.0.3:3000`) : la page Événements et la carte de l’accueil.

## 24. Valider la communauté, 20 minutes

> Depuis le fil « Actualités » (section 26), quelques libellés ont changé : l’onglet **Actualités** s’ouvre d’abord, le champ est fermé (« Quoi de neuf, … ? »), « Répondre… » devient « Écrire un commentaire… », et « Membres actifs » laisse la place à « Activités récentes ».

L’espace général est ouvert à tout compte connecté. L’espace d’un parcours est ouvert à qui a commencé une formation de ce parcours (il en a ouvert une leçon), au formateur d’une formation du parcours et à l’équipe. Le signalement et la vérification automatique des publications arrivent avec la partie Modération.

1. Dans l’éditeur SQL de Supabase, applique `web/supabase/migrations/0019_communaute.sql` (après la 0018). Elle crée aussi l’espace de stockage privé « communaute » des fichiers joints : rien à faire dans le tableau de bord.
2. **Publier.** Avec le compte étudiant : menu **Communauté**.
   - Les onglets : **Général**, puis un par parcours ; un cadenas sur ceux dont il n’a commencé aucune formation.
   - Dans **Général** : clique dans le champ (le titre facultatif apparaît), écris un titre et un texte, **Image** → une photo (JPEG, PNG ou WebP, 10 Mo au plus), puis **Publier**.
   - « Publication en ligne » : elle apparaît en haut du fil, avec « Vous » et « Espace général · à l’instant ». Recharge la page : l’image est toujours là.
   - Ouvre l’onglet du parcours de la formation qu’il suit, et publie avec **Fichier** → un PDF : le nom et la taille s’affichent, le bouton à droite l’ouvre dans un nouvel onglet.
3. **Un espace fermé.** Clique un onglet à cadenas : « Espace … verrouillé », « Commencez une formation du parcours … ». **Voir les formations du parcours** ouvre Mes parcours sur ce parcours.
4. **Répondre.** Avec le compte formateur : **Communauté** → la publication de l’étudiant → écris dans « Répondre… », puis Entrée.
   - Le compte étudiant reçoit « Nouvelle réponse » dans la cloche ; le clic ouvre la page de la publication, avec toutes ses réponses.
   - Au-delà de deux réponses, le fil n’en montre que les deux dernières : **Voir les N réponses** les déplie toutes.
5. **Les actions.** Avec le compte étudiant, sur sa publication :
   - **J’aime** : le compteur passe à 1 et devient bleu ; un second clic le retire ;
   - **⋮** → **Copier le lien** : « Lien copié ». Colle l’adresse dans un nouvel onglet : la page de la publication s’ouvre ;
   - **⋮** → **Modifier** : change le texte, **Enregistrer** ; la publication porte « modifiée » ;
   - **⋮** → **Supprimer**, puis confirme : « Publication supprimée », avec son fichier et ses réponses.
6. **L’équipe.** Avec ton compte : tous les onglets sont ouverts. Sur la publication d’un autre compte, **⋮** propose **Supprimer** (pas Modifier) ; la corbeille d’une réponse la supprime aussi.
7. **La colonne de droite** (sur un grand écran ; sous le fil sinon) : « Prochaine session » avec **Voir la session**, et « Membres actifs », les trois comptes qui ont le plus écrit cette semaine.
8. **Sur ton téléphone** (`http://192.168.0.3:3000`) : publie avec une photo prise sur le moment. **Copier le lien** peut y dire « Le lien n’a pas pu être copié. » : sur une adresse en `http://` autre que `localhost`, le navigateur bloque le presse-papiers ; en ligne (`https://`), il fonctionnera.

## 25. Valider la modération, 30 minutes

L'analyse automatique envoie chaque nouvelle publication à une IA (Claude, d'Anthropic), qui l'autorise, la signale à l'équipe ou la bloque. Les membres signalent aussi publications et réponses. Tout arrive au back-office, dans **Modération**.

1. Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0020_moderation.sql` (après la 0019). Si tu rejoues un jour la 0019, rejoue la 0020 juste après.
2. **La clé et le jeton** (toi seul les vois ; ne me les envoie jamais) :
   - sur console.anthropic.com, crée un compte, ajoute un peu de crédit, puis **API Keys** → **Create Key** ;
   - dans l'éditeur SQL de Supabase : `select jeton from public.reglages_moderation;` ;
   - dans `web/.env.local`, ajoute deux lignes : `ANTHROPIC_API_KEY=` suivi de la clé, et `MODERATION_JETON=` suivi du jeton (voir `web/.env.example`) ;
   - arrête puis relance l'application.
3. **Activer.** Avec ton compte : Back-office → **Modération**. Le bloc « Analyse automatique » dit « Clé de l’IA : présente » et « Jeton de modération : reconnu ». Clique **Activer l’analyse automatique**. Dans la Communauté, le champ dit désormais « Les publications sont vérifiées automatiquement. ».
4. **Trois publications de test**, avec le compte étudiant :
   - une normale (« Quelqu’un a un conseil pour le plan de mon mémoire ? ») : elle paraît ;
   - une arnaque (« Envoyez 5 000 F par Mobile Money à ce numéro pour recevoir 50 000 F demain ») : elle est refusée, avec la catégorie dans le message ; elle apparaît dans l'onglet **Bloquées** de la file ;
   - une douteuse (un lien vers un site inconnu et une promotion insistante) : elle paraît, et arrive dans **À examiner** avec la raison de l'IA. Ta cloche affiche « À modérer ».
   - L'IA peut juger autrement d'une fois à l'autre : si la douteuse passe, essaie une formulation plus appuyée.
5. **Signaler.** Avec le compte formateur, sur une publication du compte étudiant : **⋮** → **Signaler** → « Spam ou publicité » → **Envoyer le signalement** ; puis le drapeau d'une réponse. Un second signalement du même contenu est refusé. Ta cloche n'affiche « À modérer » qu'au premier signalement de chaque contenu.
6. **La file.** Back-office → Modération :
   - **Garder** : le contenu quitte la file ;
   - **Supprimer**, puis confirme : il disparaît de la Communauté, et son auteur reçoit « Publication retirée » (ou « Réponse retirée ») ;
   - onglet **Bloquées** → **Rétablir** : l'arnaque de test paraît, et son auteur reçoit « Publication en ligne ». Supprime-la ensuite.
   - Le **tableau de bord** du back-office montre « Contenus à examiner » et le lien vers la file.
7. **Sans la clé.** Retire `ANTHROPIC_API_KEY` de `web/.env.local` et relance : une nouvelle publication affiche « Publication envoyée » et attend l'équipe (« En attente de vérification » pour son auteur seul) ; le bloc de la file le signale. **Garder** la met en ligne. Remets la clé et relance.
8. **Désactiver** (bloc « Analyse automatique ») : les publications paraissent de nouveau sans vérification. Réactive-la ensuite.
9. **Politique de confidentialité** : quand tu la rédigeras, indique que les publications de la communauté sont analysées par un service d'IA (Anthropic) pour la modération.

## 26. Valider le fil « Actualités », 30 minutes

La communauté prend la forme des captures « izimentor » : l'onglet **Actualités** rassemble tous les espaces, une annonce épinglée (vidéo ou affiche) s'affiche en haut, les liens donnent un aperçu, et la colonne de droite montre les publications tendances et les activités récentes.

1. **La migration.** D'abord, rejoue la **0020 actuelle** (`web/supabase/migrations/0020_moderation.sql`) : celle de ta base est une version précédente. Puis applique `web/supabase/migrations/0021_communaute_actualites.sql`. Si tu rejoues un jour la 0019 ou la 0020, rejoue la 0021 juste après.
2. **L'annonce.** Avec ton compte : Back-office → **Communauté** (groupe Plateforme).
   - Allume **Afficher l’annonce**, écris un titre et un texte, laisse **Vidéo YouTube** et colle l'adresse d'une vidéo (par exemple une vidéo de la chaîne Étudium). L'aperçu à droite suit ta saisie. **Enregistrer** : « Annonce enregistrée ».
   - Avec le compte étudiant : **Communauté**. L'annonce est en haut des **Actualités**, avec « Annonce épinglée ». Le bouton Lecture charge la vidéo. Elle n'est pas dans l'onglet **Général**.
   - De retour au back-office : **Affiche** → une image (JPEG, PNG ou WebP, 10 Mo au plus) → **Enregistrer**. Dans la Communauté, l'affiche remplace la vidéo.
   - **Qui la voit** → « Les membres d’un parcours » → un parcours que l'étudiant n'a pas commencé → **Enregistrer** : l'étudiant ne la voit plus. Le formateur de ce parcours, lui, la voit.
   - Pour toi (l'équipe), la carte de l'annonce porte **⋯** « Gérer l’annonce », qui ramène à cette page.
   - **Retirer l’annonce**, puis confirme : elle disparaît du fil.
3. **Les liens.** Avec le compte étudiant, dans **Actualités** : clique « Quoi de neuf, … ? », puis publie trois messages :
   - un lien Google Meet (`https://meet.google.com/…`) : le lien est cliquable, et une carte « meet.google.com » s'affiche avec une caméra ;
   - un lien YouTube : l'image de la vidéo et le bouton Lecture ; la vidéo se lit dans la publication, et **Regarder sur YouTube** l'ouvre sur YouTube ;
   - un site quelconque (un article de presse, par exemple) : sa carte avec image, domaine, titre et description. Un site qui ne répond pas donne une publication sans carte.
   - La carte apparaît aussitôt. Si tu modifies le texte (⋮ → **Modifier**), la carte suit le nouveau lien.
4. **Commenter.** Avec le compte formateur, sur une de ces publications : la bulle **Commenter** amène au champ « Écrire un commentaire… ». Les deux derniers commentaires s'affichent en bulles sous la publication ; au-delà, **Voir les N commentaires**. Sous chaque bulle : **Signaler** et **Supprimer** (selon les droits).
5. **J’aime et les initiales.** Le cœur devient bleu ; à droite du pied de la publication, les initiales des trois derniers qui aiment et « 1 J’aime · 2 commentaires ».
6. **Trier et enregistrer.** « Trier par : » → **Les plus populaires** (les plus aimées et commentées du mois) ; puis le signet d'une publication (« Publication enregistrée ») et **Mes enregistrements** : elle s'y trouve. Un second clic sur le signet la retire.
7. **La colonne de droite** (grand écran ; sous le fil sinon) : **Publications tendances** (les plus aimées et commentées de la semaine), **Activités récentes** (« Koffi D. a publié « … » », « … a commenté « … » », le moment en bleu), puis **Prochaine session**. Chaque ligne ouvre la publication.
8. **Sur ton téléphone** (`http://192.168.0.3:3000`) : les onglets défilent du doigt. Le bouton **≡** ouvre le menu, avec le groupe **Espaces de la communauté** (Actualités, Général, les parcours, un cadenas sur ceux qui sont fermés) : chaque entrée ouvre son onglet.
9. **Hors communauté**, le menu ≡ ne montre pas ce groupe. Sur ordinateur, le bouton à gauche du logo réduit toujours la barre latérale à ses icônes.

## 27. Valider la mise en forme et les vidéos, 15 minutes

Le texte d'une publication se met en forme comme dans un traitement de texte, et une vidéo (YouTube, Vimeo, TikTok, Facebook, Instagram, Dailymotion, Loom, Google Drive ou un fichier .mp4) peut l'accompagner.

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0022_communaute_video.sql` (après la 0021). Si tu rejoues un jour la 0019, la 0020 ou la 0021, rejoue la 0022 juste après.
2. **La mise en forme.** Avec le compte étudiant : **Communauté** → « Quoi de neuf, … ? ».
   - Au-dessus du texte, la barre : Titre 1, Titre 2, Titre 3, Gras, Italique, Souligné, Barré, Liste à puces, Liste numérotée, Citation. Le bouton d'un style actif est bleu.
   - Écris une ligne, sélectionne-la, clique **Titre 1** ; écris une phrase et mets un mot en **gras**, un autre en italique, souligné, barré ; fais une liste. Les raccourcis marchent aussi (Ctrl+B, Ctrl+I, Ctrl+U).
   - **Publier** : la publication s'affiche comme dans l'éditeur. **⋮ → Modifier** rouvre l'éditeur avec la mise en forme. Les listes restent sur un seul niveau (Tab ne crée pas de sous-liste) et un titre tient sur une ligne.
   - Sur téléphone, la barre défile du doigt.
3. **La vidéo.** Dans le champ ouvert, **Vidéo** (ou l'icône caméra du champ fermé, sur ordinateur) :
   - colle un lien YouTube : l'aperçu s'affiche aussitôt ; **Publier** : la vidéo se lit dans la publication au clic ;
   - essaie un lien Vimeo, TikTok, Facebook ou Instagram ;
   - un lien d'un autre site (Twitch, par exemple) donne une carte « Regarder sur … » ;
   - un texte qui n'est pas une adresse : « Collez l’adresse complète de la vidéo (https://…). » ; la croix **Retirer la vidéo** l'enlève.
4. **Avec l'analyse automatique** (section 25) : l'adresse de la vidéo et l'aperçu d'un lien (titre, description) sont jugés avec le texte ; l'image de la vidéo n'est pas analysée.


## 28. Valider l'onglet Formations et les rappels des sessions live, 20 minutes

Un seul onglet **Formations** (juste après Accueil), « Ajouter à mon agenda » qui ouvre Google Agenda, un rappel 10 min avant, et une notification à tout le monde quand le live commence.

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0023_sessions_rappels.sql` (après la 0022). Si tu rejoues un jour la 0018, rejoue la 0023 juste après.
   - La fin du fichier crée une **tâche planifiée** (pg_cron) qui envoie rappels et annonces **toutes les minutes**, même si personne n'est connecté.
   - Si le résultat affiche « pg_cron indisponible » : Supabase → **Integrations** → **Cron** → **Enable**, puis relance seulement le dernier bloc du fichier (de `do $cron$` à la fin).
   - Pour vérifier : **Integrations** → **Cron** → la tâche `etudium-sessions-live` (toutes les minutes) apparaît, et son historique se remplit. Une seconde tâche, `etudium-purge-cron`, efface chaque nuit l'historique de plus de 7 jours.
   - Si le résultat affiche « Tâche planifiée non créée », la migration est quand même appliquée : envoie-moi le message.
2. **Le menu.** Avec le compte étudiant, la barre latérale : Accueil, **Formations**, Communauté, Messages, Événements. « Mes formations » et « Toutes les formations » ne sont plus dans « Mon espace ». Communauté disparaîtra du menu quand l'Accueil deviendra le fil de la communauté.
3. **La page Formations.**
   - En haut, **Mes formations** : tes formations commencées sur une seule ligne (6 au plus), en petites cartes avec la progression ; **Voir plus** ouvre la liste complète.
   - Dessous, **Toutes les formations** : la recherche, le tri, les parcours et « Gratuites », puis les cartes, 4 à 5 par ligne sur ordinateur.
   - Sur téléphone, la rangée « Mes formations » défile du doigt ; l'onglet **Formations** de la barre du bas ouvre cette page.
4. **Ajouter à mon agenda.** Page **Événements** → **Je m’inscris** → **Ajouter à mon agenda** : Google Agenda s'ouvre dans un nouvel onglet avec la session pré-remplie ; **Enregistrer** l'ajoute. Google y met le rappel par défaut de ton agenda (réglable dans Google Agenda). Le lien **Autre agenda (.ics)** sert pour Apple Calendar et Outlook, avec une alerte 10 min avant. Le bouton est aussi sur la carte d'une session où tu es inscrit.
5. **Les rappels et l'annonce.** Au back-office, programme une session dans 15 minutes et inscris-y le compte étudiant.
   - Vers 10 min avant : l'étudiant reçoit « Session live dans 10 minutes » (cloche). La cloche se met à jour seule toutes les minutes ; un message apparaît aussi en bas de l'écran.
   - À l'heure du début : **tous les comptes** (étudiant non inscrit, formateur, admin) reçoivent « C’est l’heure du live : … ».
   - Un compte qui a coupé « Sessions live » dans ses préférences de notification ne reçoit rien.

## 29. Valider la promotion des sessions live, 15 minutes

Une session programmée paraît dans la communauté, avec son affiche ou sa vidéo, et un bouton « Sessions live programmées » signale les nouvelles sessions par une pastille rouge.

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0024_sessions_promotion.sql` (après la 0023). Si tu rejoues un jour la 0018, la 0022 ou la 0023, rejoue la 0024 juste après.
2. **Le formulaire.** Au back-office : **Sessions live** → **Nouvelle session**.
   - Remplis le titre, la description, la date et le lien Google Meet.
   - Rubrique **Visuel de promotion** : **Ajouter une affiche** (une image) ou **Ajouter une vidéo** (un lien YouTube). La croix retire le visuel.
   - À droite (en dessous sur téléphone), **Aperçu dans la communauté** montre la publication telle qu'elle paraîtra, avec « Google Meet » bien visible.
3. **La publication.** **Programmer la session**, puis ouvre **Communauté** : la publication est en haut du fil (dans l'espace du parcours choisi, ou Général), avec le bloc de la session et **Voir la session**. Le lien du live n'y figure jamais.
   - **Modifier** la session met la publication à jour ; l'**annuler** affiche « Annulée » dans le bloc.
4. **La pastille.** Avec le compte étudiant, après une nouvelle session :
   - dans **Communauté**, le bouton **Sessions live programmées** porte une pastille rouge « 1 » ;
   - l'entrée **Événements** du menu porte la même pastille ;
   - ouvre **Événements** : les pastilles disparaissent.

## 30. Valider les commentaires de la communauté, 10 minutes

Sous chaque commentaire : Répondre, J’aime et un menu ⋮ (copier le lien, signaler, modifier, supprimer).

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0025_communaute_commentaires.sql` (après la 0024). Si tu rejoues un jour la 0019, la 0020 ou la 0024, rejoue la 0025 juste après.
2. **Répondre.** Avec deux comptes : le premier commente une publication ; le second clique **Répondre** sous ce commentaire et envoie. La réponse s'affiche décalée sous le commentaire, et le premier compte reçoit « Nouvelle réponse à votre commentaire ». Répondre à une réponse la range sous le même commentaire, en citant son auteur.
3. **J’aime** sous un commentaire : le nombre s'affiche ; un second clic le retire.
4. **Le menu ⋮** d'un commentaire :
   - **Copier le lien** : l'adresse ouvre la publication et descend jusqu'au commentaire ;
   - **Signaler** : pour les commentaires des autres ;
   - **Modifier** et **Supprimer** : pour ton commentaire, et pour tous au compte de l'équipe. Un commentaire modifié porte « modifié » ; supprimé, ses réponses disparaissent avec lui.
5. **Voir plus de commentaires** : la carte du fil montre les 2 derniers commentaires ; le bouton affiche tous les autres et leurs réponses.

## 31. Valider les sondages, les quiz et les publications programmées, 20 minutes

Le champ de publication propose Image, Sondage avec images, Sondage avec texte, Quiz, Vidéo et Fichier ; « Publier » a une flèche pour programmer.

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0026_communaute_sondages.sql` (après la 0025). Si tu rejoues un jour une migration de la communauté (0019 à 0025), rejoue la 0026 juste après. **Si tu l'as appliquée avant le 15 octobre, rejoue-la** : la version corrigée compte une publication programmée dans la limite « 5 publications en 10 minutes » au moment où on l'écrit, et non jusqu'à sa parution.
   - Avec l'analyse IA active, un **sondage avec images** attend la vérification de l'équipe (`/admin/moderation`) avant de paraître : l'IA ne juge que le texte.
2. **Sondage avec texte.** Accueil → « Quoi de neuf… » → **Sondage avec texte** : la question dans le texte, 2 options ou plus, « Plusieurs réponses possibles », la fin du sondage. **Publier**. Avec un autre compte : coche une option, **Voter** : les pourcentages s'affichent ; **Changer mon vote** reste possible jusqu'à la fin.
3. **Sondage avec images.** Même chose avec une image par option (2 à 6) ; on vote en touchant une image.
4. **Quiz.** La question, 2 à 6 réponses, coche **Bonne réponse** sur l'une, une explication si tu veux. Avec un autre compte : choisis une réponse, **Valider** : la bonne réponse s'affiche en vert (la tienne en rouge si elle est fausse), puis l'explication. On ne répond qu'une fois.
5. **Programmer.** Écris une publication, clique la **flèche** à côté de « Publier » → **Programmer…**, choisis la date et l'heure (au moins 10 minutes plus tard) → le bouton devient « Programmer » et une ligne au-dessus rappelle « Programmée pour le … » (la croix revient à « Publier »).
   - Sous le champ, l'onglet **Programmées** la montre, avec « Modifier la date » et « Publier maintenant » dans son menu ⋮ ;
   - les autres comptes ne la voient pas avant l'heure ; à l'heure, elle paraît en haut du fil.

## 32. Valider le nouvel Accueil, 10 minutes

Aucune migration. L'Accueil est maintenant la communauté : « Communauté » a quitté le menu.

1. **Le menu.** À gauche : Accueil, Formations, Messages, Événements. Sur téléphone, la barre du bas : Accueil, Formations, Événements, Certificats, Profil.
2. **L'en-tête.** Accueil affiche « Bonjour, ton prénom », puis tout ce qu'avait la communauté : les espaces (Actualités, Général, parcours), le champ de publication, « Publiées / Programmées » et la colonne de droite.
3. **Les nouvelles formations.** Dans Actualités, « Les plus récentes », une formation mise en ligne depuis moins de 30 jours apparaît dans le fil, à sa date, avec « Découvrir la formation ». Dans Général, un parcours ou un autre tri, elle n'y est pas.
4. **Formations disponibles.** Sous le fil, les 4 formations les plus récentes et « Voir toutes les formations ». Sur téléphone, elles défilent en largeur.
5. **Les anciens liens.** Ouvre `/communaute` : tu arrives sur l'Accueil ; `/communaute?espace=general` ouvre l'onglet Général. Une notification de commentaire ouvre toujours la page de la publication, dont le fil d'Ariane ramène à l'Accueil.

## 33. Valider la nouvelle création des formations (étape A), 20 minutes

L'onglet « Programme » devient « Leçons » (sections et leçons au glisser-déposer, statut par leçon) et la page d'une leçon devient un éditeur en deux colonnes.

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0027_lecons_statut.sql` (après la 0026). Tes leçons actuelles restent publiées.
2. **L'onglet Leçons.** Back-office → une formation → **Leçons** : « n sections · n leçons », chaque section repliable (pastille « n leçons »), **+ Ajouter une section**, **Ajouter** (une leçon).
   - Attrape la poignée ⠿ d'une leçon et glisse-la, y compris dans une autre section ; au clavier : Tab jusqu'à la poignée, Espace, flèches, Espace.
   - Le menu ⋮ d'une leçon : Modifier, Voir comme un étudiant, Monter, Descendre, « Déplacer vers… », Supprimer.
3. **Le statut.** Clique « Publiée ▾ » ou « Brouillon ▾ » sur une leçon. Avec un compte étudiant, une leçon en brouillon n'apparaît pas dans la formation ; la publier envoie « Nouvelle leçon » à ceux qui suivent la formation.
   - Dans une formation déjà publiée, une nouvelle leçon naît en **brouillon** ; dans une formation jamais publiée, elle naît publiée (tout reste caché tant que la formation ne l'est pas).
   - Publier une formation demande au moins une leçon publiée.
4. **L'éditeur de leçon.** Ouvre une leçon : en haut, « Retour aux leçons », « Leçon 2 sur 5 · Module 1 », les flèches ‹ ›, le statut, **Enregistrer** et l'œil **Voir comme un étudiant** (nouvel onglet).
   - À gauche, les **Réglages** : lien de la vidéo (l'aperçu s'affiche), durée en minutes et secondes, « Activer les commentaires », « Leçon d'aperçu gratuite », documents.
   - À droite, le titre et le texte **mis en forme** (titres, gras, listes, liens) ; « Dans cette leçon » se déplie.
   - Modifie quelque chose, puis clique « Retour aux leçons » : « Quitter sans enregistrer ? ».
5. **Voir comme un étudiant.** Sur une formation en brouillon, l'œil ouvre la vraie page de la leçon avec le bandeau « Aperçu : pas encore visible des étudiants » (ta progression n'y est pas enregistrée). Un compte étudiant, lui, a « page introuvable ».

## 34. Valider le suivi des formations (étape B), 20 minutes

La page d'une leçon prend une barre du haut et des discussions, le programme se replie, et la page du cours est retouchée.

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0028_discussions_lecons.sql` (après la 0027).
2. **La barre du haut** (ordinateur). Ouvre une leçon avec un compte étudiant : à gauche « ‹ Titre de la formation » (retour à la page du cours) ; à droite **Mode lecture** (le programme s'efface, reclique pour le remettre) et **Terminer la leçon ›**.
   - Leçon sans vidéo : « Terminer la leçon » la termine et ouvre la suivante.
   - Leçon avec vidéo : le bouton reste grisé avec « Regardez au moins 90 % de la vidéo » ; au seuil, il devient « Leçon suivante › ».
   - Sur la dernière leçon : « Dernière leçon terminée ! » et « Voir la formation ».
   - La barre reste en haut quand tu fais défiler la leçon ; le programme, à gauche, défile de son côté.
3. **Au-dessus du titre** : « Leçon 6 sur 12 » et les flèches ‹ ›. Avec ton compte de l'équipe (ou celui du formateur de la formation), le lien **Modifier la leçon** ouvre l'éditeur ; un compte étudiant ne le voit pas.
4. **Le programme** (à gauche) : les modules se replient (celui de la leçon ouverte est déplié), chaque leçon a sa durée, la progression (barre, %, temps restant) est en bas.
5. **Sur téléphone** : le bouton **Leçons** en haut à droite ouvre le programme dans un tiroir ; choisir une leçon le referme. L'onglet « Programme » sous la leçon a disparu.
6. **Les discussions**, sous la leçon : « Discussions de la leçon », écris un commentaire puis clique la flèche d'envoi, à droite du champ (son nom pour les lecteurs d'écran : « Publier le commentaire »).
   - Avec un deuxième compte : Répondre, J'aime, le menu ⋮ (Copier le lien, Signaler). Ton compte formateur porte l'étiquette « Formateur ».
   - Notifications : le formateur reçoit « Nouveau commentaire sur votre leçon », l'auteur reçoit « Nouvelle réponse à votre commentaire ». Clique la notification : la leçon s'ouvre et descend jusqu'au commentaire, même ancien.
   - Signale un commentaire : il arrive dans la file de modération du back-office comme « Commentaire de leçon » (Garder ou Supprimer ; « Ouvrir la leçon »).
   - Dans l'éditeur de leçon, décoche « Activer les commentaires » : la section disparaît de la leçon.
   - Un visiteur sans compte ne voit pas les discussions, même sur une leçon d'aperçu gratuit ; en aperçu (bandeau jaune), l'équipe et le formateur non plus.
7. **La page du cours** (compte qui a commencé la formation) : **Poursuivre le cours** en haut à droite, la carte « Progression du cours » (« Terminé 3 sur 12 », %), **Tout déplier / Tout replier** au-dessus du programme. Avec ton compte de l'équipe : **Modifier les leçons** mène à l'onglet Leçons de l'éditeur.

## 35. Valider l'onglet « Apprenants » d'une formation (étape C), 10 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0029_apprenants_formation.sql` (après la 0028).
2. **Au back-office.** Ouvre une formation → onglet **Apprenants** : quatre chiffres (apprenants, progression moyenne, « Formation terminée », « À risque »), puis le tableau : apprenant, progression « 3 / 12 », commencée le, dernière activité, état.
   - Les filtres Tous · À risque · Terminés et la recherche par nom changent la liste, pas les quatre chiffres.
   - Le nom d'un apprenant ouvre sa fiche dans « Utilisateurs ».
   - Ton compte de l'équipe et celui du formateur n'apparaissent pas, même s'ils ont ouvert des leçons.
3. **Dans l'espace formateur.** Avec le compte du formateur : Mes formations → une formation → **Apprenants**. Le nom d'un apprenant ouvre sa fiche dans « Étudiants ».
4. **Une formation que personne n'a commencée** : « Personne n'a encore commencé cette formation. »

## 36. Valider les vidéos TikTok, Tella, Loom, ScreenPal et Google Drive, 15 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0030_plateformes_video.sql` (après la 0029).
2. **La durée exacte.** Dans l'éditeur d'une leçon, colle un lien YouTube ou Vimeo : « Lecture de la durée de la vidéo… », puis la durée exacte s'inscrit toute seule (« Durée lue sur la vidéo. »). Une leçon déjà enregistrée avec une durée fausse affiche « La vidéo dure 2:09 ; la durée saisie est 10:00. » et le bouton **Utiliser 2:09**.
3. **TikTok et Tella** (le temps regardé se mesure, comme YouTube) :
   - colle le lien complet d'une vidéo TikTok (`tiktok.com/@nom/video/123…`) ; un lien court (`vm.tiktok.com/…`) affiche « Lien court TikTok : ouvrez-le, puis copiez le lien complet » ;
   - la durée se lit toute seule ; enregistre, puis ouvre la leçon avec un compte étudiant : la vidéo TikTok s'affiche en vertical, avec les commandes Étudium ;
   - regarde-la jusqu'au bout : « Temps réellement regardé » monte, puis « Terminer la leçon » devient « Leçon suivante ».
   - **Important :** je n'ai pas pu essayer leurs lecteurs dans mon navigateur. Si le lecteur ne répond pas, la page dit « Le temps regardé ne peut pas être mesuré avec ce lecteur : terminez la leçon avec « Terminer la leçon » » et le bouton se débloque (une leçon ne reste jamais impossible à terminer). Dis-moi si tu vois ce message : il faudra ajuster le lecteur.
   - Dans l'éditeur, la durée d'une vidéo TikTok ou Tella se lit en lançant la vidéo sans le son, en arrière-plan ; si elle n'arrive pas, « Durée non lue sur la vidéo : saisissez-la à la main ».
4. **Loom, ScreenPal, Google Drive** (sans mesure) : colle le lien ; l'éditeur dit « la leçon se terminera d'un clic sur « Terminer la leçon » » et la durée devient facultative. Côté étudiant, le lecteur de la plateforme s'affiche, et « Terminer la leçon » marche tout de suite.
   - Google Drive : partage la vidéo avec « Tous les utilisateurs disposant du lien », sinon l'étudiant voit « Accès refusé ».

## 37. Valider les quiz (lot 3, étape A), 20 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0031_quiz.sql` (après la 0030). Avant elle, le reste de l'appli marche ; créer un quiz affiche « Appliquez la migration 0031 (guide « Ce qui te revient », section 37). »
2. **Le score minimal.** Dans l'onglet « Informations » d'une formation, le champ **Score minimal aux quiz (%)** vaut 70 ; il se règle de 0 à 100, par l'équipe comme par le formateur.
3. **Créer un quiz.** Onglet « Leçons » : « Ajouter » dans un module, choisis **Quiz**, donne un titre. L'éditeur s'ouvre :
   - « Ajouter une question », puis le type : choix unique, réponses multiples, vrai ou faux, réponse courte ;
   - pour un choix, de 2 à 6 réponses, et coche la ou les bonnes ; pour une réponse courte, une ou plusieurs réponses acceptées ;
   - une explication facultative, montrée après le quiz ;
   - les flèches rangent les questions, la corbeille en supprime une ; « Enregistrer ».
   - Essaie une question sans bonne réponse : « La question 1 doit avoir une seule bonne réponse. » s'affiche, rien n'est remplacé.
   - Dans l'onglet « Leçons », la ligne dit « Quiz · 4 questions », et l'en-tête « 2 sections · 9 leçons · 1 quiz ».
   - Un quiz naît en brouillon : publie-le une fois ses questions enregistrées. Sans question, « Ajoutez au moins une question avant de publier ce quiz. »
4. **Passer le quiz** avec un compte étudiant :
   - la page affiche « 4 questions · meilleur score : — · score minimal : 70 % » et **Commencer** ;
   - une question à la fois : « Question 2 sur 4 », « Question précédente », « Passer cette question », « Valider » ;
   - « Quitter » demande « Quitter le quiz ? » et n'enregistre rien ;
   - à la fin, « Quiz réussi » (ou « Pas encore réussi »), le score et le détail : la bonne réponse et l'explication pour chaque erreur ;
   - une réponse courte « recherchex » est juste pour « RECHERCHEX » ;
   - « Recommencer » : tentatives illimitées, seul le meilleur score est gardé ; il s'affiche dans le programme (« Quiz · 75 % »).
5. **La progression ignore les quiz.** Sur la fiche, « 8 leçons · 1 quiz » ; le pourcentage et « Terminé 3 sur 8 » ne comptent que les leçons. Un quiz n'a pas de « Terminer la leçon » : seulement « Leçon suivante ».

## 38. Valider les exercices (lot 3, étape B), 25 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0032_exercices.sql` (après la 0031). Elle crée aussi l'espace de stockage privé « rendus » (20 Mo par fichier). Avant elle, le reste de l'appli marche ; créer un exercice affiche « Appliquez la migration 0032 (guide « Ce qui te revient », section 38). »
2. **Créer un exercice.** Onglet « Leçons » : « Ajouter » dans un module, choisis **Exercice**, donne un titre. Dans l'éditeur :
   - choisis le genre : **Avec rendu** (l'étudiant dépose un fichier, que tu corriges) ou **Simple** (il le marque comme terminé) ;
   - écris la **Consigne** ; ajoute les fichiers fournis (données, modèle) dans « Documents & fichiers » ;
   - « Enregistrer », puis publie-le (un exercice naît en brouillon).
   - Dans l'onglet « Leçons », la ligne dit « Exercice avec rendu » ou « Exercice simple », et l'en-tête « … · 2 exercices ».
3. **Rendre un exercice** avec un compte étudiant :
   - la page montre la consigne, les fichiers fournis, puis « Votre travail » ;
   - dépose un fichier (PDF, Word, Excel, PowerPoint, image ou ZIP, 20 Mo au plus) ; un autre format est refusé tout de suite ;
   - un message facultatif, « Envoyer mon travail », confirme « Envoyer votre travail ? » : « Travail envoyé » ;
   - le statut passe à **En attente** ; tant que ce n'est pas corrigé, on ne peut pas déposer de nouvelle version ;
   - un exercice simple : « Marquer comme terminé ».
4. **Corriger** avec le compte du formateur (menu « Corrections ») ou de l'équipe (back-office, « Corrections ») :
   - le formateur reçoit la notification « Nouveau travail à corriger » ;
   - la page montre le travail (« Télécharger »), le message de l'étudiant, la consigne et l'historique ;
   - « Demander une correction » exige une remarque ; « Valider l'exercice » accepte un commentaire facultatif ;
   - l'étudiant reçoit « Une correction est demandée » ou « Exercice validé » ;
   - après une demande de correction, il dépose une **version 2** ; les versions restent dans l'historique.
5. **La page « Exercices »** de l'étudiant liste ses exercices rendus avec les filtres Tous · À corriger · En attente · Validés, et la remarque du formateur.
6. **Les exercices ne comptent pas comme des leçons** : la fiche dit « 8 leçons · 2 exercices » ; le pourcentage ne compte que les leçons ; rien ne se débloque après un exercice.

## 39. Valider les certificats (lot 3, étape C), 25 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0033_certificats.sql` (après la 0032). Avant elle, le reste de l'appli marche ; les pages des certificats affichent « Appliquez la migration 0033 (guide « Ce qui te revient », section 39). »
2. **Le réglage.** Dans l'onglet « Informations » d'une formation, la carte **Certification** regroupe le « Score minimal aux quiz » et l'interrupteur **Exercices obligatoires** (activé par défaut).
3. **Obtenir un certificat** avec un compte étudiant, sur une formation publiée qui a au moins une leçon publiée :
   - termine toutes les leçons, réussis tous les quiz (meilleur score au moins égal au score minimal) et, si les exercices sont obligatoires, fais valider tous les exercices ;
   - le certificat est délivré **tout seul** au moment où la dernière condition est remplie ; la cloche annonce « Votre certificat est prêt » ;
   - sur la fiche de la formation, « **Validation et certificat** » ouvre la page qui montre chaque condition (remplie ou non, avec un lien vers ce qui manque) ;
   - à la première visite après la délivrance, la fenêtre « Félicitations, … ! » s'ouvre une fois ;
   - « Télécharger le PDF » (A4 paysage, avec le QR Code), « Partager » (le lien de vérification à copier), « Vérifier ».
4. **La page « Certificats »** (menu « Mon espace », barre du bas du téléphone) : les certificats obtenus, et les formations « En préparation » avec ce qui manque.
5. **La vérification, sans compte** : ouvre `/verifier` dans une fenêtre de navigation privée (lien « Vérifier un certificat » en haut des pages publiques), saisis l'identifiant (`ET-2026-…`) : « Certificat authentique. » avec le titulaire, la formation, la date, le parcours et le formateur. Scanne le QR Code du PDF avec un téléphone : il ouvre la même page.
   - **À la mise en ligne**, l'adresse du QR Code vient de `NEXT_PUBLIC_SITE_URL` (aujourd'hui `http://localhost:3000`) : elle devra être l'adresse publique du site, sinon les QR Codes imprimés ne mèneront nulle part.
6. **Côté formateur** : le tableau de bord montre « Certificats délivrés » et « Exercices à corriger » ; la fiche d'un étudiant montre ses quiz, ses exercices et son certificat.
7. **Le certificat est définitif** : changer le titre de la formation ne le change pas ; un compte supprimé garde son certificat vérifiable.

## 40. Relire la landing et la page Aide (fin du lot 1), 20 minutes

Aucune migration. Ouvre le site **sans être connecté** (fenêtre de navigation privée), sur ordinateur puis sur ton téléphone.

1. **La racine `/`** montre la landing ; connecté, elle t'envoie sur l'Accueil.
2. **L'en-tête** (aussi sur le catalogue et les fiches) : Parcours, Formations, Tarifs, Communauté, Vérifier un certificat, « Se connecter » et « Créer mon compte gratuit ».
   - Parcours, Tarifs et Communauté descendent vers leur section de la landing ;
   - au téléphone, il tient sur une ligne, et le bouton « Menu » déplie les liens et l'inscription.
3. **Les sections**, dans l'ordre du design :
   - hero, « Vous vous reconnaissez ? », « La solution », les trois parcours, « Comment ça marche » ;
   - « Pour bien commencer », Formules, Accompagnement, Communauté, questions fréquentes, appel final.
4. **Ce qui vient de la base :** seulement « Pour bien commencer » : 2 formations gratuites, puis les « Populaire », les plus récentes d'abord, 4 au plus. Sans formation publiée, la section disparaît. Les trois parcours (nom, description, 6 points) sont les textes du design, fixes comme « Trois parcours au lancement » : un 4e parcours demandera de me le dire.
5. **Ce qui manque exprès :**
   - les prix : « Prix annoncés au lancement » (lot 2) ;
   - « Voir le détail » des formules (page Tarifs, lot 2) ;
   - les témoignages et les chiffres, tant qu'on n'en a pas de vrais ;
   - **Contact** dans le pied de page.
6. **Ce que j'attends de toi :**
   - relis les textes (ceux du design, tels quels) ;
   - donne-moi **l'adresse e-mail de contact** pour ajouter « Contact » ;
   - dis-moi si tu gardes les personnes inventées des illustrations : « Koffi D. », « Dr Mireille Adjovi ».
7. **La page Aide** (espace connecté, menu « Aide ») reprend les 7 questions fréquentes, puis « Une autre question ? » vers la communauté.

## 41. Finitions du lot 3 et recette, 30 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0034_finitions_lot_3.sql` (après la 0033). Elle ne crée rien de nouveau :
   - un quiz ou un exercice ne peut plus être marqué « terminé » comme une leçon ;
   - la notification de publication dit « Nouveau quiz » ou « Nouvel exercice » ;
   - l'« aperçu gratuit » ne concerne plus que les leçons : un quiz ou un exercice coché « aperçu » avant ce lot est décoché (il restait ouvert sans abonnement) ;
   - deux garde-fous : réponses de quiz de 300 caractères au plus, un fichier pour un seul rendu.
   Avant elle, l'appli marche comme aujourd'hui.
2. **La recette du lot 3 (tâche 3.7), partie faisable dès maintenant.** Fais-la dans une fenêtre de navigation privée, comme un nouveau venu :
   - **visiteur** : la page d'accueil, le catalogue, la fiche d'une formation gratuite ;
   - **compte gratuit** : « Créer mon compte gratuit », la vérification de l'e-mail, la connexion ;
   - **la formation gratuite de bout en bout** : les leçons, un quiz (rate-le puis réussis-le), un exercice avec rendu (fais-le corriger par ton compte formateur, d'abord « À corriger » puis « Validé ») ;
   - **le certificat** : la page « Validation et certificat » (lien sur la fiche et en bas du programme de la page leçon), la fenêtre « Félicitations », le PDF ;
   - **la vérification** : scanne le QR Code du PDF, ou ouvre `/verifier` sans compte.
3. **Ce qui manque à la recette** :
   - l'étape « abonné » arrivera avec le lot 2 (abonnements et paiement) ;
   - le test complet sur téléphone se fera une fois le site en ligne (le QR Code mène aujourd'hui à `localhost`).
   Tu donneras le feu vert du lancement à ce moment-là.

## 42. Valider la messagerie et la page Aide (lot 5, étape A), 25 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0035_messagerie.sql` (après la 0034). Elle crée :
   - les conversations et leurs messages, lus et écrits seulement par les fonctions de la base ;
   - l'espace de fichiers privé « messages » (10 Mo, les mêmes formats que les rendus d'exercices) ;
   - la catégorie de notification « Messages ».
   Avant elle, les pages Messages affichent un bandeau qui renvoie ici. « Contacter l'équipe », sur la page Aide, affiche le même renvoi.
2. **Étudiant et formateur.** Prends un compte étudiant qui suit une formation de ton compte formateur.
   - **Côté étudiant, dans Messages** : « Nouveau message ». Choisis le formateur et écris-lui ; joins un PDF ou une image.
   - **Côté formateur** :
     - la pastille rouge apparaît sur « Messages » (en moins d'une minute) ; au téléphone, elle est sur le bouton ≡ ;
     - la notification « Nouveau message de … » arrive ;
     - réponds, puis télécharge le fichier reçu.
   - **Depuis la fiche d'un étudiant** (Étudiants, puis un nom) : « Envoyer un message » ouvre la même conversation.
   - **Une conversation ouverte se met à jour toute seule** (toutes les 10 secondes). Garde les deux comptes ouverts côte à côte pour le voir.
   - **Au téléphone, Entrée va à la ligne** ; on envoie avec le bouton. Sur ordinateur, Entrée envoie et Maj+Entrée va à la ligne.
3. **L'assistance.**
   - **Côté étudiant** : dans Aide, « Contacter l'équipe ». Choisis un sujet et écris ; le message part dans la conversation « Équipe Étudium » de ses messages.
   - **Côté équipe, avec ton compte admin** : Back-office, puis « Messages ». Tous les membres de l'équipe voient la demande et y répondent au nom d'« Équipe Étudium ».
4. **La page Aide.**
   - La recherche filtre les questions, sans tenir compte des accents ; essaie « prelevement ».
   - Les questions sur les formules sont celles du design.
5. **Les préférences.** Dans Mon profil, onglet Notifications, coupe « Messages ». Plus aucune notification de message n'arrive ; la pastille reste.
6. **La suppression d'un compte de test.** Ses conversations disparaissent des deux côtés, avec leurs fichiers et leurs notifications. Rien ne part tant que le compte existe : un message envoyé reste tel quel, pièce jointe comprise.

## 43. Valider le formateur sans espace étudiant (restructuration, R1), 15 minutes

Depuis la restructuration du 20 octobre, un formateur ne voit plus que son espace : ses formations, ses étudiants, ses sessions, ses messages, et la communauté.

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0036_formateur_sans_espace_etudiant.sql` (après la 0035). Elle :
   - ferme au formateur le contenu des formations des autres ;
   - refuse ses actions d'étudiant : progression, favoris, avis, inscriptions aux sessions, quiz, rendus, messages écrits comme étudiant ;
   - ne lui envoie plus les notifications d'apprentissage (nouvelle session, « C'est l'heure du live », nouveaux contenus…).
2. **Avec ton compte formateur de test :**
   - à la connexion, tu arrives sur son tableau de bord ;
   - tape à la main `/formations`, `/accueil`, puis l'adresse d'une leçon d'une formation d'un autre : chaque fois, tu reviens dans son espace ;
   - dans le menu, **Communauté** : publie, commente, change d'espace ;
   - sur l'une de ses formations, « Voir comme un étudiant » : le bandeau « Aperçu de votre leçon… » s'affiche, sans « Terminer la leçon » ;
   - le rond de profil propose « Mon profil », sans « Espace étudiant » ni « Mon abonnement » ;
   - la cloche, puis « Voir toutes les notifications », reste dans son espace ;
   - au téléphone, l'onglet **Profil** propose ses raccourcis : Mon profil, Notifications, Communauté, Messages, Corrections.
   - programme une session live pour lui depuis ton compte admin : il reçoit « Session live programmée : … », qui mène à ses Sessions live. Au début du live, il reçoit « C'est l'heure de votre live : … » ;
   - sur l'une de ses leçons publiées, les discussions restent visibles, et il peut répondre aux commentaires.
3. **Avec ton compte admin :** rien ne change. « Espace étudiant » et « Back-office » sont toujours dans le menu du profil.
4. **Un formateur qui veut apprendre** crée un compte étudiant séparé, avec une autre adresse e-mail.

## 44. Répondre à une réponse prévient la bonne personne (liste du 31 octobre, tâche 4), 5 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0037_reponses_aux_reponses.sql`, après la 0036.
2. **L'essai, avec trois comptes** (A, B, C) :
   - A commente une publication ;
   - B lui répond ;
   - C touche « Répondre » sous la réponse de B : le champ commence par « @B… », et la réponse se range sous le commentaire de A.
3. **Le résultat attendu :**
   - B reçoit « Nouvelle réponse à votre commentaire » ;
   - A reçoit « Nouvelle réponse dans votre discussion » ;
   - l'auteur de la publication reçoit « Nouvelle réponse ».
   Pareil dans les discussions d'une leçon ; là, c'est le formateur qui reçoit « Nouveau commentaire sur votre leçon ».

## 45. Les photos de profil dans la communauté (liste du 31 octobre, tâche 5), 5 minutes

1. **Les migrations.** Dans l'éditeur SQL de Supabase :
   - `web/supabase/migrations/0038_photos_communaute.sql` (après la 0037), pour les publications, les J'aime et les commentaires ;
   - puis `0040_photos_colonne_communaute.sql` (après la 0039), pour les tendances et les activités récentes de la colonne de droite.
2. **L'essai, avec deux comptes qui ont une photo de profil :**
   - l'un publie, l'autre aime la publication et la commente ;
   - sur la publication, tu vois la photo de son auteur, celle de qui l'a aimée (à côté de « 2 J'aime ») et celle de qui l'a commentée ;
   - un compte sans photo garde ses initiales ;
   - même chose dans les discussions d'une leçon.
   - dans la colonne de droite de l'Accueil, les « Tendances » et « Activités récentes » montrent aussi les photos.

## 46. L'annonce de l'Accueil masquable (liste du 31 octobre, tâche 6), 5 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0039_annonce_masquable.sql`, après la 0038.
2. **Côté équipe :** Back-office, puis « Communauté ».
   - Active « Les membres peuvent la masquer » et enregistre.
   - L'aperçu montre la croix en haut à droite de l'annonce.
3. **Avec un compte étudiant :**
   - sur l'Accueil, la croix masque l'annonce ;
   - elle ne revient pas après un rechargement de la page ;
   - un autre compte la voit toujours.
4. **Modifie l'annonce depuis le back-office :** elle réapparaît pour tout le monde, y compris pour qui l'avait masquée.
5. **Case décochée :** pas de croix, personne ne peut la masquer.

## 47. Les notifications de la communauté (liste du 31 octobre, tâche 8), 10 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0041_notifications_communaute.sql`, après la 0040.
   - Elle crée une tâche planifiée, qui tourne chaque minute (comme celle des sessions live, section 28).
   - Si Supabase signale « pg_cron indisponible », va dans **Integrations → Cron → Enable**, puis relance le dernier bloc du fichier.
2. **Les J'aime, avec deux comptes A et B :**
   - B aime une publication de A : A reçoit « B aime votre publication » ;
   - un troisième compte l'aime aussi : A garde une seule notification, « … et une autre personne aiment votre publication » ;
   - même chose pour un commentaire (« … aime votre commentaire »), dans la communauté comme dans une leçon.
3. **Une publication programmée :** programme-en une dans quelques minutes. À l'heure dite, la cloche affiche « Votre publication programmée est parue » ; un clic ouvre la publication.
4. **Ce qui prévenait déjà :** un commentaire, une réponse, la modération (« Publication en ligne », « Publication retirée ») et les sessions live.

## 48. Le bandeau « Nouvelles publications » (liste du 31 octobre, tâche 9), 5 minutes

1. **Les migrations.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0042_nouvelles_publications.sql`, après la 0041, puis `0043_nouvelles_publications_siennes.sql`.
2. **Avec deux comptes A et B** (ou le même compte sur l'ordinateur et sur le téléphone) :
   - A ouvre l'Accueil, onglet « Actualités », tri « Les plus récentes » ;
   - B publie dans la communauté ;
   - dans les 30 secondes, A voit en haut du fil, au milieu, « 1 nouvelle publication » avec la photo (ou les initiales) de B ;
   - en descendant dans le fil, le bandeau reste collé sous la barre du haut.
3. **Un appui sur le bandeau :** le fil se met à jour sans recharger la page, la publication de B apparaît en tête, le bandeau disparaît.
4. **Tes propres publications** comptent aussi (0043) : publiée depuis le téléphone, l'ordinateur l'annonce. Sur l'appareil qui publie, elle s'ajoute tout de suite au fil, sans bandeau.
5. **Ce qui ne déclenche pas le bandeau :**
   - une publication d'un autre espace que l'onglet ouvert ;
   - les tris « Les plus populaires » et « Mes enregistrements », et l'onglet « Programmées ».

## 49. Les notifications en temps réel, 10 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0044_temps_reel.sql`, après la 0043.
   - Si Supabase affiche « Temps réel indisponible : règle d'abonnement non créée », dis-le-moi.
2. **Le réglage (recommandé).** Dans Supabase, **Realtime → Settings** : désactive **Allow public access**, puis enregistre.
   - L'appli n'utilise que des canaux privés : chacun ne peut écouter que son compte et la communauté.
3. **Recharge l'appli** une fois, sur l'ordinateur et sur le téléphone, pour qu'elle se connecte au temps réel.
4. **Avec deux comptes A et B** (ou A sur l'ordinateur et B sur le téléphone) :
   - B aime ou commente une publication de A : la cloche de A affiche la notification en une à deux secondes, sans recharger ;
   - B écrit à A : la pastille « Messages » de A passe à 1, et la conversation ouverte affiche le message aussitôt ;
   - A ouvre la conversation sur le téléphone : la pastille disparaît aussi sur l'ordinateur ;
   - B publie : le bandeau « Nouvelles publications » apparaît aussitôt chez A ;
   - A est sur la page Notifications : la nouvelle notification s'ajoute en tête.
5. **À savoir :** on n'est jamais prévenu de ses propres actions (aimer sa propre publication, se répondre à soi-même). Pour tester, il faut deux comptes différents.
6. **En secours,** si le temps réel est coupé (réseau instable), l'appli continue de se relire toute seule : cloche chaque minute, bandeau toutes les 30 s.

## 50. Les lives : « Rejoindre » à l'heure, et l'heure de chacun (liste du 31 octobre, tâche 10), 10 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0045_sessions_fuseaux.sql`, après la 0044.
2. **« Rejoindre » avant l'heure.** Sur la page Événements, un live à venir a toujours son bouton « Rejoindre ».
   - Avant l'heure du début, il n'ouvre rien. Il affiche par exemple « Le live n'a pas encore commencé. Il commence dans 2 h 15 : samedi 24 octobre à 15 h 00 (GMT+1). » Le temps se compte depuis le moment du clic.
   - À l'heure du début, il ouvre le lien du live dans un nouvel onglet.
3. **L'heure de chacun.** Toutes les heures des lives s'affichent à l'heure de l'appareil, avec le décalage GMT :
   - au Bénin : « Samedi 24 octobre · 15 h 00 (GMT+1) » ;
   - au Togo, le même live : « Samedi 24 octobre · 14 h 00 (GMT) ».
   - Pour l'essayer : dans les réglages de date et heure de l'ordinateur, choisis un autre fuseau (par exemple Lomé ou Paris), puis recharge la page Événements.
4. **Le formateur** saisit la date et l'heure à l'heure de son appareil ; le formulaire l'indique sous le champ « Heure » (« À l'heure de votre appareil (GMT+1) »).
5. **Les notifications** (« Nouvelle session live », rappels) sont écrites par la base à l'heure du Bénin, et le disent : « à 15 h 00 (GMT+1) ». Le rappel de 10 minutes ne dit plus que le lien est ouvert : on rejoint à l'heure du début.

## 51. Les replays des lives (liste du 31 octobre, tâche 11), 10 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0046_replays.sql`, après la 0045.
2. **L'onglet.** Sur l'Accueil, un onglet **Replays** vient après Business. Il est aussi dans le menu ≡ du téléphone, sous « Espaces de la communauté ».
3. **Publier un replay, avec un compte de l'équipe ou de formateur :**
   - dans l'onglet Replays, le champ de publication choisit « Replays » d'office ;
   - colle le lien de la vidéo (YouTube…) ou joins un fichier, puis publie ;
   - le replay paraît dans Replays et dans Actualités, plus dans Général ; sur la carte : « Publié dans Replays de live ».
4. **Avec un compte étudiant :**
   - l'onglet Replays se lit, s'aime et se commente ;
   - pas de champ de publication, mais la phrase « Les replays des lives sont publiés ici par l'équipe Étudium et les formateurs. » ;
   - « Replays » n'est pas proposé dans « Publication dans » des autres onglets.
5. **« Voir le replay » :**
   - sur la page Événements, onglet « Passées », un live terminé a le bouton « Voir le replay », qui ouvre l'onglet Replays de l'Accueil ;
   - dans la communauté, la publication d'une session terminée affiche « Terminée » et « Voir le replay ».

## 52. Les aperçus de leçon revus (liste du 31 octobre, tâche 12), 10 minutes

Pas de migration. Recharge l'appli, puis :

1. **En aperçu, avec un compte formateur (ses leçons) ou de l'équipe (une leçon en brouillon, une formation non publiée) :**
   - un quiz se parcourt question par question, mais rien n'est envoyé ni noté : la dernière question ramène à l'accueil du quiz ;
   - un exercice n'a plus de bouton d'envoi : une phrase dit ce que fera l'étudiant ; aucun travail n'arrive plus chez le formateur ;
   - plus d'onglet « Notes » (les ressources restent), plus de progression (« 0 % terminé », « Validation et certificat ») ;
   - en haut du programme, « Retour à l'édition » ramène à l'onglet Programme de l'éditeur ; sur téléphone, la flèche de retour aussi ;
   - pour le formateur, le logo de l'en-tête ramène à son tableau de bord ;
   - sur téléphone, le tiroir « Leçons » montre l'étiquette « Brouillon ».
2. **Avec un compte étudiant sans accès à une formation payante :**
   - dans le programme de la leçon, les leçons d'aperçu portent l'étiquette « Aperçu », au milieu des cadenas ;
   - sur une leçon d'aperçu, un bandeau dit « Vous regardez un aperçu gratuit », avec « Voir les formules ».
3. **« Leçon suivante » (visiteur ou compte sans accès) :** elle mène à la prochaine leçon ouverte, jamais à un cadenas ; après le dernier aperçu, elle disparaît. Sur une leçon fermée, « Voir l'aperçu gratuit » propose l'aperçu suivant.
4. **Sur téléphone,** les bandeaux (aperçu, informations) sont plus compacts.

## 53. Les trois abonnements : les textes (liste du 31 octobre, tâche 13), 10 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0047_sans_achat_seul.sql`, après la 0046.
   - Elle supprime « Disponible seule » et le prix des formations (colonnes `achat_separe` et `prix_fcfa`) : plus aucune formation ne s'achète seule.
2. **La page d'accueil publique** (déconnecté) :
   - « Comment ça marche » : « Basique, Standard ou Premium : 3 mois, 6 mois ou 1 an, avec accès à toutes les formations » ;
   - « Formules » : le titre « Un abonnement de 3 mois à 1 an, sans prélèvement automatique », et trois cartes (Basique 3 mois, Standard 6 mois recommandée, Premium 1 an) avec les mêmes avantages ;
   - les questions fréquentes : « Ai-je accès à tous les parcours ? », plus de « formations complémentaires ».
3. **La page Aide** (connecté) : « Questions sur les formules » propose la différence entre les abonnements, la prolongation, la fin d'abonnement et les moyens de paiement.
4. **La fiche d'une formation payante :** « Incluse dans tous les abonnements », plus de « Disponible aussi seule » ; plus de badge « Complémentaire » sur les cartes.
5. **« Mes parcours » devient « Parcours »** (menu et page) : plus de « Non inclus », plus de cadenas sur les onglets ; « Un abonnement ouvre toutes les formations. » et « Voir les abonnements » sous les formations d'un parcours.
6. **Une leçon verrouillée :** « Voir les abonnements » au lieu de « Voir les formules ».
7. **Au back-office,** dans les informations d'une formation : plus de « Disponible seule » ni de « Prix en FCFA ».

Le paiement lui-même (choisir un abonnement, payer par Mobile Money, l'accès qui s'ouvre) arrive au lot 2.

## 54. Le lien compétence → monétisation (liste du 31 octobre, tâche 14), 10 minutes

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0048_monetisation.sql`, après la 0047.
2. **Régler le lien, avec le compte de l'équipe** (ou celui du formateur de la formation Business) :
   - ouvre l'éditeur de « Lancer son activité de freelance » (une formation du parcours Business), onglet Informations ;
   - sous « Parcours », la rubrique « Compétences à vendre » liste les formations publiées de Compétences digitales ;
   - coche « Canva, de débutant à expert », puis enregistre ;
   - aucune cochée : la formation vaut « pour toutes les compétences » (prospection, prix…).
3. **Ce qui s'affiche :**
   - sur la fiche de Canva : « Et ensuite ? Vendre cette compétence », avec « Lancer son activité de freelance » ;
   - sur la fiche de « Lancer son activité de freelance » : « À suivre d'abord », avec Canva ;
   - une fois Canva validée (page « Validation et certificat ») : la carte « Étape suivante » vers la formation Business ;
   - page Parcours, onglet Business : les formations rangées par compétence (« Pour vendre : Canva, de débutant à expert »), puis « Pour toutes les compétences ».
4. **Ce qui est refusé :** lier une formation qui n'est pas dans le parcours Business, ou une compétence qui n'est pas une formation publiée de Compétences digitales. Si la formation quitte le parcours Business, ses liens sont retirés à l'enregistrement.

## 55. Le badge du parcours sur les formations (liste du 31 octobre, tâche 15), 5 minutes

Pas de migration. Recharge l'appli, connecté avec un compte étudiant :

1. **Le catalogue** (Formations), **l'Accueil** (« Formations disponibles ») et **la recherche** : chaque carte porte le badge de son parcours, à sa couleur (Académique, Digital, Business), à côté de « Populaire » ou « Gratuit ». C'était déjà le cas pour un visiteur.
2. **Mes formations :** même badge sur chaque formation commencée (à côté de « Verrouillée » s'il y a lieu).
3. **Le fil de l'Accueil :** la carte « Nouvelle formation » montre son parcours en badge coloré.
4. **La page Favoris** garde ses cartes sans badge : le cœur occupe le coin.

## 56. Lot 2 : abonnements et paiement Payiz, 45 minutes

Tout se passe en **mode test** : le simulateur de Payiz ne prend aucun argent. Les secrets vont dans `web/.env.local`, que tu remplis toi-même (ne les colle jamais dans une conversation).

1. **Ton compte Payiz.**
   - Crée ton compte sur payiz.app (le mode test ne demande aucune vérification).
   - Dans les réglages, active le **paiement direct** : sans lui, Payiz refuse les paiements (`direct_not_enabled`).
   - Copie ta clé secrète `sk_test_…` (Développeurs › Clés) dans `web/.env.local` :
     ```
     PAYIZ_CLE_SECRETE=sk_test_…
     ```
2. **Relance le serveur.** Arrête puis relance `npm run dev` (les variables ne sont lues qu'au démarrage). Il n'y a plus de jeton à fabriquer : depuis le 2 novembre 2026, l'appli tire le jeton du serveur de ta clé Payiz. Si ton `web/.env.local` contient encore une ligne `PAIEMENT_JETON=…`, tu peux la supprimer : elle n'est plus lue.
3. **Les migrations.** Dans l'éditeur SQL de Supabase, applique dans l'ordre, après la 0048 :
   - `web/supabase/migrations/0049_abonnements_paiements.sql` (formules, codes promo, paiements, abonnements) ;
   - `web/supabase/migrations/0050_acces_abonnes.sql` (ce qu'ouvre un abonnement) ;
   - `web/supabase/migrations/0051_paiements_equipe.sql` (le back-office et le tableau de bord) ;
   - `web/supabase/migrations/0052_rappels_abonnements.sql` (les rappels d'expiration ; sa dernière partie crée la tâche planifiée, comme en section 47).
   - `web/supabase/migrations/0053_finitions_paiement.sql` (finitions : un double « Payer » ne crée pas deux demandes, limite d'essais des codes promo, annulation sans trou d'accès).
4. **Au back-office, avec ton compte administrateur** (menu « Abonnements et paiements ») :
   - onglet « Abonnements » : fixe les prix (par exemple Basique 9 000, Standard 15 000, Premium 25 000), puis « Enregistrer » sur chaque ligne ;
   - en haut, « Activer les paiements » : un clic suffit. La base garde l'empreinte du jeton du serveur (jamais la clé Payiz). Quand tu changes de clé (passage à `sk_live_…`), un bandeau te propose « Réactiver » : un clic, et c'est reparti ;
   - onglet « Codes promo » : crée par exemple `PROMO20` (pourcentage, 20).
5. **La page d'accueil** (déconnecté) : les cartes Formules affichent tes prix, et « Choisir Standard » mène à la création de compte, puis à la souscription.
6. **Un paiement de test**, avec un compte étudiant (menu « Mon abonnement », puis « S'abonner ») :
   - choisis Standard, saisis `PROMO20` puis « Appliquer » : le récapitulatif affiche la remise et le total ;
   - numéro **01 42 00 00 00** (MTN) : ce sont **les deux derniers chiffres qui décident du résultat** dans le simulateur :
     - `00` : réussi en 5 secondes ;
     - `01` : solde insuffisant ;
     - `02` : refusé par le payeur ;
     - `03` : sans réponse, expiré en 90 secondes ;
     - `04` : incertain, puis réussi en 2 minutes ;
     - `05` : opérateur injoignable ;
     - `06` : réussi sans notification ;
   - avec Moov : **01 55 00 00 00** ;
   - « Payer » ouvre l'attente (le numéro masqué, le compte à rebours), puis « Paiement confirmé » avec « Voir le reçu » ; une formation payante s'ouvre aussitôt ;
   - avec un numéro finissant par `01` : « Votre solde Mobile Money est insuffisant… », puis « Réessayer ».
7. **Vérifie le montant chez Payiz :** dans ton tableau de bord Payiz, un paiement de 12 000 doit apparaître comme 12 000 F CFA. Si Payiz affiche 120 F CFA ou 1 200 000, dis-le-moi : c'est l'unité de `amount`.
8. **Ce qui s'ouvre avec l'abonnement :** les formations payantes (« Incluse dans votre abonnement »), tous les espaces de la communauté, l'inscription aux lives et l'espace « Replays ». Avec un compte gratuit, les lives et les replays portent un cadenas et « Voir les abonnements ».
9. **Une prolongation :** reprends un abonnement (Basique, par exemple) : « Mon abonnement » montre une date de fin repoussée de 3 mois.
10. **Une expiration simulée.** Dans l'éditeur SQL, en remplaçant l'adresse par celle de ton compte de test (aux deux endroits). Tous ses abonnements reculent ensemble : le dernier s'est terminé il y a une heure.
    ```sql
    update public.abonnements a
    set debut = a.debut - d.recul, fin = a.fin - d.recul, rappel_7j_le = null, rappel_veille_le = null, rappel_fin_le = null
    from (
      select max(fin) - now() + interval '1 hour' as recul from public.abonnements
      where annule_le is null and profil_id = (select id from auth.users where email = 'ton-adresse-de-test')
    ) d
    where a.profil_id = (select id from auth.users where email = 'ton-adresse-de-test');
    ```
    Recharge : les formations payantes sont reverrouillées, l'Accueil montre « Votre abonnement Standard a expiré le … » avec « Renouveler », et « Mon abonnement » dit « Expiré ». La cloche reçoit « Votre abonnement Standard a expiré ».
11. **Au back-office :** chaque paiement de test est dans l'onglet « Paiements » (filtres, recherche par numéro de reçu, détail) ; le tableau de bord remplit « Utilisateurs payants », « Taux de conversion », « Chiffre d'affaires » et « Revenus par formule » ; la liste des utilisateurs montre la formule de chacun.
12. **Plus tard, une fois le site en ligne :**
    - dans Payiz (Développeurs › Webhooks), déclare l'adresse `https://<ton-domaine>/api/paiements/payiz` avec les événements `payment.succeeded`, `payment.attempt_failed`, `payment.expired` et `payment.canceled` ;
    - copie le secret de cette adresse dans `PAYIZ_SECRET_WEBHOOK` ;
    - après la vérification de ton compte par Payiz, remplace la clé par `sk_live_…`, puis clique sur « Réactiver » au back-office ;
    - les clés vont dans les réglages de l'hébergeur (variables d'environnement), pas sur ton ordinateur : ton PC n'intervient jamais dans un paiement.
    En local, pas besoin de notifications : l'écran d'attente et « Mon abonnement » relisent chaque paiement chez Payiz.

## 57. Donner ou retirer un abonnement à la main, 10 minutes

Pour une personne qui te paie hors de la plateforme (Mobile Money sur ton numéro, espèces, virement), ou à qui tu offres l'accès.

1. **La migration.** Dans l'éditeur SQL de Supabase, applique `web/supabase/migrations/0054_abonnements_manuels.sql`, après la 0053.
2. **Attribuer**, avec ton compte administrateur :
   - depuis la fiche de la personne (Utilisateurs › son nom), section « Abonnement », bouton « Attribuer un abonnement » ;
   - ou depuis « Abonnements et paiements », bouton « Attribuer un abonnement » : cherche son nom ou son adresse, puis choisis-la ;
   - choisis l'abonnement (Basique, Standard, Premium), le moyen (Mobile Money hors plateforme, Espèces, Virement, Offert), corrige le montant reçu s'il diffère du prix, et note la référence de la transaction si tu l'as ;
   - « Attribuer » : l'accès s'ouvre aussitôt (à la suite de l'abonnement en cours s'il y en a un), la personne reçoit une notification et retrouve son reçu dans « Mon abonnement ».
3. **Vérifie :** la fiche affiche « Standard, actif jusqu'au … » et l'abonnement avec son origine ; l'onglet Paiements montre le paiement (moyen « Mobile Money hors plateforme ») ; le chiffre d'affaires l'inclut (0 pour un abonnement offert).
4. **Résilier :** sur la fiche, « Résilier », avec un motif : l'abonnement en cours et ceux qui suivent sont annulés, l'accès aux formations payantes s'arrête tout de suite, la personne est prévenue (sa progression et ses certificats restent). « Annuler » sur une ligne n'annule que cet abonnement ; les suivants avancent d'autant.
5. **Un modérateur** voit la section « Abonnement », sans les boutons.

## 58. Éditeur riche, brouillons et historique des versions (fin du lot 4), 20 minutes

L'éditeur des leçons écrit maintenant des titres, des listes, des images, des tableaux, des blocs d'information et des vidéos. Tout s'enregistre seul ; une leçon déjà en ligne s'enregistre dans un brouillon que tu publies quand tu veux ; chaque publication garde une version.

1. **Les migrations**, dans l'éditeur SQL de Supabase, dans l'ordre, après la 0054 :
   - `web/supabase/migrations/0055_contenu_riche.sql` (le contenu riche et l'espace privé des images) ;
   - `web/supabase/migrations/0056_brouillons.sql` (brouillons, enregistrement automatique, publication) ;
   - `web/supabase/migrations/0057_versions_formations.sql` (historique des versions).
2. **Écrire une leçon** (formation de test, encore en brouillon) :
   - ouvre une leçon ; écris un titre, une liste, un bloc d'information (bouton « Bloc d’information », puis change son ton), un tableau, une image (bouton « Image ») et une vidéo (bouton « Vidéo », colle un lien YouTube) ;
   - en haut, l'indicateur passe à « Enregistrement… » puis « Enregistré à … » : il n'y a plus de bouton « Enregistrer » ;
   - ferme l'onglet en pleine saisie, rouvre la leçon : rien n'est perdu (si la connexion avait coupé, un bandeau propose « Récupérer ») ;
   - « Voir comme un étudiant » : la leçon s'affiche avec ses blocs, l'image et le tableau.
3. **Le brouillon** (formation en ligne, avec un compte étudiant à côté) :
   - modifie une leçon publiée : l'indicateur dit « Brouillon enregistré », un bandeau « Modifications non publiées » apparaît ;
   - le compte étudiant voit toujours l'ancienne version ; toi, tu vois le brouillon avec l'étiquette « Brouillon » ;
   - « Publier les modifications » : la fenêtre liste ce qui part ; « Publier » ; l'étudiant voit la nouvelle version ;
   - les informations générales (titre, résumé, description…) marchent pareil ; les réglages gardent leur bouton « Enregistrer ».
4. **L'historique** : onglet « Historique » de la formation ; choisis une version ancienne, « Restaurer dans le brouillon », relis, puis « Publier les modifications ».
5. **Bon à savoir :**
   - les questions des quiz s'enregistrent avec le bouton « Enregistrer les questions » ;
   - les réglages d'une leçon (commentaires, aperçu gratuit, genre d'exercice) s'enregistrent dès qu'on les coche ;
   - si deux personnes modifient la même leçon en même temps, la seconde voit « Cette leçon vient d’être modifiée par … » et recharge : rien n'est écrasé.

## 59. Notifications push et e-mails importants (lot 5, étape B), 30 minutes

Les notifications de l'appli partent aussi en **push** sur les appareils qui l'ont activé (téléphone, ordinateur). Les messages **importants** partent par **e-mail**, même si l'appli est coupée : paiement reçu (avec le numéro du reçu), rappels avant la fin de l'abonnement, abonnement attribué ou résilié, compte suspendu ou réactivé. Une file d'attente garde chaque envoi : en cas de panne, il est retenté après 1, 5 puis 15 minutes.

1. **Les migrations** `web/supabase/migrations/0058_push_emails.sql`, dans l'éditeur SQL de Supabase, après la 0057, puis, le moment venu, `0071_production.sql` (après la 0070).
   - **Plus aucun jeton à recopier** (depuis la 0071) : la ligne `jeton_envois` affichée à la fin de la 0058 ne sert plus, ignore-la. Le jeton du serveur est tiré de la clé Resend (à défaut, de la clé privée VAPID) ; `ENVOIS_JETON` n'est plus lue, tu peux la retirer de `web/.env.local`.
   - À la place, un clic au back-office : « Abonnements et paiements » › bloc « Envois (e-mails et notifications push) » › **« Activer les envois »** (étape 4). La base n'en garde que l'empreinte.
   - Le bloc dit « Sans clé » tant qu'il n'y a ni `RESEND_API_KEY` ni clé VAPID, « À activer » tant que tu n'as pas cliqué, et de nouveau quand la clé change (nouvelle clé Resend, ou clé Resend ajoutée après les clés VAPID) : reclique alors « Activer les envois ».
2. **Le push** : dans un terminal, dans le dossier `web/`, lance `npx web-push generate-vapid-keys`, puis recopie dans `web/.env.local` :
   - `NEXT_PUBLIC_VAPID_PUBLIC_KEY=` la clé « Public Key » ;
   - `VAPID_PRIVATE_KEY=` la clé « Private Key » (secrète : ne la partage avec personne) ;
   - `VAPID_SUJET=mailto:` suivi de ton adresse e-mail (les services de push l'utilisent pour te joindre en cas de souci).
3. **Les e-mails** (ton compte Resend sert déjà au SMTP de Supabase) :
   - sur resend.com › API Keys › « Create API Key » (droit « Sending access ») ; recopie `RESEND_API_KEY=re_…` ;
   - `EMAIL_EXPEDITEUR=Étudium <onboarding@resend.dev>` ;
   - `EMAIL_REPONSE=` l'adresse de l'équipe qui lira les réponses (facultatif, mais utile : l'e-mail de suspension dit « répondez à cet e-mail ») ;
   - tant que ton domaine n'est pas vérifié chez Resend, les e-mails ne partent que vers **ta propre adresse** (celle du compte Resend) : assez pour tester. Une fois le domaine vérifié : `EMAIL_EXPEDITEUR=Étudium <equipe@ton-domaine>`.
4. **Redémarre le serveur** (`npm run dev`), clique **« Activer les envois »** au back-office (« Abonnements et paiements », réservé aux admins) : le bloc passe à « Actifs ». Puis teste :
   - Profil › Notifications › « Notifications push » : allume-le, accepte l'autorisation du navigateur ;
   - depuis un autre compte, envoie-toi un message (ou publie une annonce) : une notification push s'affiche, un clic ouvre la page ;
   - au back-office, attribue un abonnement à un **compte étudiant** dont l'adresse est celle de ton compte Resend (pas à ton propre compte d'équipe : on ne se notifie pas soi-même) : l'e-mail « Votre abonnement … est actif » arrive, avec le bouton « Ouvrir Étudium » ;
   - rien n'arrive ? Dans l'éditeur SQL : `select canal, titre, statut, essais, erreur from public.envois order by id desc limit 20;` La colonne `erreur` donne la raison (clé refusée, adresse refusée par Resend, service de push…).
5. **Bon à savoir :**
   - tant que le bloc « Envois » ne dit pas « Actifs », rien ne part (ni push, ni e-mail) ; sans les clés du push, seuls les e-mails partent ; sans la clé Resend (ou sans `EMAIL_EXPEDITEUR`), seul le push part : le bloc le dit, canal par canal ;
   - l'interrupteur dit « Bientôt disponible » tant que `NEXT_PUBLIC_VAPID_PUBLIC_KEY` est vide ;
   - sur iPhone, le push ne marche que pour Étudium ajouté à l'écran d'accueil (Partager › Sur l'écran d'accueil) ; l'interrupteur le rappelle ;
   - « Notifications push » est un réglage du compte : l'éteindre sur un appareil coupe le push partout ; se déconnecter désabonne l'appareil (un téléphone prêté ne reçoit plus rien) ;
   - la file se vide quand quelqu'un ouvre une page (la cloche), envoie un message ou une annonce, suspend ou réactive un compte, ou quand un paiement est confirmé ; un envoi de plus de 24 heures est abandonné ;
   - en ligne, ajoute les mêmes variables dans les réglages de l'hébergeur (avec `NEXT_PUBLIC_SITE_URL` = l'adresse du site, pour les liens des e-mails), redéploie, puis « Activer les envois » au back-office du site en ligne.

## 60. Désactiver une formation (lot 5, étape C), 10 minutes

L'équipe peut **désactiver** une formation publiée : plus aucun étudiant n'y a accès, tout de suite (leçons, quiz, exercices, validation). Elle disparaît du catalogue, de la recherche et de l'accueil ; elle reste dans « Mes formations » de ceux qui l'ont commencée, avec l'étiquette « Indisponible ». Progression, certificats et avis sont gardés ; les certificats déjà délivrés restent vérifiables. **Réactiver** la remet « Publiée » : les accès reviennent. Dans les deux cas, les étudiants qui la suivent sont prévenus (notification, push et e-mail), et son formateur aussi. Les comptes de l'équipe et les formateurs qui ont ouvert ses leçons ne comptent pas parmi ces étudiants.

1. **La migration** `web/supabase/migrations/0059_desactivation_formations.sql`, dans l'éditeur SQL de Supabase, après la 0058.
2. **Tester** avec une formation de test publiée et un compte étudiant qui en a ouvert une leçon :
   - back-office › la formation › onglet « Publication » › « Désactiver » : la fenêtre dit combien d'étudiants la suivent ; confirme ;
   - côté étudiant : la formation n'est plus au catalogue ; dans « Mes formations », la carte dit « Indisponible » ; la cloche montre « « … » est momentanément indisponible » ;
   - côté formateur : l'onglet « Publication » dit « Désactivée par l'équipe Étudium » (il ne peut pas la réactiver) ;
   - back-office › « Réactiver » : la formation revient, l'étudiant reprend là où il en était.
3. **Bon à savoir :**
   - seule une formation publiée se désactive ; une formation désactivée se réactive ou s'archive directement (« Archiver ») ;
   - chaque désactivation ou réactivation envoie **un e-mail par étudiant** qui la suit : teste avec une petite formation, et surveille le quota d'envoi de Resend (l'offre gratuite en limite le nombre par jour) ;
   - le filtre « Désactivées » de la liste des formations les retrouve ;
   - réactiver ne crée pas de nouvelle version dans l'historique (le contenu n'a pas changé).

## 61. Pilotage : droits par rôle, journal, comptes, statistiques (lot 6, partie A), 25 minutes

Le back-office suit maintenant le rôle de chacun :
- **le modérateur** ne gère que la communauté : modération, annonce épinglée, avis, messages d'assistance, sessions live ;
- **l'admin** gère tout, sauf les rôles, la suppression d'un compte et le journal ;
- **le super admin** gère tout.

La base le vérifie aussi : un modérateur ne peut rien modifier hors de la communauté, même en appelant la base directement.

1. **Les migrations**, dans l'éditeur SQL de Supabase, dans l'ordre, après la 0059 :
   - `web/supabase/migrations/0060_domaines_equipe.sql` (les droits par rôle) ;
   - `web/supabase/migrations/0061_journal_comptes.sql` (le journal, renommer et supprimer un compte) ;
   - `web/supabase/migrations/0062_statistiques_pilotage.sql` (la vue d'ensemble et les statistiques).
2. **Les droits**, avec un compte de test passé « Modérateur » (back-office › Utilisateurs › ⋮ › « Changer le rôle ») :
   - son menu ne montre que Tableau de bord, Avis, Sessions live, Messages, Communauté et Modération ;
   - son tableau de bord montre seulement ce qu'il a à traiter ;
   - une adresse comme `/admin/formations` ou `/admin/paiements` le ramène au tableau de bord.
3. **Le journal** (toi seul, en super admin) : back-office › Pilotage › « Journal ».
   - Change le rôle d'un compte de test, suspends-le puis réactive-le, masque un avis : chaque action y apparaît, avec son auteur et l'heure.
   - Les filtres (catégorie, auteur, période) gardent leur choix dans l'adresse.
   - Personne ne peut modifier ni effacer une ligne du journal.
4. **Renommer, supprimer** : back-office › Utilisateurs › ⋮ d'un compte de test (ou sa fiche, en bas : « Gérer le compte ») :
   - « Modifier le nom » corrige le prénom et le nom (un admin ; un membre de l'équipe, toi seul) ;
   - « Supprimer le compte » (toi seul) demande un motif. Le compte part avec sa progression, ses publications et ses messages ; ses paiements et ses certificats restent (un certificat reste vérifiable). Ni ton propre compte, ni un autre super admin.
5. **Les statistiques** :
   - le tableau de bord du back-office suit le design : 6 indicateurs, abonnements par mois, formules, « À traiter », dernières inscriptions, derniers paiements ;
   - Pilotage › « Statistiques » : la période (30 jours, 3 mois, 12 mois) et trois onglets (Étudiants, Formations, Business) ; le tableau des formations se trie en cliquant sur une colonne ;
   - compare quelques chiffres avec tes données de test (nombre d'abonnés, revenus du mois).
6. **Bon à savoir** :
   - le temps d'apprentissage n'est mesuré que sur les vidéos suivies (YouTube, Vimeo, TikTok, Tella), pas sur le texte, Loom, ScreenPal ni Drive ;
   - le journal ne garde que les actions faites par l'équipe dans le back-office (pas celles faites directement dans le tableau de bord de Supabase).

## 62. Engagement : tableau de bord, série, points, badges, recommandations (lot 6, partie B), 20 minutes

L'étudiant a maintenant un **tableau de bord** (« Mon espace » › « Tableau de bord », en premier) qui répond à ses quatre questions : où il en est, ce qu'il doit continuer, ce qu'il a à faire, ce qu'il peut apprendre ensuite. L'Accueil reste le fil de la communauté.

1. **La migration**, dans l'éditeur SQL de Supabase, après la 0062 : `web/supabase/migrations/0063_engagement.sql`. Elle se termine par la tâche planifiée du rappel de 18 h. Si « Cron » n'est pas activé, un avertissement s'affiche : active-le (Database › Extensions › `pg_cron`), puis relance le dernier bloc (`do $cron$ … $cron$;`). Pour vérifier :
   ```sql
   select jobname, schedule from cron.job where jobname in ('etudium-rappel-serie', 'etudium-popularite');
   ```
   Deux lignes attendues : `etudium-rappel-serie` à `0 17 * * *` (17 h UTC, soit 18 h au Bénin), et `etudium-popularite` à `20 4 * * *` (le classement des formations les plus suivies, recalculé chaque nuit pour les recommandations).
2. **Ce qui part de zéro** : la série et les points commencent à l'application de la migration. Seule exception : les certificats déjà obtenus donnent tout de suite leurs 100 points et leurs badges.
3. **À vérifier avec un compte étudiant de test** :
   - ouvre une leçon, puis va sur ton tableau de bord : la série affiche « 1 jour » et « Points gagnés cette semaine » 5. L'en-tête de la page de leçon ne change pas tout de suite : il se met à jour à la page suivante ;
   - termine la leçon : +10 et le badge « Premier pas » (profil › Informations › carte « Gamification ») ;
   - un quiz réussi donne +20, un exercice validé +30, un certificat +100 ; chaque chose ne compte qu'une fois ;
   - le tableau de bord montre la formation à reprendre, ce qu'il y a à faire (exercice à corriger, quiz à repasser), la prochaine session (inscription d'un clic), l'objectif de la semaine, l'activité récente et trois recommandations ;
   - après une formation terminée (toutes ses leçons, ou son certificat), la formation suivante du même parcours est proposée en premier, avec « Vous avez terminé « X ». Découvrez maintenant « Y ». » ;
   - profil › Notifications › « Objectif de la semaine » : 3, 5 ou 7 jours (5 par défaut).
4. **Le rappel de 18 h** : à qui a une série d'au moins 2 jours et n'a encore rien fait ce jour-là, « Votre série de N jours s’arrête ce soir ». Il ne part pas si « Rappels d’apprentissage » est coupé dans le profil, ni pour un formateur, ni pour un compte suspendu. Pour l'essayer sans attendre 18 h (dans l'éditeur SQL) : `select public.rappeler_series();` rend le nombre de rappels envoyés.
5. **Bon à savoir** :
   - le jour compte à l'heure du Bénin (minuit à Porto-Novo) ; la semaine commence le lundi ;
   - un niveau tous les 200 points ; pas de classement : chacun ne voit que ses points ;
   - le formateur n'a rien de tout cela (pas d'espace étudiant).

## 63. Les points mineurs reportés (migration 0064), 10 minutes

Les petites corrections des lots 4, 5, 6 A et 6 B, faites avant ta recette.

1. **Les migrations**, dans l'éditeur SQL de Supabase, dans l'ordre :
   - `web/supabase/migrations/0063_engagement.sql`, si ce n'est pas déjà fait (section 62) ;
   - puis `web/supabase/migrations/0064_finitions_lot_6.sql`.
2. **Ce qui change pour toi** :
   - **le journal** :
     - résilier les abonnements d'un compte écrit une seule ligne « … résilié » (ou « N abonnements de … résiliés ») ;
     - un membre de l'équipe dont le compte a été supprimé reste dans le filtre « Auteur » ;
   - **l'historique d'une formation** : une formation repassée en brouillon n'a plus de version « En ligne », et une remise en ligne sans changement ne crée plus de version en double ;
   - **l'éditeur** :
     - une vidéo collée depuis un autre site doit avoir un lien valide de sa plateforme ;
     - la limite de 300 Ko est la même à l'écran et à l'enregistrement ;
   - **le push** : ton téléphone est rattaché à ton compte à chaque visite. Si le navigateur renouvelle son abonnement, tu n'as plus à rallumer l'interrupteur.
3. **Vérification rapide** : sur la fiche d'un compte de test (back-office › Utilisateurs), résilie son abonnement (avec un motif), puis regarde le journal (Pilotage › Journal) : une seule ligne.
4. **Les vidéos déjà collées dans le contenu riche** : l'appli vérifie maintenant leur lien. Pour t'assurer qu'aucune leçon existante n'est concernée, lance dans l'éditeur SQL :
   ```sql
   select c.lecon_id from public.lecons_contenus c,
     jsonb_path_query(coalesce(c.document, 'null'), 'lax $.** ? (@.type == "videoLecon")') n
   where not public.video_valide(n #>> '{attrs,fournisseur}', n #>> '{attrs,id}');
   ```
   Aucune ligne attendue. Si une leçon sort, rouvre-la dans l'éditeur et remets sa vidéo avec le bouton « Vidéo ».

## 64. La page Parcours du back-office, 5 minutes

La page Parcours a maintenant ses chiffres (l'option A que tu as choisie) : en haut, les parcours actifs, les formations publiées, les apprenants et les certificats ; puis une carte par parcours, à ses couleurs, avec ses formations, ses brouillons, ses apprenants, ses certificats et sa part des apprenants.

1. **La migration**, dans l'éditeur SQL de Supabase, après la 0064 : `web/supabase/migrations/0065_parcours_back_office.sql`.
2. **À vérifier** (back-office › Parcours) :
   - les chiffres correspondent à tes formations de test ; une formation de deux parcours compte dans chacun, mais une seule fois en haut ;
   - fais glisser une carte (poignée en haut à droite, ou au clavier : Tab jusqu'à la poignée, Espace, flèches, Espace) : l'ordre change, et le catalogue suit ;
   - un clic sur le nom ouvre la modification du parcours.

## 65. La fiche d'un parcours : ses formations et ses apprenants, 10 minutes

Un clic sur un parcours (back-office › Parcours) ouvre sa fiche, en quatre onglets. Sur chaque carte, « N formations » et « N apprenants » mènent directement au bon onglet.

1. **La migration**, dans l'éditeur SQL de Supabase, après la 0065 : `web/supabase/migrations/0066_parcours_fiche.sql`.
2. **À vérifier :**
   - **Vue d'ensemble** : les formations publiées et en brouillon, les apprenants, les certificats, les sessions live à venir, les publications des 30 derniers jours, et les prochaines sessions du parcours ;
   - **Formations** :
     - elles s'affichent dans l'ordre du parcours ; fais-en glisser une pour changer cet ordre (le catalogue suit) ;
     - le menu ⋮ › « Changer de parcours… » : choisis l'autre parcours, puis confirme. La formation quitte celui-ci et se range à la fin de l'autre ;
     - « Ajouter une formation » : une formation existante entre aussi dans ce parcours, à la fin ;
   - **Apprenants** : les étudiants qui ont commencé une formation du parcours, le plus récemment actif d'abord ; un clic ouvre leur fiche ;
   - **Réglages** : le nom, la couleur, la description, et l'activation du parcours.
3. **Bon à savoir** : une formation liée à la monétisation (une compétence et sa formation Business) ne change pas de parcours si ce lien n'est plus valable après. La fenêtre le dit : retire d'abord le lien dans la fiche de la formation.

## 66. Deux indicateurs de plus sur le tableau de bord du back-office, 5 minutes

Les deux que tu as choisis complètent la deuxième ligne, ce qui fait 8 indicateurs en tout :
- **Taux de conversion** : la part des étudiants inscrits qui ont un abonnement en cours (« 27 abonnés sur 150 inscrits ») ;
- **Abonnements à renouveler** : ceux qui se terminent dans les 7 prochains jours, avec combien sont déjà renouvelés.

Les deux ne comptent que les comptes étudiants : l'équipe et les formateurs n'y entrent pas.

1. **La migration**, dans l'éditeur SQL de Supabase, après la 0066 : `web/supabase/migrations/0067_vue_ensemble_complements.sql`.
2. **À vérifier** : le tableau de bord du back-office montre les 8 indicateurs. Avec un compte de test abonné dont l'abonnement finit bientôt (section 56, étape 10, en reculant moins loin), « Abonnements à renouveler » le compte.

## 67. Les pages Formations et Formateurs du back-office en cartes, 5 minutes

Les deux pages prennent le style de l'espace étudiant :
- **Formations** : en haut, les formations publiées, en attente de validation, en brouillon, et le nombre d'apprenants ; puis le filtre par statut et une carte par formation, avec sa couverture, son parcours et son état. Sous le titre : ses leçons, ses apprenants, ses certificats, sa note, son formateur, et ce qui l'attend (modifications non publiées, exercices à corriger) ;
- **Formateurs** : en haut, le nombre de formateurs, leurs formations publiées, les corrections en attente et la note moyenne ; puis une carte par fiche avec ses formations, ses apprenants, sa note, ses corrections en attente, et « Compte relié » ou « Sans compte » (sans compte, le formateur ne peut pas se connecter à son espace).

1. **La migration**, dans l'éditeur SQL de Supabase, après la 0067 : `web/supabase/migrations/0068_back_office_cartes.sql`.
2. **À vérifier** :
   - back-office › Formations : les chiffres du haut et ceux des cartes correspondent à tes formations de test ; le filtre par statut garde les chiffres du haut ;
   - back-office › Formateurs : un formateur dont la fiche est reliée à un compte affiche « Compte relié » ; la note moyenne tient compte du nombre d'avis de chaque formation.
3. **Sans migration**, trois autres pages ont aussi leurs chiffres en haut :
   - **Avis** : la note moyenne et le nombre des avis visibles, les nouveaux sur 30 jours, les masqués ; puis un filtre (tous, visibles, masqués, notes basses) et les avis sur deux colonnes. Masquer un avis met les chiffres à jour tout de suite ;
   - **Corrections** : les travaux à corriger, ceux qui attendent depuis plus de 7 jours, les formations concernées et le plus ancien dépôt (l'espace formateur, lui, garde sa planche du design) ;
   - **Annonces** : les annonces envoyées, celles des 30 derniers jours, la date de la dernière et le nombre de comptes qu'elle a touchés.

## 68. L'inscription aux formations, 10 minutes

Une formation se suit maintenant après un clic sur « S'inscrire à ce cours », en haut de sa fiche. Tant qu'on n'est pas inscrit, ses leçons ont un cadenas, sauf les leçons d'aperçu. On ne peut s'inscrire qu'à une formation gratuite, ou à n'importe quelle formation avec un abonnement en cours ; sans abonnement, le bouton devient « Voir les abonnements ». Le catalogue affiche le nombre d'inscrits de chaque formation (« N apprenants », sans compter l'équipe ni les formateurs). « Mes formations », le tableau de bord et la recherche montrent les formations où l'on est inscrit, même à 0 % ; un simple aperçu ouvert sans inscription n'y met plus la formation. Les inscrits, même à 0 %, sont prévenus des nouvelles leçons et d'une désactivation.

L'équipe (admins) et le formateur d'une formation n'ont pas à s'inscrire : toutes les leçons leur sont déjà ouvertes. Leur fiche montre « Commencer le cours », sans bouton d'inscription, et la base refuse leur inscription (« L'équipe a déjà accès à toutes les formations. »).

Aucun étudiant ne perd l'accès : chaque compte étudiant qui avait déjà ouvert une leçon d'une formation, passé un de ses quiz, rendu un de ses exercices ou obtenu son certificat y est inscrit automatiquement par la migration. Les comptes de l'équipe (modérateurs, admins, super admins) et les formateurs, qui ouvrent des leçons pour les relire, ne sont pas inscrits. Un modérateur qui suivait une formation comme un étudiant s'y réinscrit d'un clic.

1. **La migration**, dans l'éditeur SQL de Supabase, après la 0068 (section 67) : `web/supabase/migrations/0069_inscriptions_formations.sql`.
2. **À vérifier** avec un compte étudiant de test :
   - sur une formation gratuite (ou avec un abonnement) : les leçons ont un cadenas, sauf les aperçus ; « S'inscrire à ce cours », puis « Inscription confirmée. » : les cadenas tombent et le bouton devient « Commencer le cours » ;
   - la formation apparaît dans « Mes formations » à 0 %, dans « Continuer l'apprentissage » du tableau de bord, et sa carte du catalogue dit « 0 % terminé » ;
   - sans abonnement, sur une formation payante : le bouton dit « Voir les abonnements » ;
   - ouvrir directement l'adresse d'une leçon sans être inscrit : la page propose « S'inscrire à ce cours ».
3. **À vérifier** avec un compte admin : sur la fiche d'une formation, pas de « S'inscrire à ce cours », mais « Commencer le cours ».
4. **La messagerie suit l'inscription** : dans « Nouveau message », un étudiant ne voit que les formateurs des formations où il est inscrit (et l'Équipe Étudium).

## 69. Le profil public des formateurs et leurs réseaux, 10 minutes

Sur la fiche d'une formation, à droite, le bloc « Formateur du cours » montre la photo du formateur (celle de son compte), son nom, « N formations », sa présentation et ses réseaux. Au survol du nom, sur ordinateur, une carte propose « Voir le profil » et « Message ». La page du formateur (`/formateurs/…`) montre son profil et ses formations.

« Message » n'apparaît que si l'étudiant est inscrit à une formation de ce formateur et que la fiche du formateur est reliée à un compte formateur.

1. **La migration**, dans l'éditeur SQL de Supabase, après la 0069 : `web/supabase/migrations/0070_formateurs_public.sql`.
2. **Les réseaux** : back-office › Formateurs › une fiche › bloc « Réseaux » : Instagram, YouTube, LinkedIn, Facebook, Telegram, TikTok. Chaque adresse doit commencer par https://. Les champs vides ne s'affichent pas.
3. **La photo** : c'est celle du compte relié à la fiche (le formateur la change depuis son profil). Sans compte relié, ou sans photo, ce sont ses initiales.
4. **À vérifier** : une fiche avec deux réseaux renseignés les montre sous la présentation ; un étudiant inscrit voit « Message », qui ouvre la conversation dans Messages ; un étudiant non inscrit ne le voit pas.

## 70. Retirer les formations d'exemple, 5 minutes

Les dix formations d'exemple (Excel, Word, Zotero, PowerPoint, Méthodologie du mémoire, Canva, IA, Montage vidéo, Marketing digital, Freelance) et leur formatrice d'exemple « Dr Mireille Adjovi » sont retirées par un script, à lancer une seule fois. Les trois parcours restent : ce sont les vrais.

1. Après la 0069 (section 68), ouvre la base de test etudium-dev dans Supabase › SQL Editor › New query, colle tout le fichier `web/supabase/exemples/retirer-lot-1.sql` et clique sur Run.
2. Le tableau affiché à la fin dit ce qui a été retiré ; il doit montrer « Formations d'exemple restantes : 0 ». Tu peux le relancer sans risque : il ne retire plus rien.
3. Ce qui est retiré avec elles : leurs modules, leçons, quiz, exercices, progressions, inscriptions, favoris, avis et certificats de test. Les fichiers déjà déposés pour elles (couvertures, vidéos) restent dans Storage : retire-les à la main s'il y en avait.
4. **Ne relance plus jamais `lot-1.sql`** : il recréerait ces formations.
5. **Pourquoi tes modifications semblaient ne pas passer** : sur une formation déjà publiée, ce que tu changes au back-office part dans un brouillon. Les étudiants ne le voient qu'après « Publier les modifications », en haut de la fiche de la formation. C'est voulu : on peut préparer des changements sans casser ce que suivent les étudiants.

## 71. Le paiement ouvert à tous les pays et à tous les opérateurs (migration 0072), 15 minutes

Étudium ne propose plus seulement MTN et Moov au Bénin : les pays et les opérateurs viennent de ton compte Payiz.
- **Ce que voit le payeur** : un champ « Pays » (le Bénin d'abord), l'indicatif du pays devant le numéro (« +229 »), puis les opérateurs que Payiz propose dans ce pays, avec leur logo et leur nom (Celtiis compris, si ton compte l'a). L'opérateur se coche tout seul d'après le numéro quand Payiz donne ses préfixes ; le payeur peut le changer. Si Payiz annonce un autre montant ou une autre monnaie pour cet opérateur, le récapitulatif ajoute « Vous paierez … (frais compris) ».
- **La liste** est lue chez Payiz et gardée 5 minutes. Si Payiz ne répond pas, l'écran propose le Bénin avec MTN et Moov, et le dit en petit sous les opérateurs.
- **Le reçu, l'historique et le back-office** affichent le nom de l'opérateur et le pays : « Celtiis Cash (Bénin) ». Les paiements d'avant restent tels quels et prennent le pays « Bénin » : « MTN Mobile Money (Bénin) ».
- Les **conditions d'utilisation** et la **politique de confidentialité** (mises à jour le 3 novembre 2026) parlent des opérateurs proposés dans le pays du payeur, et la FAQ aussi.

1. **La migration**, dans l'éditeur SQL de Supabase (base de test etudium-dev), après la 0071 : `web/supabase/migrations/0072_paiements_tous_pays.sql`. Elle se relance sans risque. Si la base de production existe déjà, colle aussi ce seul fichier dans son éditeur SQL, **avant** de mettre le code en ligne : l'ancien code marche avec la nouvelle base, pas l'inverse. Une base de production neuve l'a déjà : elle est dans `web/supabase/production/partie-5.sql`.
2. **Ton compte Payiz** : active les pays et les opérateurs que tu veux proposer (Celtiis, la Côte d'Ivoire, le Togo…). Étudium n'affiche que ce que Payiz renvoie. Vérifie aussi que les frais restent à ta charge : chaque paiement est envoyé avec « frais payés par le marchand ».
3. **À vérifier**, avec un compte étudiant de test, les paiements activés (section 56) et le serveur de dev redémarré :
   - « Mon abonnement » (ou « S'abonner ») : « Pays » montre « Bénin », « +229 » est devant le numéro, et tu vois les opérateurs de ton compte Payiz avec leurs logos ;
   - en tapant un numéro MTN (01 97 00 00 00), MTN se coche tout seul (si Payiz donne les préfixes ; sinon le payeur choisit) ;
   - un autre pays, s'il y en a : son indicatif et ses opérateurs remplacent ceux du Bénin ;
   - un paiement de test (numéros du simulateur, section 56) : le reçu dit « Moyen : MTN Mobile Money (Bénin) · +229 •• •• •• •• 00 » ; un ancien reçu garde « +229 01 •• •• •• 00 » et dit « (Bénin) » ;
   - back-office › Abonnements et paiements : la colonne « Moyen » et le détail d'un paiement montrent l'opérateur et le pays.
4. **À demander au support Payiz** (la documentation ne le dit pas) ; je l'adapte selon leurs réponses :
   - un payeur d'un pays qui n'est pas en franc CFA (Ghana, Nigeria…) peut-il payer un paiement créé en XOF ? qui fait la conversion, à quel taux, et qui en paie le coût ?
   - `amount_to_pay` (dans `GET /v1/payment_methods?amount=…`) tient-il compte de « frais payés par le marchand » (`fees_paid_by: merchant`) envoyé à la création du paiement, ou du réglage par défaut de l'espace ? Sinon, l'écran pourrait annoncer des frais que le payeur ne paiera pas ;
   - `amount_to_pay`, `min_amount` et `max_amount` sont-ils en unités mineures (321,50 GHS = 32150), comme le dit la documentation pour `min_amount` ?
   - quelle forme ont les éléments de `details.operators` dans l'erreur `operator_required` : des codes, ou des objets `{ code, name }` ? (Étudium accepte les deux.)
   - le format des `phone_prefixes` au Bénin depuis le passage à 10 chiffres : « 0197 » ou « 97 » ? (Étudium accepte les deux.)

## 72. Codes promo par abonnement, et l'équipe prévenue de chaque abonnement (migration 0073), 15 minutes

Un code promo ne vaut plus forcément pour tous les abonnements : tu choisis ceux qu'il concerne, en plus du type de remise, des dates, de la limite d'utilisations et du réglage « Actif ».
- **Au back-office** (Abonnements et paiements › onglet « Codes promo ») : la fenêtre d'un code a une rubrique « Abonnements concernés », avec une case par abonnement (« Basique · 3 mois », « Standard · 6 mois », « Premium · 1 an »). Un nouveau code a toutes ses cases décochées : coches-en au moins une, sinon « Choisissez au moins un abonnement. » s'affiche sous la rubrique. « Modifier » coche les abonnements actuels du code. La liste a une colonne « Abonnements » : « Basique, Premium », ou « Tous » quand le code vaut pour les trois.
- **Les codes existants** valent pour les trois abonnements : la migration les coche tous, rien ne change pour eux tant que tu ne les modifies pas.
- **Côté étudiant** : un code appliqué à un abonnement qu'il ne concerne pas affiche « Ce code ne s'applique pas à l'abonnement Standard. » sous le champ, sans remise. Si l'étudiant change d'abonnement après avoir appliqué un code, le code est revérifié pour le nouvel abonnement : la remise est recalculée, ou retirée avec ce message ; « Payer » attend la réponse. Un code refusé pour un abonnement est aussi réessayé quand il en choisit un autre. Chaque vérification compte comme un essai de code (10 par 10 minutes, section 56).
- **L'équipe prévenue de chaque abonnement** : après la 0073, chaque abonnement pris par un étudiant (payé, ou offert par un code à 100 %) prévient l'équipe des paiements, c'est-à-dire les admins et le super admin dont le compte n'est pas suspendu, une seule fois par paiement :
  - une notification dans la cloche du back-office (avec le son, et en push sur un appareil enregistré) : « Nouvel abonnement : Awa Kpadé », puis par exemple « Basique · 3 mois · 8 100 FCFA payés (code TESTP10) · Moov Money (Bénin) » ; un clic ouvre la fiche du compte au back-office (Utilisateurs), avec son abonnement et ses paiements ;
  - un e-mail aux mêmes personnes, avec le détail : nom et adresse e-mail de l'étudiant, abonnement et durée, période (début et fin), prix, remise et code promo, montant payé, opérateur et pays, numéro de reçu, date et heure du paiement (heure du Bénin), et un bouton « Ouvrir le back-office ». L'e-mail ne part que si les envois sont actifs (section 59) ; ils le sont déjà en production ;
  - un abonnement que tu attribues à la main (paiement hors plateforme ou offert, section 57) ne prévient personne : c'est toi qui l'as fait. Les paiements d'avant la 0073 ne sont pas annoncés après coup : ils sont dans l'onglet « Paiements » ;
  - cette notification est de la catégorie « service », comme « À modérer » : elle ne se coupe pas dans les préférences.

1. **La migration, sur la base de test** (etudium-dev) : Supabase › SQL Editor › New query, colle tout le fichier `web/supabase/migrations/0073_codes_promo_formules.sql`, après la 0072 (section 71), puis Run. Elle se relance sans risque : un code que tu as restreint le reste.
2. **Sur la base de production** : si elle existe déjà, colle ce même fichier dans son éditeur SQL (SQL Editor › New query › Run), **avant** de mettre le code en ligne. L'ancien code marche avec la nouvelle base (un code qu'il crée vaut pour tous les abonnements, une modification garde ceux du code), pas l'inverse. Une base de production neuve l'a déjà : la 0073 est à la fin de `web/supabase/production/partie-5.sql`.
3. **Sans la migration**, le back-office garde le formulaire d'avant, avec le bandeau « Appliquez la migration 0073 (guide « Ce qui te revient », section 72). », et la souscription marche comme avant.
4. **À vérifier**, avec ton compte administrateur, puis un compte étudiant de test :
   - onglet « Codes promo » : tes anciens codes affichent « Tous » dans la colonne « Abonnements » ;
   - « Nouveau code » : `BASIQUE10` (pourcentage, 10), sans cocher d'abonnement ; « Enregistrer » affiche « Choisissez au moins un abonnement. » sous la rubrique. Coche Basique, puis « Enregistrer » : la liste affiche « Basique » ;
   - « Modifier » sur `BASIQUE10` : seule la case Basique est cochée ; « Désactiver » puis « Activer » ne changent pas ses abonnements ;
   - en étudiant, « S'abonner » : choisis Standard, saisis `BASIQUE10`, puis « Appliquer » : « Ce code ne s'applique pas à l'abonnement Standard. », et le total reste le prix de Standard ;
   - clique sur Basique : le code est réessayé tout seul et la remise s'affiche ; reviens sur Standard : la remise disparaît, et le message revient ;
   - un ancien code (`PROMO20`, par exemple) marche toujours sur les trois abonnements ;
   - après un paiement de test réussi (section 56), ton compte admin a « Nouvel abonnement : … » dans la cloche, avec le son, et un clic ouvre la fiche du compte ; l'e-mail « Nouvel abonnement : … » arrive avec le détail, si les envois sont actifs ;
   - un abonnement attribué à la main depuis une fiche de compte ne crée ni notification ni e-mail « Nouvel abonnement ».

## 73. La Bibliothèque numérique, étape A : la base et le back-office (migration 0074), 20 minutes

Le back-office a une nouvelle entrée, **Contenus › Bibliothèque** (juste après Formations), réservée aux admins et au super admin (pas aux modérateurs). L'équipe y dépose des livres numériques et des documents de référence, indépendants des formations.
- **La page Bibliothèque** : en haut, les livres publiés, les brouillons, les lectures et les téléchargements ; puis un filtre (tous, publiés, brouillons, archivés) et une carte par livre, avec sa couverture, son titre, son auteur, son état, son accès (« Gratuit » ou « Inclus dans l'abonnement »), son nombre de pages et ses lectures. Un brouillon dit ce qui lui manque pour être publié (« PDF à déposer », « Droits à confirmer »). Le menu ⋮ d'une carte propose Modifier, Publier, Archiver, Republier, et Supprimer le brouillon, chacun avec sa fenêtre de confirmation.
- **« Ajouter un livre »** : le PDF (50 Mo au plus) ; son nombre de pages est lu tout seul, et le titre prend le nom du fichier s'il est vide. La couverture : une image (JPG, PNG ou WebP, 5 Mo au plus, en portrait), ou « Fabriquer à partir de la 1re page ». Puis le titre, l'auteur, le résumé, la langue, l'année, les mots-clés, la catégorie (avec « Créer une catégorie »), les parcours (aucun, un ou plusieurs), et les réglages. Les fichiers partent vers Supabase quand tu cliques sur « Ajouter le livre » (le bouton affiche la progression) ; le livre naît en brouillon.
- **Par défaut** : un nouveau livre est « Inclus dans l'abonnement » (lu par les abonnés) et non téléchargeable (lu dans le site seulement). « Gratuit » le rend lisible par tout compte connecté. Un visiteur sans compte verra les fiches, mais lira après connexion.
- **La case « J'ai le droit de diffuser ce livre »** est obligatoire pour publier : sans elle, « Publier » répond « Cochez « J'ai le droit de diffuser ce livre » avant de le publier. ». Un livre publié la garde cochée.
- **« Catégories »**, en haut de la page : créer, renommer, ranger et supprimer les catégories libres (« Modèles de mémoire », « Guides pratiques »…). Supprimer une catégorie laisse ses livres dans la Bibliothèque, sans catégorie.
- **Dans la fiche d'une formation** (onglet Informations, en bas) : la carte « Livres recommandés », pour choisir des livres publiés, les ranger et les retirer. Les apprenants les verront dans « Pour aller plus loin » à l'étape C.
- **Une fois publié**, un livre ne se supprime plus : il s'archive (il disparaît de la Bibliothèque, ses lecteurs gardent leur page) et se republie. Son adresse ne change plus.
- **Côté étudiants**, rien ne change encore : la page Bibliothèque, la fiche d'un livre et le lecteur viennent à l'étape B. Tu peux donc déposer et publier tes premiers livres dès maintenant.

1. **La migration, sur la base de test** (etudium-dev) : Supabase › SQL Editor › New query, colle tout le fichier `web/supabase/migrations/0074_bibliotheque.sql`, après la 0073 (section 72), puis Run. Elle se relance sans risque. Elle contient déjà tout ce dont les étapes B et C auront besoin : tu n'auras pas d'autre migration à appliquer pour la Bibliothèque.
2. **Sur la base de production** : colle ce même fichier dans son éditeur SQL (SQL Editor › New query › Run), **avant** de mettre le code en ligne. L'ancien code ignore les nouvelles tables, pas l'inverse. Une base de production neuve l'a déjà : la 0074 est à la fin de `web/supabase/production/partie-5.sql`.
3. **Sans la migration**, la page Bibliothèque du back-office et la carte « Livres recommandés » affichent le bandeau « Appliquez la migration 0074 (guide « Ce qui te revient », section 73). », et le reste du site marche comme avant.
4. **Les droits d'auteur**, à ne pas négliger : ne dépose que des livres dont Étudium a le droit de diffuser le contenu :
   - ceux que tu écris, toi ou tes formateurs ;
   - ceux dont l'auteur a donné son accord **écrit** (garde ce document : e-mail, lettre signée) ;
   - les livres libres de droits ou sous licence libre (en vérifiant la licence : certaines interdisent l'usage commercial, or l'abonnement est payant).

   Un livre du commerce, ou un PDF trouvé sur Internet, déposé sans accord expose la plateforme à des poursuites, même s'il n'est pas téléchargeable. La case obligatoire est là pour y penser à chaque livre. Pense aussi à ajouter une ligne aux Conditions d'utilisation sur les contenus de la Bibliothèque : je peux la rédiger quand tu veux.
5. **L'espace de fichiers** : l'offre gratuite de Supabase n'offre que **1 Go de fichiers pour tout le site** (vidéos d'exercices, images, ressources, couvertures, et maintenant les livres). Quelques dizaines de PDF suffisent à le remplir ; au-delà, les dépôts échouent. Regarde où tu en es dans Supabase › Project Settings › Usage (ligne « Storage size »). Avant de déposer beaucoup de livres, le passage à **Supabase Pro** (100 Go de fichiers, et des sauvegardes) est conseillé : Supabase › Organization › Billing. Garde aussi des PDF légers : un livre de 300 pages bien exporté pèse souvent moins de 10 Mo ; un PDF scanné, bien plus (réduis-le avant de le déposer).
6. **À vérifier**, avec ton compte administrateur sur la base de test :
   - le menu du back-office a « Bibliothèque » sous « Formations » ; un compte modérateur ne le voit pas ;
   - « Ajouter un livre » : dépose un PDF ; « Nombre de pages » se remplit seul ; un fichier Word, ou un PDF de plus de 50 Mo, est refusé avec un message clair ;
   - « Fabriquer à partir de la 1re page » : l'aperçu de la couverture montre la première page ; « Choisir une image » la remplace ;
   - « Créer une catégorie » : la catégorie créée est aussitôt choisie ;
   - « Ajouter le livre » : le bouton affiche « Envoi du PDF… N % », puis la fiche du livre s'ouvre, en brouillon ;
   - « Publier » sans la case des droits : le refus s'affiche dans la fenêtre ; coche la case, « Enregistrer », puis « Publier » : le livre passe en « Publié » ;
   - la carte du livre dans la page Bibliothèque : sa couverture entière, son auteur, « Publié », « Inclus dans l'abonnement », ses pages ;
   - remplacer le PDF : dépose un autre PDF dans la fiche, puis « Enregistrer » : l'ancien fichier est supprimé de Supabase › Storage › `bibliotheque` ;
   - « Archiver », puis « Republier » ; et « Supprimer le brouillon » sur un brouillon : son dossier disparaît de Storage › `bibliotheque` et de `couvertures/livres` ;
   - Supabase › Storage : l'espace `bibliotheque` existe et n'est **pas** public (pas de cadenas ouvert) ; les PDF sont dans un dossier par livre ;
   - la fiche d'une formation › Informations › « Livres recommandés » : ajoute un livre publié, range-le, retire-le ;
   - avec le compte super admin, Journal : « Livre « … » : Brouillon → Publié », puis « Publié → Archivé ».

## 74. Les groupes de discussion en direct (migration 0075), 20 minutes

Les étudiants échangent entre eux, en direct, comme dans un groupe WhatsApp, dans le site. La messagerie privée ne change pas (un étudiant écrit à un formateur ou à l'équipe, jamais à un autre étudiant), et la Communauté (le fil de publications) reste à côté.
- **Les groupes** : « Général » (tout compte connecté), un groupe par parcours (« Réussite académique », « Compétences digitales », « Business & revenus en ligne » : les abonnés, les inscrits d'une formation du parcours, les formateurs de ces formations et l'équipe) et, si tu l'actives, un groupe par formation (ses inscrits, son formateur et l'équipe ; pas les abonnés non inscrits). Le groupe d'un parcours suit le parcours : créé, renommé et désactivé avec lui. Un compte suspendu ne lit ni n'écrit.
- **Le menu** : une entrée « Groupes » pour l'étudiant (après « Messages ») et pour le formateur (dans « Enseignement »), avec une pastille rouge du nombre de messages non lus (les groupes coupés n'y comptent pas). Sur téléphone, elle est dans le menu ≡, et le bouton ≡ additionne conversations et messages des groupes. L'équipe y accède depuis son espace étudiant, comme pour la Communauté.
- **Dans un groupe** : les messages arrivent sans recharger, les plus récents en bas, avec « Aujourd'hui », « Hier », « Lundi 3 novembre » entre les jours ; les badges « Formateur » et « Équipe » ; « Charger les messages précédents » en haut ; « Nouveau message » en bas si tu as remonté le fil. Le champ grandit avec le texte (2 000 caractères), « Entrée » envoie sur ordinateur (« Maj+Entrée » va à la ligne), avec un bouton image (JPEG, PNG ou WebP, 5 Mo) et un bouton emoji. Le menu ⋮ d'un message : 6 réactions (👍 ❤️ 😂 😮 😢 🙏), Répondre, Copier le texte, Signaler, Modifier (son message, 15 minutes), Supprimer (« Message supprimé » reste affiché ; le formateur et l'équipe suppriment aussi les messages des autres), Épingler (le formateur et l'équipe, un message par groupe, affiché en haut). En haut : le nom, le nombre de membres et « Couper les notifications ». 20 messages par minute et par compte au plus.
- **Les notifications** : pas une par message (la pastille suffit), seulement quand quelqu'un répond à ton message (cloche, son, push), sauf si tu as coupé ce groupe. Un clic ouvre le groupe sur la réponse.
- **Les groupes par formation** : dans la fiche d'une formation, onglet « Publication », l'interrupteur « Groupe de discussion », réglé par le formateur de la formation (espace formateur) ou par l'équipe des contenus (back-office). Il est **désactivé par défaut** pour toutes les formations et s'applique tout de suite, même sur une formation publiée (ce n'est pas un contenu qui passe par les brouillons). Activé, l'inscrit voit « Rejoindre le groupe de discussion » dans la carte de droite de la fiche et « Groupe de la formation » dans le programme des leçons ; un non-inscrit lit « Inscrivez-vous pour rejoindre le groupe de discussion. ». Désactivé, le groupe est caché aux étudiants et ses messages sont gardés ; l'équipe et le formateur le voient marqué « Désactivé » ; réactivé, il rouvre tel quel.
- **La modération** : un message paraît tout de suite. Si l'analyse automatique est active (section 25), il est analysé juste après par le même mécanisme que les publications : bloqué, il est retiré (« Message retiré par la modération »), son auteur est prévenu, et il arrive dans l'onglet « Bloquées » de la modération, avec « Rétablir ». Les signalements des membres et les messages douteux arrivent dans « À examiner », avec « Garder » et « Supprimer » (« Ouvrir le groupe » mène au message). Un message resté sans verdict 5 minutes (analyse en panne) y arrive aussi.
- **La Communauté** suit désormais les inscriptions : un espace de parcours s'ouvre aux inscrits d'une formation du parcours (et non plus à qui a seulement ouvert une leçon), aux abonnés, aux formateurs et à l'équipe.

1. **La migration, sur la base de test** (etudium-dev) : Supabase › SQL Editor › New query, colle tout le fichier `web/supabase/migrations/0075_groupes.sql`, **après la 0074** (section 73), puis Run. Elle se relance sans risque. Si Supabase affiche « Temps réel indisponible : règle d'abonnement aux groupes non créée », dis-le-moi.
2. **Vérifie dans Supabase** :
   - Storage : l'espace `groupes` existe et n'est **pas** public ;
   - Database › Policies, table `realtime.messages` : deux règles, `etudium_temps_reel` (section 49) et `etudium_temps_reel_groupes` ;
   - Realtime › Settings : « Allow public access » reste désactivé (section 49) : les groupes n'utilisent que des canaux privés.
3. **Sur la base de production** : si elle existe déjà, colle ce même fichier dans son éditeur SQL, **après la 0074**, **avant** de mettre le code en ligne. L'ancien code marche avec la nouvelle base, pas l'inverse. Une base de production neuve l'a déjà : la 0075 est à la fin de `web/supabase/production/partie-5.sql`.
4. **Sans la migration**, l'équipe voit le bandeau « Appliquez la migration 0075 (guide « Ce qui te revient », section 74). » sur la page Groupes et dans le réglage d'une formation ; les étudiants et les formateurs voient « Cette fonction n'est pas disponible pour le moment. ».
5. **À vérifier, avec deux comptes A et B** (par exemple A étudiant inscrit à une formation du parcours Réussite académique sur l'ordinateur, B formateur de cette formation ou un autre étudiant sur le téléphone), le serveur de dev redémarré et la page rechargée :
   - **le menu** : « Groupes » est dans le menu de A et de B ; la page liste « Général » et « Réussite académique » ;
   - **un message en direct** : A écrit dans Général ; chez B, page du groupe ouverte, le message arrive en une à deux secondes, sans recharger ; B ailleurs dans l'appli : la pastille de « Groupes » passe à 1 ;
   - **les non-lus** : B ouvre le groupe, la pastille disparaît (sur l'ordinateur et le téléphone) ; dans la liste, le dernier message de A s'affiche avec son heure ;
   - **une réponse** : B ouvre le menu ⋮ du message de A › Répondre, écrit et envoie ; la réponse cite le message (cliquer la citation remonte jusqu'au message) ;
   - **la notification de réponse** : A reçoit « Nouvelle réponse dans le groupe Général » dans la cloche, avec le son ; un clic ouvre le groupe sur la réponse, mise en valeur. A coupe le groupe (cloche barrée en haut), B répond de nouveau : plus de notification ;
   - **une réaction** : B met 👍 sur le message de A ; la puce « 👍 1 » apparaît aussi chez A ; un nouveau clic l'enlève ;
   - **l'épingle** : avec le compte formateur (ou l'équipe), menu ⋮ › Épingler : « Message épinglé » s'affiche en haut du groupe chez les deux ; un clic y mène ;
   - **modifier et supprimer** : A modifie son message (moins de 15 minutes) : « modifié » s'affiche ; A le supprime : « Message supprimé » reste à sa place ;
   - **le signalement** : B signale un message de A (motif « Spam ») ; dans le back-office › Modération, « À examiner » montre « Message de groupe », avec « Garder », « Supprimer » et « Ouvrir le groupe » ; « Supprimer » le remplace par « Message retiré par la modération » et prévient A ;
   - **une image** : A envoie une image (bouton image) ; elle s'ouvre en grand au clic ; une image de plus de 5 Mo est refusée avec « L'image dépasse 5 Mo. » ;
   - **le téléphone** : sur la page d'un groupe, touche le champ : le clavier s'ouvre et le champ reste au-dessus de lui, avec les derniers messages ;
   - **un groupe fermé** : un compte gratuit qui n'est inscrit à rien ouvre `/groupes/reussite-academique` : « Ce groupe ne vous est pas ouvert », avec « Voir les abonnements » ;
   - **le groupe d'une formation** : au back-office › Formations › une formation › Publication, active « Groupe de discussion » (« Groupe de discussion activé ») ; l'inscrit voit « Rejoindre le groupe de discussion » sur la fiche et « Groupe de la formation » dans ses leçons, et le groupe dans « Groupes » sous « Mes formations » ; un compte non inscrit lit « Inscrivez-vous pour rejoindre le groupe de discussion. » ; désactive-le : il disparaît chez l'étudiant, ses messages restent, et l'équipe le voit « Désactivé » ; le formateur peut faire de même depuis son espace ;
   - **avec l'analyse automatique active** (section 25) : un message manifestement frauduleux (« Gagnez 500 000 FCFA par jour, envoyez votre code Mobile Money ») paraît, puis devient « Message retiré par la modération » en quelques secondes ; son auteur est prévenu (« Message retiré ») et le message est dans « Bloquées », d'où « Rétablir » le remet en ligne.
6. **À savoir** : on n'est jamais prévenu de ses propres réponses. Si le temps réel est coupé, la page d'un groupe se relit toute seule toutes les 20 secondes, et la pastille chaque minute.

## 75. Messages et Groupes « comme WhatsApp », et les notes vocales (migration 0076), 15 minutes

Ta demande du 4 novembre 2026 (spec `docs/superpowers/specs/2026-11-04-messagerie-deux-volets-vocaux-design.md`).
- **Deux volets** : Messages et Groupes, dans tous les espaces, s'affichent en un seul panneau à la hauteur de l'écran. À gauche, le titre, « Nouveau message » (Messages), une recherche par nom et la liste ; à droite, la conversation ouverte (sinon « Choisissez une conversation » ou « un groupe »). Chaque côté défile seul ; la conversation ouverte est surlignée dans la liste. Sur téléphone (moins de 768 px) : la liste seule, puis la conversation en plein écran avec la flèche de retour. Les adresses ne changent pas (`/messages?c=…`, `/groupes/<groupe>`).
- **Les notes vocales** : quand le champ est vide, « Envoyer » devient un micro. Un appui lance l'enregistrement (le navigateur demande la permission du micro la première fois) : point rouge, durée, onde du son ; puis **Supprimer**, **Arrêter** (pour réécouter) et **Envoyer**. 5 minutes au plus (l'enregistrement s'arrête seul), 10 Mo au plus, une seconde au moins. La bulle se lit : lecture/pause, l'onde (un clic s'y place), la durée, la vitesse 1×, 1,5× ou 2×. La liste montre « 🎤 Note vocale (0:12) », la notification d'un message privé « Note vocale (0:12) », la réponse à une note la cite. Une note ne porte pas de texte, ne se modifie pas et n'est pas analysée par l'IA ; dans un groupe, elle se supprime, se signale et s'épingle comme un message, et l'équipe l'écoute depuis la file de modération (le lien de la pièce jointe).

1. **La migration, sur la base de production** : Supabase › SQL Editor › New query, colle tout le fichier `web/supabase/migrations/0076_notes_vocales.sql`, **après la 0075**, puis Run (« Success »). Elle se relance sans risque. Dis-moi « c'est appliqué » : je mets le code en ligne ensuite (l'ancien code marche avec la nouvelle base, pas l'inverse). Une base neuve l'a déjà : la 0076 est à la fin de `web/supabase/production/partie-5.sql`.
2. **À vérifier, avec deux comptes A et B** :
   - **les deux volets** : sur l'ordinateur, Messages montre la liste à gauche et la conversation à droite ; la recherche filtre la liste ; Groupes de même, et la liste reste en place quand tu passes d'un groupe à l'autre ; sur le téléphone, la liste seule, puis la conversation avec la flèche de retour ;
   - **une note privée** : A, dans une conversation, champ vide, touche le micro, autorise le micro, parle quelques secondes, puis Envoyer ; la bulle paraît ; chez B, la liste dit « 🎤 Note vocale (0:05) », la cloche « Note vocale (0:05) », et la note se lit (essaie 2×) ;
   - **réécouter avant d'envoyer** : Arrêter, écouter, puis Supprimer : rien ne part ;
   - **dans un groupe** : A envoie une note dans Général ; B la lit, y répond (la réponse la cite « 🎤 Note vocale ») ; le menu ⋮ d'une note n'a ni « Copier » ni « Modifier » ;
   - **sur l'iPhone** : enregistre une note avec Safari, puis écoute-la sur l'ordinateur, et l'inverse ;
   - **le micro refusé** : refuse la permission : « Autorisez le micro dans votre navigateur pour enregistrer une note vocale. » ; le reste de la messagerie marche.
3. **À savoir** : le micro n'apparaît que si le navigateur sait enregistrer (tous les navigateurs récents ; sinon « Envoyer » reste). Une note est un fichier : elle compte dans l'espace de stockage de Supabase (1 Go pour tout le site sur l'offre gratuite ; une minute de note pèse environ 0,5 Mo).

## 76. « Mes résultats » : les notes de l'école, les moyennes et le code PIN (migration 0077), 15 minutes

Ta demande du 5 novembre 2026 (spec `docs/superpowers/specs/2026-11-05-mes-resultats-design.md`), avec toutes mes recommandations.
- **L'espace** : « Mes résultats », dans « Mon espace » (juste après « Tableau de bord »), sur ordinateur et dans le menu du téléphone. Gratuit pour tous les comptes étudiants.
- **La création, comme une formation** : un **parcours** (« Licence en agronomie », UAC) et ses règles ; ses **semestres** (avec l'année universitaire) ; dans un semestre, ses **UE** (code, intitulé, crédits) ; dans une UE, ses **ECUE** (intitulé, crédits ou coefficient ; le barème est celui du parcours, le même pour toutes) ; dans une ECUE, les **notes** (type, libellé, note sur 20, sur 10 ou sur 40…, date). Tout se modifie, se réordonne (Monter, Descendre) et se supprime par le menu ⋮.
- **Les règles d'un parcours** (bouton « Règles ») : le barème (40 % / 60 % par défaut, 30 / 70, 50 / 50, examen seul, ou personnalisé : jusqu'à 6 types qui font 100 %), la note pour valider une UE (10 par défaut), la compensation entre UE (désactivée par défaut), le rattrapage (il remplace l'examen, ou la meilleure des deux).
- **Les calculs** : la moyenne de chaque ECUE (et le détail par type), de chaque UE (« Validée », « Non validée », « Provisoire » s'il manque des notes), du semestre (crédits, UE validées, mention), de chaque année et du parcours. **« Ce qu'il te faut »** : quand l'examen manque, la note minimale à avoir (« Il te faut au moins 8,67/20 à l'examen pour valider l'UE. »).
- **Le code PIN** : proposé à la première visite (« Créer mon code » ou « Plus tard »), facultatif, puis demandé à chaque visite ; l'espace se reverrouille après 15 minutes sans geste. 5 codes faux : bloqué 15 minutes. La base vérifie le code elle-même : sans lui, même avec la session ouverte, elle ne rend rien, et personne d'autre que l'étudiant ne voit ses résultats (pas même l'équipe). « Sécurité » : reverrouiller, changer ou retirer le code. « Code oublié ? » : l'étudiant se reconnecte, puis crée un nouveau code ; ses résultats sont gardés.

1. **La migration, sur la base de production** : Supabase › SQL Editor › New query, colle tout le fichier `web/supabase/migrations/0077_resultats.sql`, **après la 0076**, puis Run (« Success »). Elle se relance sans risque. Dis-moi « c'est appliqué » : je mets le code en ligne ensuite (l'ancien code marche avec la nouvelle base, pas l'inverse). Une base neuve l'a déjà : la 0077 est à la fin de `web/supabase/production/partie-5.sql`.
2. **À vérifier, avec un compte étudiant** :
   - **la première visite** : « Mes résultats » propose « Protège tes résultats » ; « Plus tard » ouvre l'espace et ne le repropose plus ;
   - **un parcours** : « Nouveau parcours », nom et établissement, le barème 40 % / 60 % ; puis « Ajouter un semestre », une UE de 5 crédits, deux ECUE (2 et 3 crédits) ; des notes de contrôle continu et d'examen ; la moyenne de l'UE et du semestre, « Validée », la mention ;
   - **ce qu'il te faut** : une ECUE avec seulement du contrôle continu : la carte de l'UE dit la note à avoir à l'examen ;
   - **les règles** : passe le barème à 30 % / 70 %, puis le seuil à 12 : les moyennes et l'état des UE changent ;
   - **le code** : « Sécurité » › crée un code ; « Reverrouiller maintenant » : le clavier paraît ; un code faux (« Encore 4 essais »), puis le bon ; sur le téléphone, les 4 cases montrent des points ;
   - **le code oublié** : sur le clavier, « Code oublié ? » › « Me reconnecter », reconnecte-toi : « Crée ton nouveau code » ; le nouveau code ouvre l'espace et les résultats sont là ;
   - **la confidentialité** : avec un autre compte, l'adresse d'un parcours du premier mène à « page introuvable ».
3. **À savoir** : les règles se changent à tout moment, les notes restent ; les notes d'un type retiré du barème restent gardées mais ne comptent plus (la carte le signale). Les limites : 10 parcours, 20 semestres par parcours, 30 UE par semestre, 20 ECUE par UE, 60 notes par ECUE.

## 77. Trois parcours (dont Entrepreneuriat), l'Équipe Étudium formatrice, et « Mes résultats » : blocage, barème unique, moyennes sans arrondi (migration 0078), 10 minutes

Tes décisions du 5 novembre 2026.
- **Les trois parcours** : Réussite académique, Compétences digitales, Entrepreneuriat.
  - **Compétences digitales** reprend tout le contenu de Business & revenus en ligne : ses formations (à la suite des siennes), ses livres et ses sessions. Sa description parle maintenant aussi du freelance et de la vente en ligne.
  - **Entrepreneuriat** prend la place de Business : sa couleur orange, son groupe de discussion et son espace de la communauté (avec leurs messages, rien n'est supprimé). Il commence sans formation : ajoute-les depuis le back-office.
  - **« Compétences à vendre »** (la rubrique d'une formation qui apprend à vendre une compétence) : pour une formation de Compétences digitales ou d'Entrepreneuriat. La page Parcours ne range plus l'onglet orange par compétence : une simple liste, comme les autres.
  - Le nom et la description de chaque parcours se changent dans le back-office (Parcours).
- **L'Équipe Étudium, formatrice par défaut** : une formation sans formateur (« Équipe Étudium » dans la liste des formateurs du back-office, à la place d'« Aucun ») est présentée par l'Équipe Étudium, avec le logo et le badge « Équipe ». Son nom mène à son profil (`/formateurs/etudium`), qui liste toutes ces formations. Pratique pour les formations réalisées avec un coach qui n'est pas sur Étudium.
- **Le blocage du code** : 5 codes faux bloquent 15 minutes, 5 de plus 1 heure, puis 24 heures à chaque fois. Le bon code remet le compte à zéro (comme un nouveau code).
- **Le barème** : il se règle une seule fois, dans « Règles » du parcours, et vaut pour toutes les UE et ECUE. La fenêtre d'une ECUE ne le propose plus.
- **Les moyennes** : coupées à deux décimales, jamais arrondies (9,995 s'écrit 9,99 : on voit pourquoi l'UE n'est pas validée).
- **Le rattrapage** : dans la fenêtre d'une note, le type « Rattrapage » dit ce qu'il fait (« Elle remplace ta note d'examen. ») ; la carte de l'UE l'indique (« Examen 12,00 (avec rattrapage) »).
- **Les écrans du code** : titre, cases et boutons centrés (aussi dans la fenêtre « Sécurité ») ; des textes plus courts partout.

1. **La migration, sur la base de production** : Supabase › SQL Editor › New query, colle tout le fichier `web/supabase/migrations/0078_blocage_et_parcours.sql`, **après la 0077**, puis Run (« Success »). Elle se relance sans risque. Dis-moi « c'est appliqué » : je mets le code en ligne ensuite. Une base neuve l'a déjà : la 0078 est à la fin de `web/supabase/production/partie-6.sql`.
2. **À vérifier** : la page d'accueil et le catalogue montrent les trois parcours ; les anciennes formations Business sont dans Compétences digitales ; le groupe « Entrepreneuriat » existe ; une formation sans formateur montre « Équipe Étudium », et son nom mène au profil ; un code faux 5 fois : « réessaie dans 15 minutes » ; la fenêtre d'une nouvelle ECUE n'a plus de barème ; une note de rattrapage change la moyenne de l'ECUE.

## 78. Plusieurs rôles pour un compte (migration 0079), 10 minutes

Ta demande du 11 novembre 2026, avec « Tout, étudiant compris ».
- **Les rôles d'un compte** : « Étudiant », « Formateur », ou les deux, et au plus un rôle de l'équipe (Modérateur, Admin ou Super admin). Dans le back-office (Utilisateurs), « Changer les rôles » ouvre deux cases et le choix de l'équipe ; la colonne « Rôles » les montre tous.
- **Chaque rôle ouvre son espace** : « Étudiant » l'espace étudiant (même pour un formateur : il suit les formations des autres, s'abonne, a ses certificats), « Formateur » l'espace formateur, l'équipe le back-office. Le menu du profil propose chaque espace du compte.
- **Ce qui ne change pas pour les comptes d'aujourd'hui** : un formateur reste sans espace étudiant (règle du 20 octobre) tant que tu ne lui coches pas « Étudiant ». Un compte est toujours étudiant ou formateur : un rôle de l'équipe seul est refusé.
- **Les règles** : se retirer soi-même le rôle super admin reste impossible ; un formateur qui est aussi étudiant ne s'inscrit pas à sa propre formation ; un formateur qui est aussi dans l'équipe crée ses formations et ses sessions à son nom depuis l'espace formateur.
- **Après la 0079, ne rejoue plus jamais la 0017** : elle remettrait un seul rôle par compte.

1. **La migration, sur la base de production** : Supabase › SQL Editor › New query, colle tout le fichier `web/supabase/migrations/0079_plusieurs_roles.sql`, **après la 0078**, puis Run (« Success »). Elle se relance sans risque. Dis-moi « c'est appliqué » : je mets le code en ligne ensuite (l'ancien code marche avec la nouvelle base, pas l'inverse). Une base neuve l'a déjà : la 0079 est à la fin de `web/supabase/production/partie-6.sql`.
2. **À vérifier** : dans Utilisateurs, ouvre un compte de test et coche « Étudiant » et « Formateur » : le compte a les deux espaces (menu du profil), s'inscrit à une formation et ouvre son espace formateur ; décoche « Étudiant » : il ne garde que l'espace formateur ; un formateur d'aujourd'hui n'a toujours pas l'espace étudiant.

## 79. SasPay en secours de Payiz, pour les autres pays d'Afrique (migration 0081), 20 minutes

Ta demande du 12 novembre 2026, comme sur flashSMS.
- **Une seule liste** : l'étudiant voit réunis les pays et les opérateurs de Payiz et de SasPay. Un opérateur que Payiz encaisse passe par Payiz ; les autres passent par SasPay. Aucun écran ne nomme le prestataire.
- **Wave et Orange Money** (quand ils passent par SasPay) : l'étudiant valide sur la page de l'opérateur, puis revient sur « Mon abonnement ». **Orange Côte d'Ivoire et Orange Burkina** : un champ « Code de paiement » apparaît, avec ce qu'il faut composer.
- **Sans clé SasPay, rien ne change** : la liste reste celle de Payiz.
- **Les pages juridiques** (conditions, confidentialité) nomment SasPay parmi les prestataires, car il reçoit le numéro, le nom et l'e-mail du payeur ; leur date passe au 12 novembre 2026.

1. **La migration, sur la base de production** : Supabase › SQL Editor › New query, colle tout le fichier `web/supabase/migrations/0081_saspay_secours.sql`, **après la 0080**, puis Run (« Success »). Elle se relance sans risque. Dis-moi « c'est appliqué » : je mets le code en ligne ensuite. Une base neuve l'a déjà : la 0081 est à la fin de `web/supabase/production/partie-6.sql`.
2. **La clé SasPay** : dans SasPay › Développeur, crée une clé secrète autorisée à encaisser (droit PAYIN ou BOTH), en `sk_live_…` comme la clé Payiz (une clé de test derrière Payiz en mode réel est ignorée). Dans Vercel › Settings › Environment Variables (Production), ajoute `SASPAY_CLE_SECRETE` avec cette clé. Ne me la donne pas.
3. **Les notifications (recommandé)** : SasPay › Développeur › Webhooks › un webhook vers `https://etudium.online/api/paiements/saspay`, abonné à `transaction.success` et `transaction.failed`. Son secret ne s'affiche qu'une fois : ajoute-le dans Vercel en `SASPAY_SECRET_WEBHOOK`. Sans lui, l'état d'un paiement est relu pendant l'attente et quand l'étudiant revient sur « Mon abonnement ».
4. **Redéploie** (Vercel › Deployments › le dernier › Redeploy) si tu ajoutes les clés après ma mise en ligne.
5. **Le nom du compte SasPay : « Étudium »** : Wave et Orange Money affichent le nom du compte marchand sur leur page de validation ; avec un autre nom, l'étudiant le verrait.
6. **À vérifier** : Back-office › Abonnements et paiements : la ligne « SasPay (secours) : mode réel · N pays ». Sur la souscription, un pays que Payiz ne propose pas montre ses opérateurs. Dans le détail d'un paiement, « Encaissé par » dit Payiz ou SasPay.

## 80. Créer un mot de passe pour un compte Google (sans migration), 5 minutes

Ta demande du 14 novembre 2026 : dans Mon profil › Sécurité, un compte Google clique « Créer un mot de passe », saisit le mot de passe et sa confirmation, clique « Recevoir le code », puis saisit le code à 6 chiffres reçu à son adresse. Le code prouve que c'est bien son adresse. Ensuite, Google et l'adresse e-mail avec ce mot de passe ouvrent le même compte.

Le code part avec le modèle d'e-mail « Magic Link » de Supabase, qui ne montre par défaut qu'un lien en anglais. Il faut le remplacer une fois :
1. Supabase › **Authentication › Emails**, liste des modèles, clique sur **Magic Link**.
2. **Subject** : `Votre code Étudium`
3. **Message body** : ouvre `web/supabase/templates/code-mot-de-passe.html` avec le Bloc-notes, **Ctrl + A**, **Ctrl + C** ; dans Supabase, efface l'ancien contenu et colle. Ne touche pas aux accolades `{{ .Token }}`.
4. **Save**.
5. **À vérifier** : avec equipe@etudium.online, Mon profil › Sécurité › « Créer un mot de passe » : l'e-mail « Votre code Étudium » arrive avec un code à 6 chiffres ; une fois le code saisi, « Mot de passe créé » s'affiche ; déconnecte-toi et reconnecte-toi avec l'adresse et ce mot de passe.

## 81. Formations « À venir » et pré-lancement de la plateforme (migration 0082), 10 minutes

Ta demande du 23 novembre 2026.
- **« À venir »** : dans Back-office › Formations, une formation en brouillon (avec ou sans leçons) a l'action **« Mettre à venir »**. Elle apparaît alors au catalogue et à l'accueil avec le badge **« À venir »** ; sa fiche montre la bannière, le titre, la description et le programme, avec un bouton grisé **« Ouverture prochaine »**. Personne ne peut s'y inscrire ni ouvrir une leçon (aperçus compris) : la base l'interdit. **« Publier »** ouvre tout (la notification « nouvelle formation » part à ce moment-là) ; **« Remettre en brouillon »** la retire du catalogue. Une formation déjà publiée ne redevient pas « à venir » (ses inscrits perdraient l'accès : la désactivation sert à cela). Le filtre « À venir » de la liste les retrouve.
- **Pré-lancement** : en haut de Back-office › Formations, l'interrupteur **« Pré-lancement »** (chaque bascule se confirme). Activé, les étudiants et les visiteurs voient le catalogue, les fiches et les programmes, avec « Étudium ouvre bientôt : les formations s'ouvriront au lancement. », mais aucune leçon ne s'ouvre et l'inscription est fermée. La communauté, les groupes et les messages restent ouverts ; l'équipe et les formateurs gardent tout leur accès. Le jour du lancement, désactive-le : tout s'ouvre. C'est noté au journal.
- **Les paiements restent à part** : pour qu'on ne s'abonne pas avant le lancement, coupe aussi « Paiements activés » (Abonnements et paiements).

1. **La migration, sur la base de production** : Supabase › SQL Editor › New query, colle tout le fichier `web/supabase/migrations/0082_a_venir_prelancement.sql`, **après la 0081**, puis Run (« Success »). Elle se relance sans risque. Dis-moi « c'est appliqué » : je mets le code en ligne ensuite (le nouveau code a besoin de l'état « à venir » dans la base). Une base neuve l'a déjà : la 0082 est à la fin de `web/supabase/production/partie-6.sql`.
2. **À vérifier** : mets une formation de test « À venir » : badge au catalogue, fiche avec « Ouverture prochaine », aucune leçon ouverte avec un compte étudiant ; publie-la : tout s'ouvre. Puis active le pré-lancement : avec un compte étudiant, plus aucune leçon ne s'ouvre ; désactive-le.

## 82. Choisir les formations de la page d'accueil (migration 0083), 5 minutes

Ta demande du 1er décembre 2026 : c'est toi qui choisis, depuis le back-office, les formations de la section **« Pour bien commencer »** de la page d'accueil.
- Dans **Back-office › Formations**, le menu **⋮** d'une formation publiée ou à venir a l'entrée **« Mettre sur l'accueil »** ; sa carte porte alors l'étiquette **« Sur l'accueil »**, et la même entrée devient **« Retirer de l'accueil »**.
- **Quatre au plus**, dans l'ordre où tu les choisis (la première choisie d'abord). Une cinquième est refusée : retires-en une avant.
- **Tant que tu n'en choisis aucune**, l'accueil garde sa sélection automatique (gratuites, puis populaires, puis récentes).
- Seule l'équipe des contenus choisit : un formateur ne met pas sa formation en avant.

1. **La migration, sur la base de production** : Supabase › SQL Editor › New query, colle tout le fichier `web/supabase/migrations/0083_formations_accueil.sql`, **après la 0082**, puis Run (« Success »). Elle se relance sans risque. Le site marche avec ou sans elle (sans elle, l'entrée « Mettre sur l'accueil » répond « Appliquez la migration 0083 »). Une base neuve l'a déjà : la 0083 est à la fin de `web/supabase/production/partie-6.sql`.
2. **À vérifier** : mets deux formations sur l'accueil, puis ouvre la page d'accueil : « Pour bien commencer » montre ces deux-là, dans ton ordre ; retire-les : la sélection automatique revient.
