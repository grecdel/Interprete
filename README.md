<p align="center"><img src="docs/assets/icon.png" width="64" alt="Icône Interprète"></p>
<h1 align="center">Interprète</h1>
<p align="center"><strong>Gardez le fil de l’interview. Retrouvez les sources. Préparez votre prochaine question.</strong></p>
<p align="center">
  <a href="https://github.com/grecdel/Interprete/releases/download/v0.6.0/Interprete-0.6.0-android.apk">Android (version 0.6)</a> ·
  <a href="https://github.com/grecdel/Interprete/releases/download/v0.7.0/Interprete-0.7.0-linux-x86_64.rpm">Télécharger pour Fedora</a> ·
  <a href="https://github.com/grecdel/Interprete/releases/download/v0.7.0/Interprete-0.7.0-linux-x86_64.AppImage">Autres Linux</a> ·
  <a href="docs/INSTALLATION.md">Installation</a> ·
  <a href="docs/USAGE.md">Utilisation</a>
</p>

Une **bulle discrète** ouvre un **volet latéral** : le micro, les propos à vérifier et les sources restent à portée de main. Un dossier rassemble les documents ; un tableau d’enquête aide à relire les connexions après l’échange.

![La bulle d’Interprète, agrandie, à côté du volet latéral qui affiche une affirmation, ses sources et une question de relance](docs/images/accroche.png)

*La bulle (agrandie) et le volet latéral, en ambiance sombre. Données fictives de démonstration. La disposition varie selon la plateforme et la taille d’écran.*

> **Prototype d’assistance journalistique.** Interprète propose des pistes, des sources et des relances. La rédaction garde la responsabilité du recoupement ; aucun verdict automatique n’est infaillible.

> **Nouveau dans la 0.7** : une bulle vivante qui réagit à la voix, une relance rapide avant les sources, un niveau de preuve sur chaque carte, la préparation de l’interview, la correction de la transcription et un dossier de preuves à partager. [Voir les notes de version](docs/RELEASE-0.7.0.md).

## Les fonctions en images

> Ces images sont de vraies captures de la version 0.7, prises dans l’application en marche. Les propos, les analyses et les sources qu’elles montrent sont des **exemples fictifs** (adresses `example.org`) : aucune vraie recherche n’a été lancée pour les produire.

### Une bulle vivante

![La bulle dans ses quatre états : au repos, à l’écoute, en recherche, relance prête](docs/images/bulle-etats.png)

La bulle montre ce que fait l’assistant. De gauche à droite : au repos, à l’écoute, en pleine recherche, puis quand une question de relance est prête.

### Écouter et transcrire

<img src="docs/images/ecouter.png" width="340" alt="Le volet pendant l’écoute : la phrase entendue s’affiche et la recherche de sources démarre">

Un clic sur « Écouter » : ce qui est dit s’affiche sur une ligne, et la recherche de sources démarre toute seule.

### Examiner une affirmation

<img src="docs/images/verifier.png" width="346" alt="Une carte : l’affirmation, ce que disent les sources, le niveau de preuve, une question de relance et les sources à consulter">

Chaque affirmation reçoit une carte : ce que disent les sources, un niveau de preuve en trois crans, une question pour rebondir et les liens à ouvrir. La rédaction garde la main : ce sont des pistes à relire, pas un jugement.

### La relance prête, même volet fermé

<img src="docs/images/relance-prete.png" width="353" alt="Volet fermé, la question de relance s’affiche à côté de la bulle">

Volet réduit, la bulle signale qu’une question est prête. Dans le navigateur, la question s’affiche à côté d’elle.

### Une première piste en quelques secondes

<img src="docs/images/relance-rapide.png" width="340" alt="Une carte provisoire, marquée « rien n’est encore vérifié », avec une première question de relance">

Avant même les sources, une question provisoire apparaît. Elle est clairement marquée : rien n’est encore vérifié.

### Tous les outils derrière le bouton « + »

<img src="docs/images/menu-outils.png" width="358" alt="Le menu des outils : filmer, dossier d’enquête, outils de lecture, sources publiques, préparation">

Filmer l’interview, ouvrir le dossier d’enquête, expliquer un terme, chercher dans les sources publiques ou préparer l’échange.

### Préparer l’interview

