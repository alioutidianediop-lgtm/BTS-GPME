# QG Révisions

Application web pour préparer le BTS GPME et une entrée en contrôle de gestion.

[Ouvrir le site](https://alioutidianediop-lgtm.github.io/BTS-GPME/) ou [voir un exemple rempli](https://alioutidianediop-lgtm.github.io/BTS-GPME/?demo) avec des données inventées.

![QG Révisions](partage.png)

## Ce qu'on y fait

On suit son programme sur une feuille de route où chaque case est une fiche, un quiz ou un cas. Les fiches vues reviennent après 3, 7, puis 21 jours. Les questions ratées repassent en premier. Trois examens blancs chronométrés ont leur barème sur 20. Un coach vocal fait travailler l'oral en français et en anglais.

## Technique

HTML, CSS et JavaScript dans `index.html`, sans dépendance ni étape d'installation. `manifest.webmanifest` et `sw.js` permettent d'installer le site et de l'ouvrir hors connexion.

La progression reste dans le navigateur. L'export et l'import de la page « Sauvegarde et liens » servent à changer d'appareil.

La correction des réponses et le coach demandent une clé Gemini personnelle, enregistrée seulement dans le navigateur. Les textes et les enregistrements partent alors chez Google. Ne mets jamais de clé dans ce dépôt.

Polices : Bricolage Grotesque et Instrument Sans, licence SIL Open Font.
