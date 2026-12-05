AAKAIRI - Android APK

Ce projet contient l'application web AAKAIRI et sa configuration Capacitor Android.

Pour obtenir l'APK :
1. Créez un dépôt GitHub et envoyez-y tous les fichiers de ce dossier.
2. Ouvrez l'onglet Actions du dépôt.
3. Lancez le workflow "Build AAKAIRI APK" avec "Run workflow" (ou poussez sur main).
4. À la fin du workflow, ouvrez l'exécution réussie puis téléchargez l'artefact "AAKAIRI-APK".
5. Extrayez le ZIP téléchargé et installez app-debug.apk sur Android.

Remarques :
- L'application utilise Supabase et des bibliothèques cartographiques chargées depuis Internet.
- Une connexion Internet est nécessaire pour la connexion, les données cloud et les fonds de carte.
- Le plugin GPS natif Capacitor est inclus.
- L'APK debug est destiné aux essais et à l'installation manuelle. Une version signée release sera nécessaire pour une distribution officielle.