<img src="docs/images/preparer.png" width="360" alt="Le formulaire de préparation : interlocuteur, sujet, date, propos attendus, mots à surveiller">

Avant l’échange, on note l’interlocuteur, le sujet, les propos attendus et les mots à surveiller. Un mot surveillé déclenche une recherche immédiate.

### Filmer l’interview, puis la revoir

| Pendant le tournage | Après : revoir avec la transcription |
|---|---|
| <img src="docs/images/filmer.png" width="320" alt="Le volet pendant le tournage, avec l’aperçu vidéo et le témoin REC"> | <img src="docs/images/revoir-video.png" width="470" alt="La vidéo et les phrases transcrites ; une phrase ramène au passage"> |

On filme avec la caméra, ou on filme un écran. Ensuite, un clic sur une phrase ramène la vidéo au bon moment. La vidéo reste sur l’appareil. *Sur ces captures, la mire verte de test du navigateur remplace la caméra.*

### Relire et corriger la transcription

<img src="docs/images/corriger.png" width="340" alt="L’archive : un fragment corrigé, avec le texte entendu à l’origine">

Une phrase mal entendue se corrige en deux gestes. Le texte entendu à l’origine reste noté.

### Le dossier de preuves

<img src="docs/images/dossier-de-preuves.png" width="600" alt="Le dossier de preuves : propos, niveau de preuve, relance, sources, extraits et limites">

Un fichier à transmettre à la rédaction : les propos, le niveau de preuve, les relances, les sources et les limites.

### Le compte rendu et la carte des connexions

![Le compte rendu de la session, avec la transcription horodatée](docs/images/compte-rendu.png)

![La carte : propos d’origine, affirmations examinées et sources citées, reliés entre eux](docs/images/carte-des-connexions.png)

