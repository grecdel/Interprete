# Interprète — mémoire du projet pour Claude Code

Ce fichier est lu automatiquement par Claude Code au démarrage.

## Le projet
Prototype d'assistance journalistique : une bulle ouvre un volet latéral (micro et transcription, propos à vérifier,
sources, relances, dossier d'enquête, OSINT). Versions Android, Fedora (.rpm) et AppImage, publiées dans les Releases
GitHub (dernière : 0.7.0, Linux seulement ; l'APK Android 0.7 attend une clé de signature, la 0.6 reste proposée).
Publier une version : bouton « Publier une version » (Actions) ou `release.yml`. Le dépôt est **public**.
- Serveur Python : `server.py`, `osint.py` ; ordinateur : `desktop/`, `desktop_backend.py` ; Android : `android/` ;
  interface : `static/` ; tests : `tests/`.
- Documents : `docs/USAGE.md`, `docs/INSTALLATION.md`, `docs/DEVELOPMENT.md`, `docs/ANDROID.md`, `docs/DESKTOP.md`,
  `docs/OSINT.md`, `docs/EVOLUTION.md`, `docs/SECURITY_AUDIT.md`, notes de version `docs/RELEASE-*.md`.
- Principe : Interprète propose des pistes et des sources, jamais de verdict ; la rédaction garde la responsabilité
  du recoupement.

## Le propriétaire
- Répondre **toujours en français**, avec des mots simples, sans jargon.
- Il **ne programme pas** : il supervise. Expliquer ce qui a été fait et ce qu'il va voir, montrer des captures quand c'est visuel.
- PC sous **Linux Fedora** (navigateur Brave) et téléphone **Android** ; il lance souvent Claude Code depuis son téléphone.
- Une conversation (session) par projet.

## Règles de travail
- Branche principale : **`main`**. Une session qui travaille sur une autre branche intègre son travail dans `main`
  quand il est fini et vérifié, pour que la branche principale reste à jour.
- Auteur des commits : `grecdel <grecdel@users.noreply.github.com>`.
- **Aucun secret** (jeton, mot de passe, clé privée) dans le code, le dépôt, les journaux ou la conversation ;
  ne jamais demander au propriétaire de coller un secret dans la conversation.
- Vérifier soi-même (tests, captures) avant de dire qu'une chose marche ; dire franchement ce qui n'a pas pu être essayé.
- Les images du README (`docs/images/`) sont de vraies captures de l'appli, avec des données fictives : les refaire avec
  `node scripts/capture_readme.cjs` quand l'interface change. Aucune image générée par IA.
- Mettre à jour ce fichier quand une décision du propriétaire change le projet.
