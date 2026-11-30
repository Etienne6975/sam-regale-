# Site Vitrine Maraîcher — Version Fusionnée (Supabase + Netlify)

Cette version combine votre socle existant (Supabase Auth + `is_admin()`, multi-pages, carte Leaflet + Nominatim, polices locales `Fraunces`/`Inter`, mentions légales RGPD, `/ping`) avec les nouvelles fonctionnalités :

- **Navigation en 5 onglets clairs** : *Accueil*, *Nos récoltes* (`recoltes.html` dédié aux produits et filtres), *Le Domaine*, *Marchés & horaires* (`marches.html` dédié aux horaires et à la carte Leaflet) et *Contact*.
- **Onglet `Messages` dans `/admin`** : lecture des messages envoyés depuis la page Contact, compteur de non-lus, bouton *Marquer comme lu*, réponse rapide par email et suppression.
- **Bouton `Réserver →` sur chaque produit** : redirige vers `/contact` en pré-remplissant automatiquement l'objet et le message.
- **Filtres par catégorie** (*Légumes, Fruits, Aromates, Paniers, Autres*) sur la page *Nos récoltes*.
- **Bandeau d'annonce dynamique** tout en haut du site (éditable dans *Textes & photos → Général*, masqué automatiquement s'il est vide).
- **Aperçu photo en direct** avant l'ajout d'un produit + feuille de style complète `css/admin.css`.

## Mise en place en 2 étapes

### 1. Exécuter la migration SQL dans Supabase (non-destructive)
Ouvrez votre projet Supabase → **SQL Editor** → **New query**, collez le contenu de `supabase-migration.sql` puis cliquez sur **Run**.  
Aucune donnée existante n'est supprimée ou modifiée.