Après l’interview, le compte rendu rassemble ce qui a été entendu. La carte relie les propos, les affirmations et les sources ; un trait rouge signale deux déclarations à comparer. Le [tableau d’enquête](#après-linterview--le-tableau-denquête) en donne une version façon liège et fils rouges.

### Le dossier d’enquête

<img src="docs/images/dossier-enquete.png" width="600" alt="Une pièce du dossier : son empreinte, ses notes et le texte extrait du PDF">

Les documents restent sur l’appareil, avec leur empreinte et vos notes. Le texte d’un PDF ou d’une image est extrait sur place, sans envoi.

### Chercher dans les sources publiques

<img src="docs/images/osint.png" width="600" alt="La recherche dans les sources publiques, avec une notice à conserver dans le dossier">

Huit sources publiques s’interrogent depuis le dossier (data.gouv.fr, Wikidata, Crossref…). Une notice utile se garde d’un clic. *Ici, une notice d’exemple.*

### Jargon et calcul

<img src="docs/images/outils-de-lecture.png" width="360" alt="Les outils de lecture : explication du jargon, calcul d’une variation, recherche d’une citation">

Un glossaire explique les termes techniques, un calculateur contrôle un pourcentage, et une comparaison retrouve une citation dans un texte. Ces outils fonctionnent sans Internet.

### Cinq ambiances

![Le même volet dans les cinq ambiances : Pastel, Sombre, Matrix, Enquête et Feu](docs/images/ambiances.png)

Pastel, Sombre, Matrix, Enquête et Feu. Par défaut, l’ambiance suit le mode clair ou sombre du système ; la bulle prend les couleurs de l’ambiance.

## Le volet latéral : l’essentiel pendant l’échange

Sur grand écran, le volet vise environ un quart de la largeur, avec une largeur minimale pour rester lisible. Sur téléphone, il s’adapte à l’écran. La fenêtre au-dessus des applications dépend de la plateforme et de ses permissions.

| Zone du volet | Ce que vous y faites |
| --- | --- |
| **Bulle** | Fermée, elle ouvre l’assistant et affiche la relance prête. Volet ouvert, elle démarre ou met en pause l’écoute (aussi avec Espace sur ordinateur). Sa matière respire, suit la voix et signale l’analyse. |
| **En-tête** | Accéder aux réglages et à l’archive, ou réduire le volet. Réduire le volet arrête le micro. |
| **Ambiance** | Dans les Réglages : automatique (clair ou sombre selon le système) par défaut, ou pastel, sombre, Matrix, enquête, feu. La bulle s’accorde au thème. |
| **Micro** | Écouter une interview ou un reportage diffusé près du micro. La transcription en direct tient sur une ligne, dépliable. Les options de conservation audio sont disponibles sur Android. |
| **Fil des vérifications** | Lire les affirmations examinées, leur niveau de preuve, les réserves, les sources et les questions de relance. Une relance provisoire apparaît d’abord, puis la vérification sourcée. |
| **Zone de saisie** | Vérifier une phrase, un extrait d’article ou un lien public, sans passer par le micro. |
| **Bouton « + »** | Préparer l’interview, ouvrir le dossier d’enquête, lancer une recherche OSINT ou les outils de jargon, calcul et citation. |

Les réglages et l’archive s’ouvrent depuis le volet ; le dossier de pièces dispose d’une fenêtre dédiée. Les recherches prennent plusieurs secondes : une réponse instantanée pendant chaque échange n’est pas garantie.

## Cas d’usage : préparer une relance pendant une interview

**Exemple fictif :** une personne affirme que « le budget a augmenté de 20 % ».

| Moment | Votre action | Ce qu’Interprète apporte |
| --- | --- | --- |
| **Avant** | Importer le document budgétaire, noter sa date et les passages utiles. | Un dossier consultable et recherchable, avec provenance et annotations. |
| **Pendant** | Activer le micro ou saisir la phrase entendue ; consulter le fil. | Des pistes de vérification, leurs sources et limites, puis une question à envisager. |
| **Après** | Relire la transcription, ouvrir les originaux et exporter le compte rendu. | Les propos rapprochés des analyses, des pièces et des connexions ; sur Android, le ZIP peut joindre les extraits audio conservés. |

Une relance possible : **« Comparez-vous le budget voté ou les dépenses exécutées, sur quelle période et à périmètre constant ? »**

Le calculateur peut vérifier que passer de 100 à 120 représente +20 %. Il ne démontre pas que ces montants décrivent le même budget : c’est le document original et son contexte qui permettent de le vérifier.

[Voir le parcours détaillé et d’autres usages](docs/USAGE.md).

## Les fonctions, selon votre besoin

| Besoin | Fonction | À savoir |
| --- | --- | --- |
| **Suivre un direct** | Micro, transcription et fil de vérifications | Transcription automatique à relire ; Internet nécessaire pour la transcription en ligne. |
| **Examiner un article** | Saisie de texte ou de lien public | Si l’article n’est pas accessible, coller son texte plutôt que déduire son contenu. |
| **Exploiter des documents** | Dossier local, recherche, PDF et OCR d’images | Extraction locale ; les erreurs d’OCR et les limites de taille restent à contrôler. |
| **Chercher des sources** | Huit connecteurs OSINT directs et raccourcis externes | Une notice enregistrée ne remplace pas la lecture du document complet. |
| **Comprendre une formule** | Glossaire local de jargon, calculateur et comparaison textuelle | Le glossaire reconnaît des termes connus ; il ne reformule pas toutes les phrases. |
| **Comparer des propos** | Contexte de la session et import d’archives JSON passées | Les différences de date, de périmètre et d’interlocuteur doivent être examinées. |
| **Relire l’enquête** | Compte rendu HTML, carte, recherche et sélection des liens | Les connexions sont des pistes ; une association ne constitue pas une preuve. |
| **Conserver l’audio** | Android : enregistrement local, mode hors ligne et export ZIP | Plafonds de durée 30/60/180 minutes, sous réserve de stockage et de fonctionnement du téléphone. |

## Après l’interview : le tableau d’enquête

L’archive HTML propose une carte des propos, des sources et des pièces. Le thème **enquête** apporte un tableau en liège, des dossiers, des photos façon Polaroïd et des fils rouges. Recherche, zoom et vue d’ensemble aident à retrouver les liens utiles ; l’ambiance jazzy locale reste optionnelle.

![Tableau d’enquête avec recherche, pièces importées et connexions — données fictives](docs/images/tableau-enquete.png)

Sélectionner une fiche isole ses liens. Dans un dossier ZIP audio Android, les propos associés donnent accès aux extraits conservés. Les imports réalisés directement dans la carte autonome sont **temporaires** : utiliser le dossier d’enquête de l’application pour les conserver.

## Les sources OSINT accessibles depuis le dossier

**Crossref · data.gouv.fr · Annuaire des entreprises · Europe PMC · Wikidata · Wayback · GDELT · Open Library**

Choisir un fournisseur, saisir une requête, consulter les notices et conserver celles qui sont utiles au dossier. La requête est envoyée au fournisseur au clic ; les fichiers du dossier ne sont pas transmis automatiquement. Wayback et GDELT peuvent limiter ou refuser temporairement les requêtes.

Le [catalogue OSINT](docs/OSINT.md) distingue les connecteurs disponibles des services proposés mais non activés, notamment ceux nécessitant des accès ou licences spécifiques.

## Installer

| Votre appareil | Installation |
| --- | --- |
| **Android 8 ou plus récent** | [Télécharger l’APK 0.6](https://github.com/grecdel/Interprete/releases/download/v0.6.0/Interprete-0.6.0-android.apk), ouvrir le fichier et autoriser l’installation depuis le navigateur si demandé. Garder Android System WebView à jour. **La 0.7 pour Android n’est pas encore disponible** : son APK doit d’abord être signé. |
| **Fedora (et autres Linux RPM)** | [Télécharger le paquet 0.7](https://github.com/grecdel/Interprete/releases/download/v0.7.0/Interprete-0.7.0-linux-x86_64.rpm), l’ouvrir d’un double-clic puis choisir **Installer** dans Logiciels. Interprète apparaît ensuite dans les applications, comme les autres. |
| **Autres PC Linux x86_64** | [Télécharger l’AppImage 0.7](https://github.com/grecdel/Interprete/releases/download/v0.7.0/Interprete-0.7.0-linux-x86_64.AppImage), autoriser son exécution puis l’ouvrir. Une archive portable est aussi fournie dans la version GitHub. |
| **Windows, macOS, Linux ARM** | Pas d’exécutable publié et validé pour ces plateformes. Le [mode web local](docs/INSTALLATION.md#mode-web-local-windows-macos-et-linux) fonctionne avec Python ; les fonctions natives Android ne sont pas disponibles dans ce mode. |
| **iPhone / iPad** | Pas d’application iOS publiée. L’APK Android ne s’installe pas sur iOS. |

[Guide d’installation détaillé](docs/INSTALLATION.md) · [Tous les téléchargements](https://github.com/grecdel/Interprete/releases)

## Premier démarrage

1. Ouvrir **Réglages** et renseigner sa clé API OpenAI pour la transcription et les vérifications web. Un abonnement ChatGPT n’inclut pas le crédit API.
2. Autoriser le micro. Sur Android, autoriser séparément la bulle flottante si souhaité.
3. Ouvrir le volet pour écouter ou saisir une phrase ; utiliser **Dossier d’enquête** pour préparer les documents et recherches.
4. Exporter le compte rendu avant de quitter. Sur Android, choisir le ZIP pour joindre les fichiers audio conservés.

La clé n’est pas fournie dans le programme. Sur Android, sa mémorisation utilise Android Keystore. Les recherches documentaires publiques et le PDF/OCR local ne nécessitent pas cette clé.

## Limites à connaître

L’outil reste un prototype. Ni la transcription, ni l’OCR, ni les conclusions ne sont garantis exacts. Les sources originales, dates et périmètres doivent être vérifiés par la rédaction.

Les fichiers restent locaux sauf envoi explicitement déclenché. L’audio destiné à la transcription est envoyé à OpenAI ; le mode Android hors ligne conserve l’audio sans le transcrire. Le son interne des autres applications et les appels ne sont pas capturés directement.

La conservation audio longue durée et l’export ZIP audio sont propres à Android. Les durées sont des plafonds, sous réserve de stockage et de fonctionnement du téléphone. Un essai réel de trois heures reste nécessaire avant de compter sur cette durée en direct. Les imports effectués directement dans une carte autonome sont temporaires.

[Limites détaillées](docs/VERSION-0.4.md) · [Audit de sécurité](docs/SECURITY_AUDIT.md) · [Signaler une vulnérabilité](SECURITY.md) · [Développement](docs/DEVELOPMENT.md)
