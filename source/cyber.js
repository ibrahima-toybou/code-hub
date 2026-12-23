/* Cybersécurité : flashs de culture quotidiens et séances TryHackMe.
   Un flash = 3 notions courtes + une question qui rejoint les révisions.
   Les flashs se lisent dans l'ordre, un par jour (on peut en lire plus les jours en forme). */
CH.subjects.push({ id: "cyber", name: "Cyber", long: "Cybersécurité" });

CH.cyberFlashes = [
{ id: "f01", theme: "Les trois piliers de la sécurité",
  items: [
    { t: "Confidentialité", d: "Seules les personnes autorisées peuvent lire l'information. Exemple : ton dossier médical." },
    { t: "Intégrité", d: "L'information n'est pas modifiée sans autorisation. Exemple : le montant d'un virement." },
    { t: "Disponibilité", d: "Le service marche quand on en a besoin. Exemple : le site d'un hôpital qui doit rester en ligne." }
  ],
  q: "Quels sont les trois piliers de la sécurité (la triade CIA) ?", a: "Confidentialité, intégrité, disponibilité.",
  why: "Toute attaque vise au moins un des trois : voler (confidentialité), modifier (intégrité) ou bloquer (disponibilité)." },
{ id: "f02", theme: "Qui protège la France ?",
  items: [
    { t: "L'ANSSI", d: "L'Agence nationale de la sécurité des systèmes d'information, créée en 2009 : c'est l'autorité nationale de cybersécurité. Elle publie des guides gratuits, comme le guide d'hygiène informatique." },
    { t: "Le CERT-FR", d: "L'équipe de l'ANSSI qui publie les alertes et les avis sur les failles, sur cert.ssi.gouv.fr." },
    { t: "Cybermalveillance.gouv.fr", d: "Le service public qui aide les victimes (particuliers, entreprises, collectivités) et fait de la prévention." }
  ],
  q: "Quelle agence est l'autorité nationale de cybersécurité en France ?", a: "L'ANSSI (Agence nationale de la sécurité des systèmes d'information).",
  why: "L'ANSSI dépend du Premier ministre ; son CERT-FR publie les alertes de sécurité." },
{ id: "f03", theme: "Trouver une formation en cyber",
  items: [
    { t: "Le label SecNumedu", d: "L'ANSSI labellise des formations supérieures en cybersécurité. Sa liste est un bon point de départ pour chercher une école." },
    { t: "Le Campus Cyber", d: "À La Défense depuis 2022, il rassemble entreprises, écoles, chercheurs et services de l'État." },
    { t: "Les grands rendez-vous", d: "Le Forum InCyber (ex-FIC) à Lille et l'European Cyber Week à Rennes, où écoles et entreprises se rencontrent." }
  ],
  q: "Quel label de l'ANSSI repère les formations supérieures en cybersécurité ?", a: "SecNumedu.",
  why: "Une formation labellisée SecNumedu a été examinée par l'ANSSI : utile pour faire ta liste d'écoles." },
{ id: "f04", theme: "Le phishing (hameçonnage)",
  items: [
    { t: "Le principe", d: "Un faux message (mail, SMS, réseau social) imite une banque, La Poste ou l'Assurance maladie pour te voler identifiants ou argent." },
    { t: "Les signes", d: "L'urgence (« votre compte sera bloqué »), un lien dont l'adresse ne correspond pas au vrai site, une demande de mot de passe ou de code." },
    { t: "Le réflexe", d: "Ne clique pas : va toi-même sur le site officiel. Un SMS frauduleux se signale en le transférant au 33700." }
  ],
  q: "Que cherche à obtenir un phishing ?", a: "Des identifiants, des données ou de l'argent, en se faisant passer pour un organisme de confiance.",
  why: "Le phishing attaque l'humain, pas la machine : c'est souvent la porte d'entrée des grosses attaques." },
{ id: "f05", theme: "Les mots de passe",
  items: [
    { t: "La longueur compte le plus", d: "Une phrase de passe de plusieurs mots est plus dure à deviner qu'un mot court avec quelques symboles." },
    { t: "Un mot de passe par site", d: "Sinon, une fuite sur un site permet d'entrer dans tous tes comptes : c'est le credential stuffing." },
    { t: "Le gestionnaire", d: "Un gestionnaire de mots de passe (Bitwarden, KeePass…) les crée et les retient pour toi. Tu n'en retiens plus qu'un." }
  ],
  q: "Qu'est-ce que le credential stuffing ?", a: "Réutiliser des identifiants volés sur un site pour essayer de se connecter à d'autres sites.",
  why: "Ça marche parce que beaucoup de gens réutilisent le même mot de passe partout." },
{ id: "f06", theme: "L'authentification à plusieurs facteurs",
  items: [
    { t: "Les trois facteurs", d: "Ce que tu sais (un mot de passe), ce que tu possèdes (un téléphone, une clé), ce que tu es (une empreinte)." },
    { t: "Le MFA ou 2FA", d: "Combiner au moins deux facteurs différents : un mot de passe volé ne suffit plus pour entrer." },
    { t: "Tous ne se valent pas", d: "Le code par SMS est le plus faible (vol de numéro, le SIM swapping). Une application d'authentification ou une clé physique est plus solide." }
  ],
  q: "Quelles sont les trois catégories de facteurs d'authentification ?", a: "Ce que je sais, ce que je possède, ce que je suis.",
  why: "Deux facteurs de la même catégorie (deux mots de passe) ne font pas une vraie double authentification." },
{ id: "f07", theme: "Le rançongiciel (ransomware)",
  items: [
    { t: "Le principe", d: "Un logiciel malveillant chiffre les fichiers de la victime, puis les attaquants réclament une rançon contre la clé." },
    { t: "La double extorsion", d: "Avant de chiffrer, ils volent aussi les données et menacent de les publier si la victime ne paie pas." },
    { t: "Les hôpitaux touchés", d: "En août 2022, le centre hospitalier de Corbeil-Essonnes a été paralysé par un rançongiciel, revendiqué par le groupe LockBit." }
  ],
  q: "Qu'est-ce que la double extorsion ?", a: "Chiffrer les données de la victime ET menacer de publier celles qui ont été volées.",
  why: "Même avec de bonnes sauvegardes, la victime reste menacée par la publication des données." },
{ id: "f08", theme: "WannaCry, 2017",
  items: [
    { t: "Mai 2017", d: "Un rançongiciel qui se propageait tout seul, comme un ver, a touché des centaines de milliers d'ordinateurs dans plus de 150 pays." },
    { t: "La faille", d: "Il exploitait une faille du partage de fichiers de Windows (SMB), via un outil appelé EternalBlue, qui avait fuité de la NSA." },
    { t: "La leçon", d: "Microsoft avait publié le correctif en mars, deux mois avant. Les victimes n'avaient pas fait leurs mises à jour." }
  ],
  q: "Quelle est la leçon principale de WannaCry ?", a: "Appliquer les mises à jour : le correctif existait deux mois avant l'attaque.",
  why: "Beaucoup de grosses attaques réussissent sur des failles connues et déjà corrigées." },
{ id: "f09", theme: "Le vocabulaire de base",
  items: [
    { t: "Vulnérabilité", d: "Une faiblesse : un bug, une mauvaise configuration, un mot de passe trop simple." },
    { t: "Exploit", d: "Le programme ou la technique qui profite concrètement de cette faiblesse." },
    { t: "Risque", d: "La probabilité qu'une menace exploite une vulnérabilité, multipliée par l'impact. On ne supprime jamais tout le risque : on le réduit." }
  ],
  q: "Quelle est la différence entre une vulnérabilité et un exploit ?", a: "La vulnérabilité est la faiblesse ; l'exploit est le moyen concret d'en profiter.",
  why: "Une vulnérabilité sans exploit connu reste dangereuse, mais elle est moins urgente à corriger." },
{ id: "f10", theme: "CVE et CVSS",
  items: [
    { t: "Le CVE", d: "Un identifiant public unique pour chaque vulnérabilité connue, par exemple CVE-2021-44228. Le système existe depuis 1999." },
    { t: "Le score CVSS", d: "Une note de gravité de 0 à 10. De 9 à 10, la faille est dite critique." },
    { t: "À quoi ça sert", d: "Les équipes de sécurité surveillent les CVE de leurs logiciels et corrigent d'abord les plus graves." }
  ],
  q: "Que mesure le score CVSS ?", a: "La gravité d'une vulnérabilité, sur une échelle de 0 à 10.",
  why: "Le CVE dit de quelle faille on parle, le CVSS dit à quel point elle est grave." },
{ id: "f11", theme: "Log4Shell, 2021",
  items: [
    { t: "La bibliothèque", d: "Log4j est une bibliothèque Java qui sert à écrire des journaux. Elle était utilisée dans d'innombrables logiciels." },
    { t: "La faille", d: "En décembre 2021, on découvre qu'un simple texte écrit dans un journal pouvait faire exécuter du code à distance. Score CVSS : 10." },
    { t: "La leçon", d: "Un petit composant open source peut exposer des millions de systèmes. Il faut savoir quelles dépendances on utilise." }
  ],
  q: "Pourquoi Log4Shell a-t-il été si grave ?", a: "Log4j était présent partout, et un simple texte écrit dans un journal permettait d'exécuter du code à distance.",
  why: "C'est le CVE-2021-44228, l'exemple du flash sur les CVE." },
{ id: "f12", theme: "Les ports à connaître",
  items: [
    { t: "22, 80, 443", d: "22 pour SSH (administration à distance chiffrée), 80 pour HTTP, 443 pour HTTPS." },
    { t: "21, 23, 25, 53", d: "21 FTP et 23 Telnet (non chiffrés, à éviter), 25 SMTP pour le mail, 53 DNS." },
    { t: "3389", d: "Le bureau à distance de Windows (RDP). Exposé sur Internet, c'est une cible très fréquente." }
  ],
  q: "Quel est le port de SSH ? Et celui de HTTPS ?", a: "22 pour SSH, 443 pour HTTPS.",
  why: "Un port ouvert est une porte d'entrée : on ne laisse ouverts que ceux qui servent." },
{ id: "f13", theme: "Hachage ou chiffrement ?",
  items: [
    { t: "Le chiffrement", d: "Réversible : avec la clé, on retrouve le message d'origine." },
    { t: "Le hachage", d: "Une empreinte à sens unique et de taille fixe, comme SHA-256. On ne peut pas revenir au texte." },
    { t: "Les mots de passe", d: "Un site sérieux stocke une empreinte lente et salée (bcrypt, Argon2), jamais le mot de passe en clair." }
  ],
  q: "Pourquoi stocke-t-on les mots de passe hachés plutôt que chiffrés ?", a: "Le hachage est à sens unique : même en volant la base, on ne retrouve pas directement les mots de passe.",
  why: "Le sel (une valeur aléatoire ajoutée) empêche de casser tous les mots de passe identiques d'un coup." },
{ id: "f14", theme: "Symétrique et asymétrique",
  items: [
    { t: "Symétrique", d: "La même clé chiffre et déchiffre, comme AES. C'est rapide, mais il faut partager la clé." },
    { t: "Asymétrique", d: "Une clé publique pour chiffrer, une clé privée pour déchiffrer, comme RSA. La clé publique peut être donnée à tout le monde." },
    { t: "HTTPS combine les deux", d: "L'asymétrique sert à se mettre d'accord sur une clé, puis le symétrique chiffre toute la conversation." }
  ],
  q: "En chiffrement asymétrique, quelle clé garde-t-on secrète ?", a: "La clé privée.",
  why: "Le cadenas de HTTPS veut dire que la connexion est chiffrée, pas que le site est honnête." },
{ id: "f15", theme: "Red team, blue team",
  items: [
    { t: "Red team", d: "Elle joue les attaquants, avec autorisation, pour tester les défenses d'une organisation." },
    { t: "Blue team", d: "Elle défend : surveillance, détection et réponse aux incidents." },
    { t: "Purple team", d: "Les deux travaillent ensemble pour améliorer ce que la défense sait détecter." }
  ],
  q: "Que fait une blue team ?", a: "Elle défend : surveillance, détection et réponse aux incidents.",
  why: "TryHackMe propose des parcours des deux côtés : attaque (pentest) et défense (SOC)." },
{ id: "f16", theme: "Le SOC",
  items: [
    { t: "Le Security Operations Center", d: "L'équipe qui surveille les systèmes d'une organisation, souvent 24 heures sur 24." },
    { t: "Les niveaux", d: "L'analyste de niveau 1 trie les alertes ; les niveaux 2 et 3 enquêtent et répondent aux incidents." },
    { t: "Le SIEM", d: "L'outil central du SOC : il rassemble les journaux de toutes les machines et repère ce qui est anormal." }
  ],
  q: "À quoi sert un SIEM ?", a: "À centraliser et analyser les journaux de toutes les machines pour détecter les incidents.",
  why: "Analyste SOC est un des métiers les plus accessibles pour débuter en cyber." },
{ id: "f17", theme: "Les métiers",
  items: [
    { t: "Pentesteur", d: "Il teste la sécurité en attaquant, avec une autorisation écrite, puis rédige un rapport pour corriger." },
    { t: "Analyste SOC", d: "Il surveille les alertes et réagit aux incidents." },
    { t: "RSSI", d: "Le responsable de la sécurité des systèmes d'information : il définit la politique de sécurité d'une organisation." }
  ],
  q: "Que veut dire RSSI ?", a: "Responsable de la sécurité des systèmes d'information.",
  why: "Il existe aussi les auditeurs, les experts en analyse après incident (forensic) et les ingénieurs sécurité cloud." },
{ id: "f18", theme: "Ce que dit la loi",
  items: [
    { t: "Article 323-1 du Code pénal", d: "Issu de la loi Godfrain de 1988 : accéder ou rester frauduleusement dans un système informatique est un délit." },
    { t: "Même « pour tester »", d: "Sans autorisation écrite, c'est illégal. D'où les plateformes d'entraînement comme TryHackMe ou Root-Me." },
    { t: "Le RGPD", d: "Applicable depuis le 25 mai 2018, il protège les données personnelles. Une fuite risquée doit être signalée à la CNIL sous 72 heures." }
  ],
  q: "Peut-on tester la sécurité d'un site sans autorisation ?", a: "Non : c'est un délit (article 323-1 du Code pénal). Il faut une autorisation écrite.",
  why: "En entretien, montrer que tu connais ce cadre légal fait bonne impression." },
{ id: "f19", theme: "Bug bounty et CTF",
  items: [
    { t: "Le bug bounty", d: "Une entreprise récompense ceux qui lui signalent des failles, dans un cadre défini. YesWeHack est une plateforme française." },
    { t: "Le CTF", d: "Capture The Flag : une compétition où l'on résout des défis pour trouver des « flags », comme sur TryHackMe." },
    { t: "Root-Me", d: "Une plateforme française gratuite de défis, très connue des écoles de cybersécurité." }
  ],
  q: "Qu'est-ce qu'un CTF ?", a: "Une compétition de cybersécurité où l'on résout des défis pour trouver des flags.",
  why: "Participer à un CTF, même débutant, est une ligne qui compte dans un dossier." },
{ id: "f20", theme: "L'ingénierie sociale",
  items: [
    { t: "Le principe", d: "Manipuler une personne plutôt que la machine. L'humain est souvent le maillon le plus facile." },
    { t: "La fraude au président", d: "Un faux dirigeant appelle ou écrit pour demander un virement urgent et confidentiel." },
    { t: "Kevin Mitnick", d: "Hacker célèbre des années 1990, il obtenait beaucoup d'accès par téléphone, en se faisant passer pour un collègue." }
  ],
  q: "Qu'est-ce que l'ingénierie sociale ?", a: "Manipuler des personnes pour obtenir des informations ou des accès.",
  why: "L'urgence et le secret sont les deux leviers classiques : ils empêchent de vérifier." },
{ id: "f21", theme: "Deux principes de défense",
  items: [
    { t: "Le moindre privilège", d: "Chaque compte ou programme n'a que les droits dont il a besoin, comme avec chmod sous Linux." },
    { t: "La défense en profondeur", d: "Plusieurs couches de protection : si l'une cède, les autres tiennent encore." },
    { t: "Au quotidien", d: "On n'utilise pas un compte administrateur pour naviguer ou lire ses mails." }
  ],
  q: "Que dit le principe du moindre privilège ?", a: "Donner à chaque utilisateur ou programme seulement les droits dont il a besoin.",
  why: "Un attaquant qui vole un compte limité ne peut faire que ce que ce compte a le droit de faire." },
{ id: "f22", theme: "Les sauvegardes",
  items: [
    { t: "La règle 3-2-1", d: "3 copies de tes données, sur 2 supports différents, dont 1 hors site ou hors ligne." },
    { t: "Contre les rançongiciels", d: "Une sauvegarde hors ligne est souvent ce qui permet à une entreprise de redémarrer sans payer." },
    { t: "Tester la restauration", d: "Une sauvegarde qu'on n'a jamais essayé de restaurer n'est pas une vraie sauvegarde." }
  ],
  q: "Que dit la règle 3-2-1 ?", a: "3 copies, sur 2 supports différents, dont 1 hors site.",
  why: "Une sauvegarde toujours branchée peut être chiffrée en même temps que le reste." },
{ id: "f23", theme: "La faille zero-day",
  items: [
    { t: "Définition", d: "Une faille inconnue de l'éditeur, donc sans correctif : il a eu « zéro jour » pour réagir." },
    { t: "Un marché", d: "Elles se vendent très cher et servent surtout à des attaques ciblées." },
    { t: "Stuxnet", d: "Découvert en 2010, ce ver utilisait plusieurs zero-days pour saboter des centrifugeuses nucléaires iraniennes." }
  ],
  q: "Qu'est-ce qu'une zero-day ?", a: "Une vulnérabilité inconnue de l'éditeur, pour laquelle aucun correctif n'existe encore.",
  why: "Contre une zero-day, la mise à jour ne suffit pas : c'est la défense en profondeur qui protège." },
{ id: "f24", theme: "Les botnets : Mirai",
  items: [
    { t: "Un botnet", d: "Un réseau de machines infectées, contrôlées à distance par un attaquant." },
    { t: "Mirai, 2016", d: "Il infectait des objets connectés (caméras, box) en essayant leurs mots de passe par défaut." },
    { t: "Octobre 2016", d: "Il a rendu inaccessibles de grands sites en attaquant Dyn, un fournisseur de DNS." }
  ],
  q: "Comment Mirai infectait-il les objets connectés ?", a: "En essayant leurs mots de passe par défaut.",
  why: "Changer le mot de passe par défaut d'un appareil est une des mesures les plus simples et les plus utiles." },
{ id: "f25", theme: "Le déni de service (DDoS)",
  items: [
    { t: "Le principe", d: "Inonder un service de requêtes depuis des milliers de machines pour le rendre inaccessible." },
    { t: "Le pilier visé", d: "La disponibilité, le D de la triade CIA." },
    { t: "Les protections", d: "Des services spécialisés absorbent et filtrent le trafic avant qu'il atteigne le serveur." }
  ],
  q: "Quel pilier de la sécurité un DDoS attaque-t-il ?", a: "La disponibilité.",
  why: "Un DDoS ne vole rien : il empêche le service de fonctionner." },
{ id: "f26", theme: "L'OWASP Top 10",
  items: [
    { t: "L'OWASP", d: "Une fondation qui publie le Top 10 des risques les plus critiques des applications web." },
    { t: "Le numéro 1", d: "Dans les dernières éditions, c'est le contrôle d'accès défaillant : un utilisateur peut voir ou modifier ce qui ne lui appartient pas." },
    { t: "Les injections", d: "L'injection SQL et le XSS en font aussi partie : du texte saisi par l'utilisateur est exécuté comme du code." }
  ],
  q: "Que publie l'OWASP ?", a: "Le Top 10 des risques les plus critiques pour les applications web.",
  why: "Avec ton BTS SLAM, tu as déjà codé des applications web : c'est un pont naturel vers la cyber." },
{ id: "f27", theme: "L'injection SQL",
  items: [
    { t: "Le problème", d: "Un site colle directement ce que tape l'utilisateur dans une requête SQL." },
    { t: "L'attaque", d: "En tapant du SQL dans un champ, comme ' OR '1'='1, on peut modifier la requête et contourner une connexion." },
    { t: "La parade", d: "Les requêtes préparées (paramétrées) : la saisie est traitée comme une valeur, jamais comme du code." }
  ],
  q: "Comment se protéger de l'injection SQL ?", a: "Avec des requêtes préparées (paramétrées), sans coller directement la saisie dans la requête.",
  why: "C'est le lien direct entre ta leçon SQL et la sécurité web." },
{ id: "f28", theme: "Les outils classiques",
  items: [
    { t: "Nmap", d: "Un scanner qui découvre les machines d'un réseau et leurs ports ouverts." },
    { t: "Wireshark", d: "Il capture le trafic réseau et l'affiche paquet par paquet, couche par couche." },
    { t: "Burp Suite et Kali", d: "Burp intercepte et modifie les requêtes web ; Kali Linux est une distribution qui regroupe tous ces outils." }
  ],
  q: "À quoi sert Nmap ?", a: "À scanner un réseau pour découvrir les machines et leurs ports ouverts.",
  why: "Tu croiseras ces trois outils sur TryHackMe. Ne les utilise que sur des cibles autorisées." },
{ id: "f29", theme: "Le ver Morris, 1988",
  items: [
    { t: "Un des premiers vers", d: "En novembre 1988, un étudiant, Robert Tappan Morris, lance un programme qui se copie de machine en machine." },
    { t: "L'effet", d: "Une part importante des ordinateurs alors connectés à Internet est ralentie ou bloquée." },
    { t: "La conséquence", d: "Création du premier CERT, une équipe dédiée à la réponse aux incidents." }
  ],
  q: "Quelle structure est née après le ver Morris ?", a: "Le premier CERT, une équipe de réponse aux incidents.",
  why: "Le CERT-FR de l'ANSSI descend de cette idée." },
{ id: "f30", theme: "Comment se déroule une attaque",
  items: [
    { t: "Des étapes", d: "Reconnaissance, accès initial, installation durable (persistance), élévation de privilèges, déplacement dans le réseau, vol de données." },
    { t: "MITRE ATT&CK", d: "Une base publique qui recense les tactiques et techniques réellement utilisées par les attaquants." },
    { t: "Pour la défense", d: "Les équipes s'en servent pour vérifier, étape par étape, ce qu'elles savent détecter." }
  ],
  q: "Qu'est-ce que MITRE ATT&CK ?", a: "Une base publique des tactiques et techniques utilisées par les attaquants.",
  why: "Plus on détecte tôt dans la chaîne, moins l'attaque fait de dégâts." }
];