*(Le site fonctionne déjà même avant cette étape : les filtres et la boîte de réception s'activent automatiquement dès que le script est exécuté.)*

### 2. Déployer sur Netlify
Déployez directement le dossier `site-maraicher-v2` (ou le fichier `site-maraicher-v2.zip`) sur Netlify :
- `_headers` et `_redirects` sont déjà nommés correctement (sans `.txt`).
- L'arborescence `/css/`, `/js/`, `/fonts/` correspond à tous les chemins HTML.

## Nouveautés v2_5

- **Bandeau « Ouvert maintenant / Aujourd'hui / Prochaine vente »** (accueil et page Marchés) : calculé automatiquement à partir des horaires saisis dans *Textes & photos → Marchés & horaires* (une ligne par lieu : `Mardi : Marché de la Vieille Ville — 7h à 13h`). Fonctionne avec « Mardi et vendredi », « Du mardi au jeudi », « Tous les jours ». Heure de Paris.
- **Itinéraire** : Google Maps + Apple Plans sur chaque point de vente (carte et liste).
- **Calendrier de saison** (page *Nos récoltes*) : onglet admin **Calendrier**, un produit = 12 boutons de mois. Le mois en cours est mis en avant et la liste « En ce moment » se génère seule.
- **Recettes de saison** (page `recettes.html`, nouveau lien dans le menu) : onglet admin **Recettes** (titre, durée, personnes, ingrédients, étapes, photo, mois, brouillon/publiée). Données structurées Google « Recipe » ajoutées automatiquement.
- Menu mobile (burger) activé en dessous de 960 px (6 liens dans la navigation).

### Mise en service v2_5
1. Si ce n'est pas déjà fait : exécuter `supabase-migration.sql` (v2_4).
2. Exécuter **`supabase-migration-v2_7.sql`** dans le SQL Editor de Supabase (crée `calendrier_saison`, `recettes`, 15 produits de saison et une recette d'exemple à adapter).
3. Redéployer le dossier sur Netlify.

## v2_6 : finitions visuelles

- **Boutons unifiés** : un seul système (hauteur, rayon, ombre légère, flèche automatique) avec variantes `btn-primary` (plein), `btn-ghost` (contour), `btn-light` (sur fond vert), `btn-sm`. Les liens texte (`link-arrow`) et les filtres suivent le même style ; « Réserver » devient une petite pastille.
- Bandeau « ouvert aujourd'hui » repensé (bouton « Voir la carte » intégré).
- Corrections : trait parasite sous le texte des cartes, prix « Prix sur étal » coupé sur deux lignes, espaces insécables avant `? ! : ;` (même pour les textes saisis dans l'admin), lien « Répondre » de l'admin (`@` conservé), photos avec dimensions (moins de décalage au chargement), contraste des petits titres.
- La page Recettes affiche « Les premières recettes arrivent bientôt » tant que la migration v2_5 n'est pas exécutée (au lieu d'une erreur).

## v2_7 : « Qui sommes-nous » et galerie photos

- La page **Le Domaine** devient **Qui sommes-nous** (`/qui-sommes-nous`, l'ancienne adresse `/exploitation` redirige automatiquement). Tout se modifie dans l'admin, onglet **Textes & photos → Qui sommes-nous** : introduction, *Notre histoire* (texte, signature, photo portrait), jusqu'à 4 **chiffres clés** (ex : « 2018 / année d'installation »), citation, textes de culture. Les blocs *Notre histoire* et *Chiffres* n'apparaissent que lorsqu'ils sont remplis.
- Nouvel onglet admin **Galerie** : ajout de plusieurs photos d'un coup, légende, ordre (◀ ▶), suppression. Elles s'affichent dans « En images » avec agrandissement (flèches du clavier, Échap pour fermer).
- La ligne « Cueilli le matin même · Sans chimie de synthèse · 100 % circuit court » a été retirée de l'accueil.
- **SQL** : `supabase-migration-v2_7.sql` remplace l'ancien fichier v2_5 (il contient aussi le calendrier et les recettes). À exécuter après `supabase-migration.sql`, relançable sans risque.

## Nouveautés v2_8 — Réservation de plusieurs produits en un seul message
- Sur chaque fiche produit : bouton « + Ajouter », puis sélecteur de quantité (− / +) avec l'unité du produit (kg et litre par demi-unité, les autres par unité).
- Barre flottante « N produits dans ma réservation » → page Contact.
- Page Contact : récapitulatif modifiable (quantités, retrait d'un produit, « Tout retirer »), champ « Marché ou jour de retrait », total indicatif si tous les prix sont renseignés. Un seul message est envoyé, avec la liste complète (visible dans l'admin, onglet Messages).
- La sélection est mémorisée sur l'appareil du visiteur ; les produits devenus indisponibles sont retirés automatiquement.
- Aucun paiement en ligne. Aucune modification de la base : le fichier SQL reste `supabase-migration-v2_7.sql`.

## Nouveautés v2_9 — Page 404
- `404.html` : page « Ce légume n'a pas poussé ici » aux couleurs du site (Netlify l'affiche automatiquement pour toute adresse inconnue). Non indexée par Google. Aucune modification de la base.

## Nouveautés v2_10
- Formulaire de contact : champ « Objet » supprimé (l'objet est déduit : « Réservation de produits » si des produits sont choisis, sinon « Question générale » ; il reste visible dans l'admin).
- `403.html` : page « Cette parcelle est réservée ». Les fichiers techniques (`supabase-migration*.sql`, `README.md`) renvoient cette page 403 via `_redirects` pour ne pas être lisibles publiquement. Si vous ajoutez un nouveau fichier .sql, ajoutez une ligne équivalente dans `_redirects`.
- Finitions : grilles produits/recettes qui remplissent la largeur, images produit plus basses sur mobile, ligne d'accroche de l'accueil sans retour à la ligne bancal, espacement entre sections resserré.

## Nouveautés v2_11 — Points de vente : plus de coordonnées à saisir
- Admin → Points de vente : saisir l'adresse puis « Localiser » place automatiquement le point (OpenStreetMap/Nominatim) et ouvre une mini-carte.
- Sur la mini-carte : un clic ou un glissement du repère ajuste la position (utile pour un marché sans numéro de rue). Latitude/longitude restent disponibles dans « Coordonnées (avancé) ».
- Aucune modification de la base.

## Nouveautés v2_12
- Suppression de tous les emojis et pictogrammes (onglets de l'admin, boutons, messages de confirmation) pour un rendu plus sobre. Les croix de fermeture utilisent le signe typographique « × ».

## Nouveautés v2_13 — Suggestions d'adresse dans l'admin
- Points de vente : en écrivant dans « Adresse » (3 lettres minimum), des suggestions s'affichent (Géoplateforme de l'État pour la France, puis OpenStreetMap/Photon pour le reste, ex. Suisse). Choisir une suggestion remplit l'adresse et place le point. Clavier : flèches, Entrée, Échap.
- Le bouton « Localiser » reste disponible en secours. Aucune modification de la base.

## Nouveautés v2_14
- Suggestions d'adresse : la liste s'affiche maintenant au-dessus de la mini-carte et les résultats sont classés en priorité autour de vos points de vente existants (Annecy par défaut).
- Page de connexion de l'admin refondue : carte centrée avec logo, bouton « Afficher/Masquer » le mot de passe, état « Connexion en cours… », messages d'erreur distincts (identifiants incorrects / connexion impossible), barre d'erreur vide masquée, lien « Retour au site ».

## Nouveautés v2_15 — Nouveau design (bloc « v3 » à la fin de css/style.css)
- Ombres douces superposées (variables --shadow-sm / --shadow / --shadow-lg), courbes d'animation naturelles (--ease-out, --ease-soft, --ease-spring).
- Apparition progressive des sections au défilement, sans bibliothèque (fonction setupReveal dans js/site.js). Désactivée si le visiteur a demandé « réduire les animations ».
- En-tête qui s'ombre au défilement, boutons avec reflet et effet d'appui, cartes qui s'élèvent au survol, halo doux sur les champs, entrées animées de l'accueil et des en-têtes de page, barre de réservation et visionneuse animées.
- Pour modifier le rythme : changer la durée des transitions dans le bloc « v3 » ; pour désactiver l'apparition au défilement : retirer l'appel setupReveal() en bas de js/site.js.

## Nouveautés v2_16 — Identité « maison » et formes moins arrondies
- Arrondis réduits sur tout le site (cartes, boutons, champs, barre de réservation, bandeau du jour, admin).
- Souligné dessiné à la main sous un mot du titre de l'accueil : par défaut « de saison » ; pour le changer, entourez un mot d'astérisques dans le titre (admin → Textes & photos), par exemple « Des légumes *de saison*, cultivés près d'Annecy ». Il se dessine une fois au chargement.
- Séparateur en sillon ondulé (très lent) sous le haut de chaque page, et sections sur fond vert très pâle à bords ondulés (accueil, calendrier de saison).
- Icônes au trait fin (courge, poireau, carotte) sur les trois cartes de l'accueil, à la place des numéros.
- Aucune modification de la base. Tout est dans css/style.css (bloc « v4 »).


## v2_17 — Alignements et cadrage
- Pied de page sur les mêmes 3 colonnes que les cartes ; photo du haut collée au bord droit du contenu (le cadre décoratif passe à gauche/en bas).
- Carte et liste des points de vente à la même hauteur (liste défilante au besoin) .
- Légende du calendrier alignée sur le bord gauche du contenu. Aucun changement de base de données.


## v2_18 — Angles plus carrés
- Tous les arrondis ramenés à ~4 px (boutons, cartes, champs, photos, carte, encarts) pour un rendu plus net. Aucun changement de base de données.

## v3_0 — Refonte « carnet de ferme »
- Nouvelle direction artistique : fond papier crème, encre vert très sombre, filets fins à la place des cartes, angles à 2 px max, plus aucune ombre.
- Typographies : Newsreader (titres), Inter (texte), IBM Plex Mono réservée aux données pratiques (prix, jours, horaires, lieux). Polices hébergées dans `/fonts` (Fraunces retirée).
- Supprimés : sur-titres en capitales, vagues et sillons, flèches, pastilles de statut, étiquette sur la photo, cartes de valeurs avec icônes, bloc vert avec pousse, cadre décalé autour des photos.
- Accueil : hero asymétrique, étal sans cartes, bloc « ferme » photo + texte (réutilise les textes « Un sol vivant » / photo « exploitation_photo » de l'admin), horaires en liste à filets (jour / lieu / horaire).
- Horaires : le texte « Jour : Lieu — 7h à 13h » est maintenant découpé en lieu + horaire (mono). Le soulignement `*mot*` devient une mise en italique.
- Nom unifié : en-tête, pied de page et mentions légales utilisent tous le champ « site_nom » (les champs « footer_nom » et « legal_editeur » ne s'affichent plus). Aucun changement de base de données.

## v3_1 — Retouches accueil
- Grille produits sur 3 colonnes pleine largeur (2 sur tablette, 1 sur mobile) ; l'accueil affiche 3 produits.
- Prix à gauche, bouton « + Ajouter » compact à droite (fond #ECE8DF, survol encre foncée) ; le sélecteur de quantité garde le même style.
- Une ligne de description est toujours présente (« Vendu au kg », « Vendu à la pièce »… si aucune description) pour garder les fiches alignées.
- Bandeau « Une question, une commande ? » avant le pied de page.

## v3_2 — Filets plus doux
- Tous les filets et bordures de séparation en gris-beige #DDD8CC ; plus de ligne au-dessus des titres de section (seulement de l'espace).

## v3_3
- Bouton secondaire (« Qui sommes-nous »…) : fond beige doux sans contour noir, survol encre foncée. L'accueil masque la ligne d'horaires sans jour (« Sur commande uniquement »).

## v3_4
- Admin : « Voir le site » (fond crème, texte foncé) et « Se déconnecter » (transparent, filet crème) lisibles sur la barre verte.
- Micro-interactions CSS : zoom 1.02 des photos au survol (500 ms), apparition au défilement (fondu + 10 px, 400 ms, une seule fois), transitions 200 ms sur liens/boutons ; désactivées avec prefers-reduced-motion.
- Performance : photo du hero en eager + fetchpriority high, autres images lazy + async ; scripts différés ; Leaflet chargé uniquement sur la page Marchés, sans bloquer ; préchargement de la police Newsreader (Fraunces retirée).

## v3_4
- Admin : « Voir le site » (fond crème, texte foncé) et « Se déconnecter » (transparent, filet crème) lisibles sur la barre verte.
- Micro-interactions CSS : zoom 1.02 des photos au survol (500 ms), apparition au défilement (fondu + 10 px, 400 ms, une seule fois), transitions 200 ms sur liens/boutons ; désactivées avec prefers-reduced-motion.
- Performance : photo du hero en eager + fetchpriority high, autres images lazy + async ; scripts différés ; Leaflet chargé uniquement sur la page Marchés, sans bloquer ; préchargement de la police Newsreader (Fraunces retirée).

## v3_5
- Numéros de téléphone espacés automatiquement (0785748578 devient 07 85 74 85 78, +33 géré).
- Qui sommes-nous : « Des saisons respectées » sur deux colonnes (titre / texte).
- Titre de la page Marchés : le texte vient de l'admin (clé marches_titre) ; à corriger dans Textes & photos.

## v3_6 — Accueil épuré
- L'accueil ne garde que : l'accroche « de saison », la ferme (« Un sol vivant ») et le bandeau contact. Retirés : prochain marché, grille de produits, horaires (déjà dans leurs onglets).

## v3_7 — Référencement et partage
- Balises title / description (maraîcher, légumes de saison, Loudun, Trepeaux, vente au marché), canonical, Open Graph + Twitter card, image de partage 1200x630 (images/og-image.jpg), données structurées LocalBusiness, sitemap.xml, robots.txt.
- URL de base utilisée : https://spectacular-griffin-b61a75.netlify.app — à remplacer (find/replace dans *.html et sitemap.xml/robots.txt) si un nom de domaine est ajouté.
- Titre de la page Marchés fixé dans le code (« Marchés & Points de vente »).
- Textes par défaut « Annecy » remplacés par « Loudun ».

## v3_8 — Admin installable (PWA)
- `manifest.json` (nom « Admin — Le Maraîcher », start_url `/admin`, standalone, thème #1A241E), icônes dans `/icons` (192, 512, maskable, apple-touch 180), balises manifest / apple-mobile-web-app dans `admin.html`.
- `sw.js` (portée `/admin`) : met en cache uniquement CSS, polices et icônes. Pages, scripts, Supabase et API passent toujours par le réseau. Bouton « Installer l'application » dans la barre admin (Chrome/Edge/Android).
- iPhone : Safari → Partager → « Sur l'écran d'accueil ».
- Photos : redimensionnement automatique à 1200 px max, JPEG qualité 82 % (fond blanc) avant l'envoi ; champs `accept="image/*"` (appareil photo ou galerie sur téléphone).
- Confort tactile : boutons et champs ≥ 44 px, police 16 px (pas de zoom iOS), marges de sécurité (encoche), aucun défilement horizontal.
