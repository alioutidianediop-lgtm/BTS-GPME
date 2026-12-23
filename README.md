# QG Révisions

Application web pour préparer le BTS GPME et une entrée en contrôle de gestion.

[Ouvrir le site](https://alioutidianediop-lgtm.github.io/BTS-GPME/) ou [voir un exemple rempli](https://alioutidianediop-lgtm.github.io/BTS-GPME/?demo) avec des données inventées.

![QG Révisions](partage.png)

## Ce qu'on y fait

En arrivant, trois choix : réviser dix minutes, passer un examen blanc, voir ses points faibles.

Excel s'apprend depuis zéro, en treize étapes, dans un tableur intégré qui comprend les formules françaises. Chaque réponse est recalculée avec d'autres chiffres. Viennent ensuite le contrôle de gestion, avec les écarts pas à pas, et l'essentiel de Power BI.

Pour le BTS, il y a des fiches, des calculs aux chiffres toujours nouveaux et des ateliers guidés : comparer des documents, argumenter, raisonner en droit, construire un document unique.

Le studio de voix fait travailler l'oral sans clé ni compte. Il s'appuie sur la reconnaissance vocale du navigateur, disponible dans Chrome et Edge. Le son peut être traité par le service vocal du navigateur.

## Technique

HTML, CSS et JavaScript dans `index.html`, sans dépendance ni étape d'installation. `manifest.webmanifest` et `sw.js` permettent d'installer le site et de l'ouvrir hors connexion.

La progression reste dans le navigateur. L'export et l'import de la page « Sauvegarde et liens » servent à changer d'appareil.

La correction par IA et le coach libre sont en option. Ils demandent une clé Gemini personnelle, enregistrée seulement dans le navigateur. Les textes et les enregistrements partent alors chez Google. Ne mets jamais de clé dans ce dépôt.

Polices : Bricolage Grotesque et Instrument Sans, licence SIL Open Font.