/* Séances TryHackMe : 2 par semaine, ≈ 30 min, sur le parcours Pre Security (refait en février 2026). */
CH.thm = {
  path: "https://tryhackme.com/path/outline/presecurity",
  intro: "https://tryhackme.com/module/introduction-to-cyber-security",
  first: {
    title: "Démarrer sur TryHackMe",
    steps: [
      "Crée un compte gratuit sur tryhackme.com.",
      "Ouvre le parcours <strong>Pre Security</strong> avec le bouton ci-dessous et inscris-toi dessus.",
      "Commence la première salle. Lis chaque tâche, réponds aux questions, et arrête-toi au bout d'environ 30 minutes, même au milieu.",
      "Note ton pseudo dans la page Cyber : il permet d'ouvrir ton profil public, à mettre dans tes dossiers."
    ]
  },
  tips: [
    "Reprends le parcours Pre Security là où tu t'es arrêté. Une tâche bien comprise vaut mieux que trois survolées.",
    "Si tu bloques plus de 10 minutes sur une question, relis la tâche, puis utilise l'indice (Hint). C'est fait pour ça.",
    "Quand une notion ressemble à une leçon de Code Hub (binaire, réseau, Linux), fais le lien : c'est ce que tu raconteras en entretien.",
    "Note une commande ou un outil que tu viens de découvrir, et ce qu'il fait.",
    "Le site est en anglais : quand un mot bloque, cherche-le. C'est aussi de l'entraînement pour ton anglais."
  ],
  bilanEvery: 4
};
