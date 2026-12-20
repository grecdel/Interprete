# Interprète 0.7.0 — une bulle vivante, un volet épuré

La bulle devient une sphère de particules vivante, aux couleurs de chacune des cinq ambiances : une sphère en points, des rubans de fils lumineux et un anneau de poussière. Au repos, elle respire lentement ; pendant l’écoute, elle s’incline et sa surface ondule avec la voix ; pendant l’analyse, ses particules s’accélèrent et des ondes la balaient ; quand une relance est prête, elle libère une gerbe de lumière puis retrouve son calme. Sur un appareil sans processeur graphique matériel, ou si le rendu devient trop lent, une bulle simple reste en place, et la préférence système de réduction des mouvements est respectée.

## Pendant l’interview

- **La bulle est le bouton du micro** quand le volet est ouvert. La grande carte « Écouter un reportage » laisse place à une pastille sous la ligne d’état.
- **Relance rapide provisoire** : une question à poser s’affiche en quelques secondes, avant toute recherche et sans verdict, puis cède la place à la vérification sourcée. Elle coûte un petit appel en plus ; on peut la désactiver dans le menu « + ».
- **Niveau de preuve** en trois crans sur chaque carte : aucun site, un seul site, sources recoupées, recoupées et datées. Il dépend des sources jointes, pas de l’assurance du modèle.
- **Sources qui se recopient** : quand plusieurs sources reprennent une même dépêche ou un même communiqué, la carte l’indique et le niveau de preuve redescend à 1.
- **Transcription en direct sur une ligne**, dépliable d’un toucher.
- **Relance prête sur la bulle fermée** : la question s’affiche à côté de la bulle jusqu’à la réouverture du volet.
- **Ambiance rangée dans les Réglages** (bouton curseurs de l’en-tête) : par défaut, elle suit le mode clair ou sombre du système (Pastel ou Sombre) ; on peut aussi la fixer. Nouvelle ambiance **Feu**.
- **Raccourcis sur ordinateur** : Espace pour écouter ou mettre en pause, Ctrl+K pour vérifier une phrase, Échap pour fermer.

## Enregistrer et filmer

- **L’enregistrement fonctionne dans tous les navigateurs.** Brave bloque la reconnaissance vocale intégrée, si bien que l’écoute s’arrêtait aussitôt lancée : le son passe désormais par le service de transcription local, comme dans l’application de bureau. Chrome garde sa reconnaissance instantanée et bascule tout seul si elle échoue.
- **Filmer l’interview** (menu « + ») : avec la caméra, ou en filmant un écran ou une fenêtre avec son son (une émission, une visioconférence). La vidéo reste sur l’appareil ; seul le son est transcrit. Chaque phrase garde son moment dans la vidéo.
- **Revoir avec la transcription** : après le tournage, la vidéo s’affiche avec les phrases transcrites ; une phrase touchée ramène au passage. La vidéo s’enregistre en un fichier, et le compte rendu HTML exporté dans le même dossier la lit et relie chaque phrase à son moment.

## Avant et après

- **Préparer l’interview** (menu « + ») : interlocuteur, sujet, date, propos attendus à vérifier à l’avance, mots et chiffres à surveiller, jusqu’à trois pièces du dossier. Ce contexte accompagne les recherches sans jamais servir de preuve. Un mot surveillé déclenche une vérification immédiate.
- **Relire et corriger la transcription** dans l’archive : le texte entendu est conservé et chaque correction est journalisée dans le compte rendu.
- **Dossier de preuves** : un fichier HTML autonome, sans script, à transmettre à la rédaction : propos, verdicts, niveau de preuve, relances, sources, extraits, limites, pièces et corrections.

## Fiabilité et sécurité

- Le service local de l’application de bureau redémarre s’il s’arrête et prévient l’utilisateur. La clé n’est plus transmise par variable d’environnement.
- Le mode web refuse les requêtes dont l’hôte n’est pas la machine locale (protection contre le DNS rebinding).
- Les annotations d’une pièce ne sont plus écrasées par une extraction PDF ou OCR en cours.
- La fenêtre flottante garde le dossier, l’atelier OSINT et le thème.
- Android ne peut plus livrer la réponse d’une page précédente à une nouvelle demande.
- Sur ordinateur, les sources réellement consultées par la recherche sont retenues comme sur Android ; une adresse inventée reste refusée.
- Application de bureau : plus de rechargement accidentel par Ctrl+R, plus d’outils de développement dans la version distribuée.
- Ambiances foncées (Sombre, Matrix, Feu) : la carte « Interprete remonte aux sources… », les boutons d’export de l’archive, les extraits et les pastilles de sources étaient illisibles (texte clair sur fond clair) ; ils suivent maintenant l’ambiance. Les petits textes gris les plus pâles des ambiances claires sont assombris.
- Bulle : plus de carré visible autour d’elle sur fond sombre ; sur les ambiances claires (Pastel, Enquête), ses couleurs sont renforcées pour qu’elle reste visible.

## Installation

- Android 8+ : l’APK de la 0.7 sera ajouté à cette version dès qu’il sera signé ; en attendant, la 0.6 reste disponible. La bulle au-dessus des applications utilise le nouveau rendu à partir d’Android 13.
- Fedora : ouvrir `Interprete-0.7.0-linux-x86_64.rpm` d’un double-clic et choisir Installer ; Interprète rejoint les applications.
- Autres Linux x86_64 : rendre `Interprete-0.7.0-linux-x86_64.AppImage` exécutable, puis le lancer. Une archive portable `.tar.gz` est également fournie.
- Les sommes SHA-256 et les informations de signature Android accompagnent les fichiers.

Prototype : les conclusions et les sources doivent être contrôlées avant un usage journalistique.
