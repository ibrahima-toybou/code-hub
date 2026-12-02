/* Explications des cartes de révision.
   Pour chaque carte : exp (explication courte), ex (exemples), more (petit cours « Voir plus »).
   Un exemple est { c: code ou texte, out: sortie attendue si c'est du Python à vérifier, n: remarque }.
   node source/verify.js exécute chaque exemple qui a un champ out et compare la sortie. */
CH.explain = {

/* ---------------- Python : déjà acquis ---------------- */
"s-py1": {
  exp: `input() récupère ce que l'utilisateur tape au clavier sous forme de texte. Même « 42 » est le texte "42", pas le nombre 42.`,
  ex: [{ c: `x = "42"   # ce que renvoie input() si on tape 42\nprint(x + x)\nprint(type(x))`, out: `4242\n<class 'str'>` }],
  more: [
    `Le clavier ne produit que des caractères : Python ne peut pas deviner si « 42 » est un nombre, un code postal ou un mot de passe. Il te le donne donc toujours sous forme de texte (<code>str</code>).`,
    `Conséquence : <code>+</code> colle les textes au lieu d'additionner. C'est le piège « 5 + 5 = 55 ».`,
    `Pour calculer, on convertit : <code>int()</code> pour un entier, <code>float()</code> pour un nombre à virgule.`,
    `Réflexe à prendre : dès qu'un input() sert à un calcul, entoure-le d'une conversion.`
  ]
},
"s-py2": {
  exp: `int() transforme un texte qui contient un entier en vrai nombre. En l'entourant autour de input(), on obtient directement un entier.`,
  ex: [{ c: `age = int("17")   # comme int(input()) si on tape 17\nprint(age + 1)`, out: `18` }],
  more: [
    `<code>int(input("Âge : "))</code> se lit de l'intérieur vers l'extérieur : input() demande le texte, puis int() le convertit.`,
    `Pour un nombre à virgule (un prix, une note), utilise <code>float()</code> : <code>float("12.5")</code> donne 12.5. La virgule s'écrit avec un point.`,
    `Si le texte n'est pas un nombre, comme <code>int("abc")</code>, Python s'arrête avec une <code>ValueError</code>.`,
    `<code>int("12.5")</code> provoque aussi une erreur : un texte avec un point se convertit avec float().`
  ]
},
"s-py3": {
  exp: `Dans un f-string, :.2f après la valeur l'affiche avec exactement 2 chiffres après la virgule, en arrondissant.`,
  ex: [{ c: `prix = 12\nprint(f"{prix:.2f}")\nprint(f"{3.14159:.2f}")`, out: `12.00\n3.14` }],
  more: [
    `Un f-string est un texte précédé de <code>f</code> : ce qui est entre accolades est remplacé par sa valeur.`,
    `Après la valeur, les deux-points introduisent un format. <code>.2f</code> veut dire « nombre décimal (f) avec 2 chiffres après la virgule (.2) ».`,
    `<code>round(x, 2)</code> arrondit aussi, mais n'affiche pas les zéros : round(12.0, 2) s'affiche 12.0. Seul le format garantit 12.00.`,
    `Le résultat d'un f-string est du texte. Garde le nombre dans une variable si tu dois encore calculer avec.`
  ]
},
"s-py4": {
  exp: `Un seul = range une valeur dans une variable. Deux == posent une question : ces deux valeurs sont-elles égales ? La réponse est True ou False.`,
  ex: [{ c: `x = 5          # affectation : x vaut maintenant 5\nprint(x == 5)  # comparaison\nprint(x == 7)`, out: `True\nFalse` }],
  more: [
    `<code>x = 5</code> est un ordre : « range 5 dans x ». Ça ne renvoie rien.`,
    `<code>x == 5</code> est une question dont la réponse est un booléen (True ou False). C'est ce qu'on met après <code>if</code> ou <code>while</code>.`,
    `Écrire <code>if x = 5:</code> provoque une erreur de syntaxe : Python attend une condition, pas une affectation.`,
    `Les autres comparaisons suivent la même logique : <code>!=</code> (différent), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>.`
  ]
},
"s-py5": {
  exp: `Python teste les conditions de haut en bas et exécute uniquement le bloc de la première condition vraie. Les suivantes ne sont même pas regardées.`,
  ex: [{ c: `note = 17\nif note >= 10:\n    print("passable")\nelif note >= 16:\n    print("très bien")`, out: `passable`, n: `Mauvais ordre : 17 ≥ 10 est vrai en premier, donc « très bien » n'est jamais atteint.` }],
  more: [
    `Un <code>elif</code> n'est examiné que si toutes les conditions au-dessus étaient fausses. <code>else</code> s'exécute si aucune ne l'était.`,
    `D'où la règle : range les conditions de la plus exigeante à la moins exigeante (16, puis 14, puis 12, puis 10).`,
    `Si tu veux que plusieurs tests s'appliquent indépendamment, écris plusieurs <code>if</code> séparés au lieu d'une chaîne d'elif.`
  ]
},
"s-py6": {
  exp: `% donne le reste de la division. Un nombre est pair quand le reste de sa division par 2 vaut 0.`,
  ex: [{ c: `print(8 % 2)\nprint(7 % 2)\nprint(8 % 2 == 0)`, out: `0\n1\nTrue` }],
  more: [
    `<code>a % b</code> se lit « a modulo b » : c'est le reste de la division euclidienne de a par b. 17 % 5 vaut 2, car 17 = 5 × 3 + 2.`,
    `Un reste nul veut dire que la division tombe juste : <code>n % 3 == 0</code> teste si n est un multiple de 3.`,
    `Pour tester qu'un nombre est impair : <code>n % 2 == 1</code> ou <code>n % 2 != 0</code>.`
  ]
},
"s-py7": {
  exp: `Entre deux textes, + ne calcule pas : il les colle bout à bout. Il faut des nombres pour additionner.`,
  ex: [{ c: `print("12" + "3")\nprint(12 + 3)\nprint(int("12") + int("3"))`, out: `123\n15\n15` }],
  more: [
    `Le même symbole fait deux choses selon le type : une addition pour les nombres, une concaténation (un collage) pour les textes.`,
    `Mélanger les deux, comme <code>"12" + 3</code>, provoque une <code>TypeError</code> : Python refuse de deviner.`,
    `Pour glisser un nombre dans une phrase, préfère un f-string : <code>f"Total : {n}"</code>.`
  ]
},
"s-py8": {
  exp: `« ou » se traduit par or : la condition est vraie dès qu'au moins un des deux tests l'est. Avec and, il faudrait les deux à la fois.`,
  ex: [{ c: `n = 9\nprint(n % 3 == 0 or n % 5 == 0)\nprint(n % 3 == 0 and n % 5 == 0)`, out: `True\nFalse` }],
  more: [
    `<code>and</code> = ET : vrai seulement si les deux conditions sont vraies. <code>or</code> = OU : vrai si au moins une est vraie. <code>not</code> = NON : inverse.`,
    `Avec and, « multiple de 3 et de 5 » ne garde que les multiples de 15 (15, 30, 45…).`,
    `Chaque côté doit être une condition complète : on écrit <code>n % 3 == 0 or n % 5 == 0</code>, pas <code>n % 3 or 5 == 0</code>.`
  ]
},

/* ---------------- Maths : déjà acquis ---------------- */
"s-ma1": {
  exp: `« Si P alors Q » est une promesse : elle n'est rompue que si P arrive et que Q n'arrive pas. Si P est faux, la promesse ne peut pas être brisée.`,
  ex: [
    { c: `P  Q  | P ⇒ Q\nV  V  |  V\nV  F  |  F    ← le seul cas faux\nF  V  |  V\nF  F  |  V` },
    { c: `« S'il pleut, je prends mon parapluie. »\nIl ne pleut pas et je ne le prends pas : je n'ai pas menti.` }
  ],
  more: [
    `Par définition, P ⇒ Q équivaut à (NON P) OU Q.`,
    `Quand P est faux, NON P est vrai, donc toute la phrase est vraie, quelle que soit Q.`,
    `Une implication ne dit donc rien quand son hypothèse n'est pas remplie.`,
    `Pour réfuter une implication, il faut trouver un cas où P est vrai et Q faux : un contre-exemple.`
  ]
},
"s-ma2": {
  exp: `Pour nier un ET, on nie chaque morceau et le ET devient OU. Il suffit qu'une des deux choses soit fausse pour que « les deux » soit faux.`,
  ex: [
    { c: `« Il pleut ET il fait froid »\nNégation : « il ne pleut pas OU il ne fait pas froid »` },
    { c: `NON(x > 0 ET x < 10)  =  x ≤ 0 OU x ≥ 10` }
  ],
  more: [
    `Ce sont les lois de De Morgan : NON(P ET Q) = (NON P) OU (NON Q), et NON(P OU Q) = (NON P) ET (NON Q).`,
    `Intuition : pour qu'une affirmation « A et B » soit fausse, il n'est pas nécessaire que tout soit faux. Une seule exception suffit.`,
    `Elles marchent aussi en Python (<code>not (a and b)</code> équivaut à <code>not a or not b</code>) et pour les ensembles.`
  ]
},
"s-ma3": {
  exp: `Le contraire de « tous les x vérifient P » est « au moins un x ne vérifie pas P ». On échange ∀ et ∃, puis on nie la condition.`,
  ex: [
    { c: `∀x ∈ ℝ, x > 2\nNégation : ∃x ∈ ℝ, x ≤ 2` },
    { c: `« Tous les élèves ont plus de 18 ans »\nNégation : « il existe un élève qui a 18 ans ou moins »` }
  ],
  more: [
    `Méthode en deux temps : 1) ∀ devient ∃, et ∃ devient ∀ ; 2) on nie ce qui suit.`,
    `Attention à la négation des inégalités : le contraire de x &gt; 2 est x ≤ 2, pas x &lt; 2.`,
    `Le contraire de « tous » n'est pas « aucun » : il suffit d'un seul cas qui ne marche pas.`
  ]
},
"s-ma4": {
  exp: `La réciproque inverse le sens : de P ⇒ Q, on passe à Q ⇒ P. Une implication vraie peut avoir une réciproque fausse.`,
  ex: [
    { c: `« Si x = 2, alors x² = 4 »        → vraie\nRéciproque : « si x² = 4, alors x = 2 »  → fausse (x = −2)` },
    { c: `« Multiple de 4 ⇒ pair »         → vraie\nRéciproque : « pair ⇒ multiple de 4 »    → fausse (10)` }
  ],
  more: [
    `Écrire la réciproque, c'est simplement échanger l'hypothèse et la conclusion.`,
    `Pour montrer qu'elle est fausse, cherche un cas qui rend la nouvelle hypothèse vraie et la nouvelle conclusion fausse.`,
    `Quand une implication et sa réciproque sont vraies toutes les deux, on parle d'équivalence : P ⇔ Q.`
  ]
},
"s-ma5": {
  exp: `Une phrase « pour tout » prétend que ça marche toujours : un seul cas où ça ne marche pas suffit à la rendre fausse.`,
  ex: [{ c: `« Tout entier pair est multiple de 4 »\nContre-exemple : 6 est pair, mais pas multiple de 4.` }],
  more: [
    `Inversement, plusieurs exemples qui marchent ne prouvent jamais un « pour tout » : il faut un raisonnement valable pour n'importe quel x (« soit x… »).`,
    `Pour un « il existe », c'est l'inverse : un seul exemple suffit à le prouver.`,
    `Pour chercher un contre-exemple, prends des cas qui rendent l'hypothèse vraie, en essayant les cas limites : 0, 1, les négatifs, les pairs et les impairs.`
  ]
},
"s-ma6": {
  exp: `≤ veut dire « plus petit ou égal ». La pointe du symbole est toujours tournée vers le plus petit nombre.`,
  ex: [{ c: `2 ≤ 4   vrai\n4 ≤ 4   vrai (égal)\n5 ≤ 4   faux` }],
  more: [
    `&lt; : strictement inférieur (l'égalité ne compte pas). ≤ : inférieur ou égal.`,
    `En Python, on écrit <code>&lt;=</code> et <code>&gt;=</code>.`,
    `Le symbole ressemble à une bouche ouverte vers le plus grand nombre.`
  ]
},

/* ---------------- Ordinateur : déjà acquis ---------------- */
"s-cp1": {
  exp: `En binaire, chaque position vaut le double de celle de droite : 1, 2, 4, 8… On additionne les valeurs des positions où il y a un 1.`,
  ex: [{ c: `1   1   0   1\n8   4   2   1\n8 + 4 + 0 + 1 = 13` }],
  more: [
    `De droite à gauche, les colonnes valent 1, 2, 4, 8, 16, 32, 64, 128 : ce sont les puissances de 2.`,
    `Un 0 veut dire « cette colonne ne compte pas », un 1 « elle compte ».`,
    `Pour te vérifier en Python : <code>int("1101", 2)</code> donne 13.`
  ]
},
"s-cp2": {
  exp: `On décompose 25 en puissances de 2 : 25 = 16 + 8 + 1. On met un 1 dans ces colonnes et un 0 dans les autres.`,
  ex: [
    { c: `16  8  4  2  1\n 1  1  0  0  1    → 11001` },
    { c: `Divisions successives :\n25 ÷ 2 = 12  reste 1\n12 ÷ 2 = 6   reste 0\n 6 ÷ 2 = 3   reste 0\n 3 ÷ 2 = 1   reste 1\n 1 ÷ 2 = 0   reste 1\nRestes lus de bas en haut : 11001` }
  ],
  more: [
    `Méthode des puissances : prends la plus grande puissance de 2 qui tient dans le nombre (16 pour 25), retire-la, et recommence avec le reste (9, puis 1).`,
    `Méthode des divisions : divise par 2 jusqu'à 0, puis lis les restes de bas en haut. Elle marche pour toutes les bases.`,
    `Vérification en Python : <code>bin(25)</code> donne '0b11001'.`
  ]
},
"s-cp3": {
  exp: `Chaque bit ajouté double le nombre de combinaisons. Avec n bits, on a donc 2 × 2 × … × 2 = 2ⁿ valeurs, de 0 à 2ⁿ − 1.`,
  ex: [{ c: `1 bit  : 0, 1               → 2 valeurs\n2 bits : 00, 01, 10, 11      → 4 valeurs\n3 bits : de 000 à 111        → 8 valeurs (0 à 7)` }],
  more: [
    `Le plus grand nombre est toujours le nombre de valeurs moins 1, parce qu'on commence à compter à 0.`,
    `4 bits : 16 valeurs (0 à 15). 8 bits : 256 valeurs (0 à 255). 10 bits : 1024 valeurs.`,
    `C'est pour ça qu'un nombre d'une adresse IPv4 (un octet) ne dépasse jamais 255.`
  ]
},
"s-cp4": {
  exp: `Un octet, c'est 8 bits. 2⁸ = 256 combinaisons, donc des valeurs de 0 (00000000) à 255 (11111111).`,
  ex: [{ c: `00000000 = 0\n11111111 = 128+64+32+16+8+4+2+1 = 255` }],
  more: [
    `L'octet est l'unité de base de la mémoire : un caractère ASCII, une composante de couleur d'un pixel ou un nombre d'une adresse IP tiennent chacun dans un octet.`,
    `Avec le complément à 2, le même octet peut aussi représenter les nombres de −128 à 127.`,
    `1 Ko vaut environ 1 000 octets, et 1 Mo environ un million d'octets.`
  ]
},
"s-cp5": {
  exp: `Un chiffre hexadécimal (de 0 à F) correspond exactement à 4 bits, car 16 = 2⁴. On découpe donc le binaire en paquets de 4 depuis la droite.`,
  ex: [
    { c: `1010 1111\n  A    F     → AF` },
    { c: `101101110\n0001 0110 1110  → 16E` }
  ],
  more: [
    `Les chiffres hexadécimaux vont de 0 à 9, puis A (10), B (11), C (12), D (13), E (14) et F (15).`,
    `Si le paquet de gauche est incomplet, on le complète avec des 0 à gauche.`,
    `Même idée pour l'octal, avec des paquets de 3 bits (8 = 2³). C'est ce qu'on utilise pour les droits Linux (chmod 755).`
  ]
},
"s-cp6": {
  exp: `ASCII associe un nombre à chaque caractère. Les majuscules commencent à 65 (A), les minuscules à 97 (a), dans l'ordre de l'alphabet.`,
  ex: [{ c: `print(ord("A"), ord("B"), ord("a"))\nprint(chr(99))`, out: `65 66 97\nc` }],
  more: [
    `L'ordinateur ne stocke que des nombres : un texte est une suite de codes, un par caractère.`,
    `Entre une majuscule et sa minuscule, il y a toujours 32 d'écart (A = 65, a = 97).`,
    `En Python, <code>ord()</code> donne le code d'un caractère et <code>chr()</code> fait l'inverse.`
  ]
},
"s-cp7": {
  exp: `Après la virgule, on multiplie par 2 : la partie entière obtenue (0 ou 1) donne le bit suivant. 0,625 → 1,25 → 0,5 → 1,0 donne 0,101.`,
  ex: [
    { c: `0,625 × 2 = 1,25  → 1\n0,25  × 2 = 0,5   → 0\n0,5   × 2 = 1,0   → 1   (fini)\n0,625 = 0,101 en binaire` },
    { c: `Vérification : 0,101 = 1/2 + 1/8 = 0,5 + 0,125 = 0,625` }
  ],
  more: [
    `Après la virgule, les colonnes valent 1/2, 1/4, 1/8, 1/16… soit 0,5 ; 0,25 ; 0,125 ; 0,0625.`,
    `On s'arrête quand il ne reste plus rien après la virgule. Pour certains nombres, comme 0,1, ça n'arrive jamais : leur écriture binaire est infinie.`,
    `C'est pour ça que l'ordinateur arrondit, et que 0,1 + 0,2 donne 0,30000000000000004 en Python.`
  ]
},

/* ---------------- Linux : déjà acquis ---------------- */
"s-sy1": {
  exp: `pwd (print working directory) affiche le chemin complet du dossier dans lequel tu te trouves.`,
  ex: [{ c: `$ pwd\n/home/ubuntu\n$ cd projets\n$ pwd\n/home/ubuntu/projets` }],
  more: [
    `Le terminal est toujours « quelque part » dans l'arborescence : toutes les commandes partent de ce dossier.`,
    `Les chemins relatifs (sans / au début) sont calculés à partir de ce dossier.`,
    `Perdu ? <code>pwd</code> pour savoir où tu es, <code>ls</code> pour voir ce qu'il y a, <code>cd</code> pour te déplacer.`
  ]
},
"s-sy2": {
  exp: `> écrit dans le fichier en effaçant ce qu'il contenait. >> ajoute à la fin sans rien effacer.`,
  ex: [{ c: `$ echo "bonjour" > notes.txt\n$ echo "suite" >> notes.txt\n$ cat notes.txt\nbonjour\nsuite\n$ echo "A" > notes.txt\n$ cat notes.txt\nA` }],
  more: [
    `Ces symboles envoient la sortie d'une commande dans un fichier au lieu de l'écran : c'est une redirection.`,
    `Les deux créent le fichier s'il n'existe pas.`,
    `Moyen mnémotechnique : un chevron remplace, deux chevrons ajoutent. En cas de doute, utilise >> : tu ne perds rien.`
  ]
},
"s-sy3": {
  exp: `mv déplace un fichier. Le « déplacer » vers un nouveau nom dans le même dossier, c'est le renommer.`,
  ex: [{ c: `$ mv a.txt b.txt          # renomme\n$ mv b.txt projets/       # déplace dans projets\n$ mv projets/b.txt c.txt  # ramène et renomme` }],
  more: [
    `Syntaxe : <code>mv source destination</code>.`,
    `Si la destination est un dossier existant, le fichier y est déplacé en gardant son nom.`,
    `Attention : si un fichier porte déjà le nom de destination, mv l'écrase sans prévenir. <code>mv -i</code> demande confirmation.`
  ]
},
"s-sy4": {
  exp: `rm supprime directement, sans passer par une corbeille : on ne peut pas annuler.`,
  ex: [{ c: `$ rm copie.txt        # supprime le fichier\n$ rm -i notes.txt     # demande confirmation avant\n$ rm -r essai/        # supprime un dossier et tout son contenu` }],
  more: [
    `Contrairement à l'explorateur de Windows, le terminal n'a pas de corbeille.`,
    `<code>rm -i</code> demande confirmation pour chaque fichier : utile quand tu débutes.`,
    `<code>rm -r</code> supprime un dossier entier avec tout ce qu'il contient : vérifie deux fois avec pwd et ls avant.`
  ]
},

/* ---------------- Leçon : Répéter avec for ---------------- */
"py-for:0": {
  exp: `range(n) produit n nombres en partant de 0 : la borne de fin n'est jamais incluse.`,
  ex: [{ c: `for i in range(5):\n    print(i, end=" ")`, out: `0 1 2 3 4` }],
  more: [
    `range(5) donne 0, 1, 2, 3, 4 : cinq nombres, car on commence à 0.`,
    `range(a, b) part de a et s'arrête avant b : range(2, 6) donne 2, 3, 4, 5.`,
    `C'est la même convention que les indices des listes, qui commencent aussi à 0.`
  ]
},
"py-for:1": {
  exp: `Comme la fin est exclue, il faut aller jusqu'à n + 1 pour que n soit inclus.`,
  ex: [{ c: `n = 4\nfor i in range(1, n + 1):\n    print(i)`, out: `1\n2\n3\n4` }],
  more: [
    `range(1, n) s'arrête à n − 1 : c'est une erreur très classique, dite « décalage de un ».`,
    `Pour vérifier, prends un petit n (3 par exemple) et écris à la main ce que donne le range.`,
    `On s'en sert pour les tables de multiplication, les sommes de 1 à n, les comptes…`
  ]
},
"py-for:2": {
  exp: `Le 3e argument dit de combien on avance à chaque tour. S'il est négatif, on recule.`,
  ex: [{ c: `for i in range(0, 10, 3):\n    print(i, end=" ")\nprint()\nfor i in range(5, 0, -1):\n    print(i, end=" ")`, out: `0 3 6 9\n5 4 3 2 1` }],
  more: [
    `range(a, b, pas) : on part de a, on ajoute le pas à chaque tour, et on s'arrête avant d'atteindre b.`,
    `Avec un pas négatif, a doit être plus grand que b : range(5, 0, -1) descend de 5 à 1.`,
    `range(0, 10, 2) donne les nombres pairs de 0 à 8.`
  ]
},

/* ---------------- Leçon : Ensembles, les bases ---------------- */
"math-ensembles-1:0": {
  exp: `L'union réunit tout ce qui est dans A, dans B, ou dans les deux, sans répéter les éléments communs.`,
  ex: [{ c: `A = {1, 2, 3}    B = {3, 4}\nA ∪ B = {1, 2, 3, 4}` }],
  more: [
    `∪ correspond au OU logique : x ∈ A ∪ B veut dire x ∈ A ou x ∈ B.`,
    `Un élément présent dans les deux n'apparaît qu'une fois, car un ensemble ne contient pas de doublons.`,
    `A est toujours inclus dans A ∪ B.`
  ]
},
"math-ensembles-1:1": {
  exp: `L'intersection ne garde que les éléments présents à la fois dans A et dans B.`,
  ex: [
    { c: `A = {1, 2, 3}    B = {3, 4}\nA ∩ B = {3}` },
    { c: `A = {1, 2}    B = {5, 6}\nA ∩ B = ∅   (rien en commun)` }
  ],
  more: [
    `∩ correspond au ET logique : x ∈ A ∩ B veut dire x ∈ A et x ∈ B.`,
    `Si A et B n'ont rien en commun, l'intersection est l'ensemble vide ∅ : on dit qu'ils sont disjoints.`,
    `A ∩ B est toujours inclus dans A et dans B.`
  ]
},
"math-ensembles-1:2": {
  exp: `∈ relie un élément à un ensemble (3 ∈ A). ⊂ relie deux ensembles : tout un ensemble est contenu dans un autre.`,
  ex: [{ c: `A = {1, 2, 3}\n2 ∈ A         vrai\n{2} ⊂ A       vrai\n{2, 5} ⊂ A    faux (5 ∉ A)` }],
  more: [
    `À gauche de ∈, il y a un objet. À gauche de ⊂, il y a un ensemble, avec ses accolades.`,
    `A ⊂ B veut dire : tout élément de A est aussi dans B.`,
    `∅ ⊂ A est toujours vrai, et A ⊂ A aussi.`
  ]
},
"math-ensembles-1:3": {
  exp: `Deux ensembles sont égaux s'ils ont exactement les mêmes éléments : on le prouve en montrant que chacun est inclus dans l'autre.`,
  ex: [{ c: `A = les entiers naturels pairs plus petits que 6\nB = {0, 2, 4}\nA ⊂ B : les pairs < 6 sont 0, 2 et 4\nB ⊂ A : 0, 2 et 4 sont pairs et < 6\ndonc A = B` }],
  more: [
    `Pour montrer A ⊂ B, on prend un élément quelconque de A et on prouve qu'il est dans B.`,
    `Puis on fait l'inverse pour B ⊂ A.`,
    `C'est la méthode standard en licence pour prouver une égalité d'ensembles, comme les lois de De Morgan.`
  ]
},

/* ---------------- Leçon : L'adresse IPv4 ---------------- */
"net-ip:0": {
  exp: `Chaque nombre d'une adresse IPv4 est stocké sur un octet, soit 8 bits : il va donc de 0 à 255.`,
  ex: [{ c: `192.168.1.10    valide\n192.168.1.300   invalide (300 > 255)\n255 = 11111111 en binaire` }],
  more: [
    `Une adresse IPv4, c'est 4 octets, soit 32 bits.`,
    `Un octet a 2⁸ = 256 valeurs possibles, de 0 à 255.`,
    `Au total, 2³² ≈ 4,3 milliards d'adresses, ce qui ne suffit plus pour tous les appareils : d'où IPv6, avec 128 bits.`
  ]
},
"net-ip:1": {
  exp: `Le masque indique quelle partie de l'adresse désigne le réseau (les bits à 1) et quelle partie désigne la machine (les bits à 0).`,
  ex: [{ c: `Adresse : 192.168.1.10\nMasque  : 255.255.255.0\nRéseau  : 192.168.1      Machine : 10` }],
  more: [
    `Deux machines sont sur le même réseau quand leur partie réseau est identique : elles se parlent directement.`,
    `Sinon, elles doivent passer par un routeur : la passerelle.`,
    `Le calcul exact est un ET bit à bit entre l'adresse et le masque, qui donne l'adresse du réseau.`
  ]
},
"net-ip:2": {
  exp: `/24 veut dire que les 24 premiers bits de l'adresse forment la partie réseau. Trois octets à 1 et un octet à 0 : 255.255.255.0.`,
  ex: [{ c: `/24 → 11111111.11111111.11111111.00000000 = 255.255.255.0\n/16 → 255.255.0.0\n/8  → 255.0.0.0` }],
  more: [
    `C'est la notation CIDR : 192.168.1.0/24 désigne tout le réseau 192.168.1.x.`,
    `Avec /24, il reste 8 bits pour les machines : 256 adresses, dont 254 utilisables (la première désigne le réseau, la dernière sert à la diffusion).`,
    `Plus le nombre après / est grand, plus le réseau est petit.`
  ]
},
"net-ip:3": {
  exp: `La passerelle est le routeur qui fait sortir les paquets du réseau local vers les autres réseaux, comme Internet. Chez toi, c'est ta box.`,
  ex: [{ c: `Ton PC   : 192.168.1.20\nTa box   : 192.168.1.1    ← passerelle par défaut\nUn site  : sur un autre réseau → les paquets passent par la box` }],
  more: [
    `Quand la destination est sur le même réseau, la machine lui envoie directement. Sinon, elle envoie à la passerelle.`,
    `Sous Windows, <code>ipconfig</code> affiche ta « passerelle par défaut ».`,
    `Sans passerelle, tu joins les appareils de ton réseau local, mais pas Internet.`
  ]
},

/* ---------------- Leçon : Répéter avec while ---------------- */
"py-while:0": {
  exp: `while répète tant qu'une condition reste vraie : c'est utile quand le nombre de tours dépend de ce qui se passe pendant la boucle.`,
  ex: [{ c: `n = 1\ntours = 0\nwhile n < 100:\n    n = n * 2\n    tours += 1\nprint(n, tours)`, out: `128 7`, n: `On ne savait pas à l'avance qu'il faudrait 7 tours.` }],
  more: [
    `for : tu connais le nombre de tours à l'avance (10 fois, chaque élément d'une liste…).`,
    `while : tu attends un événement (une saisie valide, un nombre qui dépasse un seuil, un reste nul…).`,
    `Tout for peut s'écrire avec while, mais for est plus court et évite les boucles infinies.`
  ]
},
"py-while:1": {
  exp: `Si rien dans la boucle ne modifie ce que la condition teste, la condition reste vraie pour toujours.`,
  ex: [
    { c: `x = 5\nwhile x > 0:\n    print(x)      # boucle infinie : x ne change jamais` },
    { c: `x = 5\nwhile x > 0:\n    print(x)\n    x = x - 1     # corrigé`, out: `5\n4\n3\n2\n1` }
  ],
  more: [
    `Avant d'écrire un while, demande-toi : quelle ligne va finir par rendre la condition fausse ?`,
    `Sur le site, un programme qui tourne plus de 2 secondes est arrêté. Dans un vrai terminal, on l'arrête avec Ctrl + C.`,
    `Erreur fréquente : modifier une autre variable que celle de la condition.`
  ]
},
"py-while:2": {
  exp: `// fait une division entière : il garde le quotient et jette le reste. Diviser par 10 revient donc à supprimer le dernier chiffre.`,
  ex: [{ c: `print(1234 // 10)\nprint(1234 % 10)\nprint(7 // 2)`, out: `123\n4\n3` }],
  more: [
    `n // 10 enlève le dernier chiffre, n % 10 le donne : ensemble, ils permettent de parcourir les chiffres d'un nombre.`,
    `/ fait une division avec virgule : 7 / 2 donne 3.5, alors que 7 // 2 donne 3.`,
    `Schéma typique : <code>while n &gt; 0:</code> on traite n % 10, puis on fait n = n // 10.`
  ]
},

/* ---------------- Leçon : Les portes logiques ---------------- */
"cpu-portes:0": {
  exp: `ET (AND) ne donne 1 que si ses deux entrées valent 1. Une seule entrée à 0 suffit à donner 0.`,
  ex: [{ c: `0 ET 0 = 0\n0 ET 1 = 0\n1 ET 0 = 0\n1 ET 1 = 1` }],
  more: [
    `C'est le ET de la logique, avec 1 pour vrai et 0 pour faux.`,
    `Image : deux interrupteurs l'un après l'autre. Le courant ne passe que si les deux sont fermés.`,
    `En Python, <code>&amp;</code> fait un ET bit à bit : 1 &amp; 1 vaut 1, 1 &amp; 0 vaut 0.`
  ]
},
"cpu-portes:1": {
  exp: `XOR (OU exclusif) donne 1 quand les deux entrées sont différentes, et 0 quand elles sont identiques.`,
  ex: [{ c: `0 XOR 0 = 0\n0 XOR 1 = 1\n1 XOR 0 = 1\n1 XOR 1 = 0` }],
  more: [
    `C'est le « ou bien » du français : l'un ou l'autre, mais pas les deux.`,
    `Différence avec OU : 1 OU 1 = 1, mais 1 XOR 1 = 0.`,
    `En Python, <code>^</code> fait un XOR bit à bit.`
  ]
},
"cpu-portes:2": {
  exp: `Additionner deux bits donne un bit de somme et une retenue. La somme vaut 1 si les bits sont différents (XOR), la retenue vaut 1 s'ils valent tous les deux 1 (ET).`,
  ex: [{ c: `A + B  | somme  retenue\n0 + 0  |   0       0\n0 + 1  |   1       0\n1 + 0  |   1       0\n1 + 1  |   0       1     (1 + 1 = 10 en binaire)` }],
  more: [
    `La colonne somme est exactement la table du XOR, et la colonne retenue celle du ET.`,
    `Un additionneur complet ajoute aussi la retenue de la colonne précédente. En en chaînant 8, on additionne deux octets.`,
    `C'est avec ces circuits que le processeur fait ses additions.`
  ]
},

/* ---------------- Leçon : Différence, complémentaire, cardinal ---------------- */
"math-ensembles-2:0": {
  exp: `A \\ B part de A et retire tout ce qui est aussi dans B.`,
  ex: [{ c: `A = {1, 2, 3, 4}    B = {3, 4, 5}\nA \\ B = {1, 2}\nB \\ A = {5}` }],
  more: [
    `x ∈ A \\ B veut dire x ∈ A et x ∉ B.`,
    `L'ordre compte : A \\ B et B \\ A sont en général différents.`,
    `Si E est l'ensemble de référence, le complémentaire de A est E \\ A.`
  ]
},
"math-ensembles-2:1": {
  exp: `En faisant |A| + |B|, les éléments communs sont comptés deux fois : on retire donc une fois |A ∩ B|.`,
  ex: [{ c: `A = {1, 2, 3, 4}    B = {3, 4, 5}\n|A| + |B| = 4 + 3 = 7    (3 et 4 comptés deux fois)\n|A ∪ B| = 7 − |A ∩ B| = 7 − 2 = 5` }],
  more: [
    `C'est le principe d'inclusion-exclusion, la base du dénombrement.`,
    `Si A et B sont disjoints (A ∩ B = ∅), on a simplement |A ∪ B| = |A| + |B|.`,
    `Exemple concret : dans une classe, 12 élèves font de l'anglais, 8 de l'espagnol et 3 les deux. Ils sont 12 + 8 − 3 = 17 à faire au moins une langue.`
  ]
},
"math-ensembles-2:2": {
  exp: `Chaque élément de A peut être associé à chaque élément de B : on obtient |A| × |B| couples.`,
  ex: [{ c: `A = {1, 2, 3}    B = {x, y}\nA × B = {(1,x), (1,y), (2,x), (2,y), (3,x), (3,y)}\n|A × B| = 3 × 2 = 6` }],
  more: [
    `C'est le principe multiplicatif : 3 hauts et 4 pantalons donnent 3 × 4 = 12 tenues.`,
    `Les coordonnées (x, y) d'un point du plan sont des éléments de ℝ × ℝ.`,
    `En SQL, une jointure part d'un produit cartésien entre deux tables.`
  ]
},
"math-ensembles-2:3": {
  exp: `Un couple (a, b) a un premier et un second élément : (1, 2) ≠ (2, 1). Un ensemble n'a pas d'ordre : {1, 2} = {2, 1}.`,
  ex: [{ c: `(1, 2) ≠ (2, 1)\n{1, 2} = {2, 1}\n(1, 1) est un couple valide, mais {1, 1} = {1}` }],
  more: [
    `Deux couples sont égaux quand leurs premiers éléments sont égaux et leurs seconds aussi.`,
    `Les points d'un graphique sont des couples : (2, 5) et (5, 2) ne sont pas au même endroit.`,
    `En Python, un tuple (1, 2) se comporte comme un couple, et un set {1, 2} comme un ensemble.`
  ]
},

/* ---------------- Leçon : Les chemins Linux ---------------- */
"sys-chemins:0": {
  exp: `Un chemin absolu commence par / : il décrit l'emplacement depuis la racine, donc il marche où que tu sois.`,
  ex: [{ c: `/home/ubuntu/projets/notes.txt   absolu\nprojets/notes.txt                relatif (dépend de pwd)\n~/projets/notes.txt              absolu (~ = /home/ubuntu)` }],
  more: [
    `La racine / contient tout le système : /home pour les utilisateurs, /etc pour la configuration, /usr pour les programmes…`,
    `Un chemin relatif dépend du dossier actuel : depuis /home/ubuntu, projets/notes.txt marche, mais pas depuis /etc.`,
    `Dans un script, préfère les chemins absolus : ils ne dépendent pas de l'endroit d'où on lance le script.`
  ]
},
"sys-chemins:1": {
  exp: `. désigne le dossier où tu es, et .. le dossier juste au-dessus.`,
  ex: [{ c: `$ pwd\n/home/ubuntu/projets\n$ cd ..\n$ pwd\n/home/ubuntu\n$ ./salut.sh      # lance le script du dossier actuel` }],
  more: [
    `On peut les enchaîner : ../.. remonte de deux niveaux.`,
    `On les combine avec des noms : ../photos désigne le dossier photos voisin.`,
    `./script.sh est nécessaire pour lancer un script du dossier actuel : Linux ne cherche pas les programmes dans le dossier courant par défaut.`
  ]
},
"sys-chemins:2": {
  exp: `cd sans argument te ramène directement dans ton dossier personnel, ~ (/home/ubuntu).`,
  ex: [{ c: `$ cd /etc\n$ cd\n$ pwd\n/home/ubuntu\n$ cd -\n/etc` }],
  more: [
    `<code>cd ~</code> fait la même chose.`,
    `<code>cd -</code> revient au dossier précédent, pratique pour faire des allers-retours.`,
    `Tape le début d'un nom puis Tab : le terminal complète tout seul.`
  ]
},

/* ---------------- Leçon : Compter et additionner ---------------- */
"py-accumulateurs:0": {
  exp: `Un accumulateur se crée avant la boucle (pour ne pas être remis à 0), se met à jour à chaque tour, et s'affiche après la boucle.`,
  ex: [{ c: `total = 0                # avant\nfor i in range(1, 5):\n    total += i           # dans\nprint(total)             # après`, out: `10` }],
  more: [
    `Créé dans la boucle, il serait remis à 0 à chaque tour et ne garderait que la dernière valeur.`,
    `Affiché dans la boucle, il apparaîtrait à chaque tour (1, 3, 6, 10) au lieu d'une seule fois.`,
    `Même schéma pour un compteur, une moyenne, un maximum ou une liste qu'on remplit avec append.`
  ]
},
"py-accumulateurs:1": {
  exp: `total += x est un raccourci pour total = total + x : on ajoute x à la valeur actuelle de total.`,
  ex: [{ c: `total = 10\ntotal += 5\nprint(total)\nn = 3\nn *= 2\nprint(n)`, out: `15\n6` }],
  more: [
    `Il existe aussi <code>-=</code>, <code>*=</code> et <code>/=</code> sur le même modèle.`,
    `La variable doit déjà exister : total += 5 sans total = … avant provoque une NameError.`,
    `Avec du texte, += colle : mot = "ab", puis mot += "c" donne "abc".`
  ]
},
"py-accumulateurs:2": {
  exp: `Avant la boucle, on n'a encore rien compté : le compteur part de 0, et on ajoute 1 chaque fois que la condition est vraie.`,
  ex: [{ c: `nb = 0\nfor i in range(1, 11):\n    if i % 3 == 0:\n        nb += 1\nprint(nb)`, out: `3` }],
  more: [
    `Un compteur répond à « combien ? », un accumulateur à « quel total ? ».`,
    `Si aucune valeur ne remplit la condition, le compteur reste à 0 : c'est le bon résultat.`,
    `Pour un produit (multiplier des valeurs entre elles), on part de 1, pas de 0.`
  ]
},

/* ---------------- Leçon : La division euclidienne ---------------- */
"math-division:0": {
  exp: `a = b × q + r : q est le nombre de fois que b « rentre » dans a, et r ce qui reste. Le reste est toujours plus petit que b.`,
  ex: [{ c: `17 = 5 × 3 + 2    → q = 3, r = 2\n20 = 4 × 5 + 0    → q = 5, r = 0 (4 divise 20)` }],
  more: [
    `Le reste doit vérifier 0 ≤ r &lt; b : sinon, b pourrait encore rentrer une fois de plus.`,
    `r = 0 veut dire que b divise a, autrement dit que a est un multiple de b.`,
    `Exemple concret : 17 bonbons pour 5 enfants, chacun en reçoit 3 et il en reste 2.`
  ]
},
"math-division:1": {
  exp: `En Python, // donne le quotient et % le reste de la division euclidienne.`,
  ex: [{ c: `print(17 // 5, 17 % 5)\nprint(135 // 60, 135 % 60)`, out: `3 2\n2 15` }],
  more: [
    `Conversion d'unités : 135 minutes = 135 // 60 heures et 135 % 60 minutes, soit 2 h 15.`,
    `On peut toujours vérifier : b × (a // b) + (a % b) redonne a.`,
    `Attention : / fait la division décimale (17 / 5 = 3.4).`
  ]
},
"math-division:2": {
  exp: `Diviser par 10 décale les chiffres : le reste de la division par 10 est donc toujours le chiffre des unités.`,
  ex: [{ c: `n = 2026\nprint(n % 10)\nprint(n // 10)`, out: `6\n202` }],
  more: [
    `n % 100 donne les deux derniers chiffres, n % 1000 les trois derniers.`,
    `En répétant n % 10 puis n // 10, on récupère tous les chiffres un par un, de droite à gauche.`,
    `C'est le même principe en binaire avec % 2 et // 2 : c'est ainsi qu'on convertit un nombre en binaire.`
  ]
},

/* ---------------- Leçon : Les négatifs en binaire (CA2) ---------------- */
"cpu-ca2:0": {
  exp: `Pour écrire −x : on écrit x en binaire, on inverse chaque bit (0 devient 1 et 1 devient 0), puis on ajoute 1.`,
  ex: [{ c: `x = 6      → 00000110\ninverser   → 11111001\n+ 1        → 11111010 = −6` }],
  more: [
    `Méthode rapide à la main : recopie les bits depuis la droite jusqu'au premier 1 inclus, puis inverse tous les autres. Pour 00000110, on recopie « 10 » et on inverse « 000001 » : 11111010.`,
    `Vérification : x + (−x) doit donner 00000000, en ignorant la retenue finale. 00000110 + 11111010 = 1 00000000.`,
    `Inverser sans ajouter 1 donne le CA1, une autre représentation qui a deux zéros.`
  ]
},
"cpu-ca2:1": {
  exp: `Sur 8 bits, il y a 256 valeurs : la moitié pour les négatifs (−128 à −1), l'autre pour 0 et les positifs (0 à 127).`,
  ex: [{ c: `01111111 = 127    (le plus grand)\n10000000 = −128   (le plus petit)\n11111111 = −1` }],
  more: [
    `Le bit de gauche indique le signe : 0 pour positif, 1 pour négatif.`,
    `Sur n bits : de −2ⁿ⁻¹ à 2ⁿ⁻¹ − 1. Sur 16 bits : de −32 768 à 32 767.`,
    `Dépasser la plage crée un débordement : 127 + 1 donne −128 sur 8 bits.`
  ]
},
"cpu-ca2:2": {
  exp: `Avec le CA2, soustraire revient à additionner le négatif : A − B = A + (−B). La retenue qui sort à gauche est ignorée.`,
  ex: [{ c: `9 − 4 = 9 + CA2(4)\n  00001001\n+ 11111100\n= 1 00000101   → on ignore le 1 de gauche\n= 00000101 = 5` }],
  more: [
    `C'est tout l'intérêt du CA2 : le processeur n'a besoin que d'un additionneur pour additionner et soustraire.`,
    `Si le résultat commence par 1, il est négatif : prends son CA2 pour lire sa valeur.`,
    `Exemple : 4 − 9 = 00000100 + 11110111 = 11111011, soit −5.`
  ]
},

/* ---------------- Leçon : Les listes ---------------- */
"py-listes:0": {
  exp: `Les éléments d'une liste sont numérotés à partir de 0 : le premier est l[0], le deuxième l[1]…`,
  ex: [{ c: `l = [4, 8, 15, 16]\nprint(l[0], l[1], l[3])`, out: `4 8 16` }],
  more: [
    `Dans une liste de n éléments, les indices vont de 0 à n − 1.`,
    `l[n] n'existe pas et provoque une IndexError.`,
    `C'est la même convention que range(n), qui va de 0 à n − 1.`
  ]
},
"py-listes:1": {
  exp: `Les indices négatifs comptent depuis la fin : l[-1] est le dernier élément, l[-2] l'avant-dernier.`,
  ex: [{ c: `l = [4, 8, 15, 16]\nprint(l[-1], l[-2])\nprint(l[len(l) - 1])`, out: `16 15\n16` }],
  more: [
    `l[-1] marche quelle que soit la taille de la liste : c'est plus simple que l[len(l) - 1].`,
    `Sur une liste vide, l[-1] provoque une IndexError.`,
    `Ça marche aussi sur le texte : "bonjour"[-1] donne "r".`
  ]
},
"py-listes:2": {
  exp: `append ajoute un élément à la fin de la liste, qui grandit d'une case.`,
  ex: [{ c: `notes = []\nnotes.append(12)\nnotes.append(15)\nprint(notes, len(notes))`, out: `[12, 15] 2` }],
  more: [
    `On part souvent d'une liste vide [] qu'on remplit dans une boucle avec append.`,
    `append modifie la liste elle-même : on n'écrit pas notes = notes.append(…).`,
    `Pour insérer ailleurs qu'à la fin, il existe insert(position, valeur).`
  ]
},
"py-listes:3": {
  exp: `len(l) renvoie le nombre d'éléments de la liste.`,
  ex: [{ c: `l = [4, 8, 15, 16, 23]\nprint(len(l))\nprint(len([]))`, out: `5\n0` }],
  more: [
    `Le dernier indice valable est len(l) − 1.`,
    `len marche aussi sur le texte : len("abc") vaut 3.`,
    `Moyenne d'une liste : sum(l) / len(l).`
  ]
},

/* ---------------- Leçon : Le modèle en couches ---------------- */
"net-couches:0": {
  exp: `TCP/IP découpe la communication en 4 couches, de la plus proche du programme à la plus proche du câble : application, transport, internet, accès réseau.`,
  ex: [{ c: `Application    HTTP, DNS         le contenu\nTransport      TCP, UDP          le bon programme (port)\nInternet       IP                la bonne machine (adresse IP)\nAccès réseau   Ethernet, Wi-Fi   le voisin direct (MAC)` }],
  more: [
    `Chaque couche ne s'occupe que de son problème et s'appuie sur celle du dessous.`,
    `Quand tu ouvres un site : HTTP demande la page, TCP vérifie que tout arrive, IP trouve le serveur, et le Wi-Fi transporte les bits.`,
    `Le modèle OSI décrit la même chose en 7 couches.`
  ]
},
"net-couches:1": {
  exp: `Le DNS est l'annuaire d'Internet : il traduit un nom facile à retenir (google.com) en adresse IP, que les machines utilisent.`,
  ex: [{ c: `$ ping google.com\n→ le DNS répond : google.com = une adresse IP\n→ le ping part vers cette adresse` }],
  more: [
    `Sans DNS, il faudrait retenir l'adresse IP de chaque site.`,
    `Si ping 8.8.8.8 marche mais pas ping google.com, c'est souvent le DNS qui est en panne.`,
    `Le DNS fait partie de la couche application.`
  ]
},
"net-couches:2": {
  exp: `TCP numérote les données, vérifie qu'elles arrivent et renvoie ce qui manque. Pour un fichier, on ne peut perdre aucun octet.`,
  ex: [{ c: `TCP : web, mail, téléchargement     → tout doit arriver\nUDP : appel vidéo, jeu en ligne     → la rapidité compte plus qu'un paquet perdu` }],
  more: [
    `TCP établit d'abord une connexion, puis garantit l'ordre et l'intégrité des données.`,
    `UDP envoie sans vérifier : c'est plus rapide, mais un paquet peut se perdre.`,
    `Les deux utilisent des ports pour livrer les données au bon programme (443 pour le web sécurisé).`
  ]
},
"net-couches:3": {
  exp: `À l'envoi, chaque couche emballe les données de la couche du dessus avec ses propres informations (son en-tête), comme une lettre glissée dans des enveloppes successives.`,
  ex: [{ c: `[ Ethernet [ IP [ TCP [ HTTP : la page demandée ] ] ] ]\nÀ la réception, chaque couche ouvre son enveloppe.` }],
  more: [
    `L'en-tête TCP contient les ports, l'en-tête IP les adresses IP, l'en-tête Ethernet les adresses MAC.`,
    `Un routeur n'ouvre que jusqu'à la couche IP : il regarde l'adresse de destination, pas le contenu.`,
    `L'opération inverse, à la réception, s'appelle la désencapsulation.`
  ]
},

/* ---------------- Leçon : PGCD et algorithme d'Euclide ---------------- */
"math-pgcd:0": {
  exp: `Le PGCD est le plus grand nombre qui divise les deux nombres sans reste.`,
  ex: [{ c: `Diviseurs de 12 : 1, 2, 3, 4, 6, 12\nDiviseurs de 18 : 1, 2, 3, 6, 9, 18\nCommuns : 1, 2, 3, 6   → PGCD = 6` }],
  more: [
    `Lister les diviseurs marche pour de petits nombres, mais devient très long pour de grands.`,
    `L'algorithme d'Euclide trouve le PGCD en quelques divisions, même pour des nombres énormes.`,
    `Usage courant : simplifier une fraction. 12/18 = (12 ÷ 6)/(18 ÷ 6) = 2/3.`
  ]
},
"math-pgcd:1": {
  exp: `Le PGCD de a et b est aussi celui de b et du reste a % b. On répète jusqu'à un reste nul : le dernier diviseur est le PGCD.`,
  ex: [
    { c: `PGCD(48, 36) :\n48 = 36 × 1 + 12\n36 = 12 × 3 + 0    → PGCD = 12` },
    { c: `a = 48\nb = 36\nwhile b != 0:\n    r = a % b\n    a = b\n    b = r\nprint(a)`, out: `12` }
  ],
  more: [
    `Pourquoi ça marche : tout diviseur commun de a et b divise aussi a − b × q, c'est-à-dire le reste.`,
    `Les nombres diminuent à chaque étape, donc l'algorithme s'arrête toujours.`,
    `PGCD(a, 0) = a, car tout nombre divise 0.`
  ]
},
"math-pgcd:2": {
  exp: `Deux nombres sont premiers entre eux quand leur seul diviseur commun est 1, c'est-à-dire quand leur PGCD vaut 1. Ils n'ont pas besoin d'être premiers eux-mêmes.`,
  ex: [{ c: `PGCD(8, 15) = 1   → premiers entre eux (8 et 15 ne sont pas premiers)\nPGCD(8, 12) = 4   → pas premiers entre eux` }],
  more: [
    `Une fraction a/b est irréductible exactement quand a et b sont premiers entre eux.`,
    `Deux nombres premiers différents sont toujours premiers entre eux.`,
    `Cette notion est au cœur du chiffrement RSA, utilisé sur Internet.`
  ]
},

/* ---------------- Leçon : Les droits sur les fichiers ---------------- */
"sys-permissions:0": {
  exp: `Chaque droit a une valeur : lire r = 4, écrire w = 2, exécuter x = 1. On additionne les droits présents pour obtenir un chiffre de 0 à 7.`,
  ex: [{ c: `rwx = 4 + 2 + 1 = 7\nrw- = 4 + 2 + 0 = 6\nr-x = 4 + 0 + 1 = 5\nr-- = 4 + 0 + 0 = 4` }],
  more: [
    `Ce sont les valeurs des bits : rwx = 111 en binaire = 7, r-x = 101 = 5.`,
    `Trois chiffres pour trois groupes : propriétaire, groupe, autres. chmod 754 donne rwx r-x r--.`,
    `Chaque chiffre de 0 à 7 correspond à une seule combinaison de droits.`
  ]
},
"sys-permissions:1": {
  exp: `644 = rw- r-- r-- : le propriétaire peut lire et modifier, les autres peuvent seulement lire. C'est le réglage classique d'un fichier.`,
  ex: [{ c: `-rw-r--r--   644   fichier texte classique\n-rwxr-xr-x   755   script ou programme\ndrwxr-xr-x   755   dossier` }],
  more: [
    `Le premier chiffre concerne le propriétaire (u), le deuxième le groupe (g), le troisième les autres (o).`,
    `Pour un dossier, x permet d'y entrer : un dossier en 644 ne peut pas être ouvert avec cd.`,
    `<code>ls -l</code> affiche les droits sous forme de lettres.`
  ]
},
"sys-permissions:2": {
  exp: `chmod u+x ajoute (+) le droit d'exécution (x) au propriétaire (u), sans toucher aux autres droits.`,
  ex: [{ c: `$ ls -l salut.sh\n-rw-r--r-- ... salut.sh\n$ chmod u+x salut.sh\n$ ls -l salut.sh\n-rwxr--r-- ... salut.sh\n$ ./salut.sh\nBonjour` }],
  more: [
    `Lettres : u (propriétaire), g (groupe), o (autres), a (tous). Opérations : + ajoute, - retire, = fixe.`,
    `<code>chmod go-w</code> retire l'écriture au groupe et aux autres.`,
    `La forme en chiffres (chmod 755) fixe tous les droits d'un coup ; la forme en lettres ne modifie que ce que tu indiques.`
  ]
},

/* ---------------- Leçon : Fonctions qui renvoient ---------------- */
"py-return:0": {
  exp: `print montre une valeur à l'écran, mais le programme ne peut pas la réutiliser. return renvoie la valeur au code qui a appelé la fonction, qui peut la ranger ou calculer avec.`,
  ex: [{ c: `def double(x):\n    return x * 2\n\ny = double(5) + 1\nprint(y)`, out: `11` }],
  more: [
    `Une bonne fonction calcule et renvoie ; c'est le programme principal qui décide d'afficher.`,
    `On peut utiliser l'appel directement dans un calcul, comme double(5) + 1, ou dans un print.`,
    `return peut renvoyer n'importe quoi : un nombre, un texte, un booléen, une liste.`
  ]
},
"py-return:1": {
  exp: `Sans return, une fonction renvoie automatiquement None, une valeur spéciale qui veut dire « rien ».`,
  ex: [{ c: `def g(x):\n    print(x * 2)\n\ny = g(3)\nprint(y)`, out: `6\nNone` }],
  more: [
    `C'est le piège classique : la fonction affiche le bon résultat, mais la variable ne contient rien.`,
    `Calculer avec None provoque une TypeError : None + 1 est impossible.`,
    `Si une variable vaut None de façon inattendue, vérifie que la fonction a bien un return.`
  ]
},
"py-return:2": {
  exp: `Dès qu'un return s'exécute, la fonction s'arrête et renvoie sa valeur. Les lignes suivantes de la fonction sont ignorées.`,
  ex: [{ c: `def signe(n):\n    if n < 0:\n        return "négatif"\n    return "positif ou nul"\n\nprint(signe(-3))\nprint(signe(4))`, out: `négatif\npositif ou nul` }],
  more: [
    `On peut s'en servir pour sortir dès qu'on a la réponse, sans else.`,
    `Un return placé dans une boucle arrête à la fois la boucle et la fonction.`,
    `Le code placé après un return dans le même bloc ne s'exécutera jamais.`
  ]
},

/* ---------------- Leçon : Tables et requêtes SELECT ---------------- */
"bdd-select:0": {
  exp: `Une table ressemble à un tableau : chaque ligne décrit une chose (un élève), chaque colonne une de ses caractéristiques (son nom, son âge).`,
  ex: [{ c: `id | nom  | age | ville\n 1 | Inès |  19 | Melun     ← une ligne = un élève\n     ↑ une colonne = un attribut (le nom)` }],
  more: [
    `Toutes les lignes d'une table ont les mêmes colonnes.`,
    `Chaque colonne a un type : texte, nombre entier, date…`,
    `Une base contient souvent plusieurs tables liées entre elles (élèves, classes, notes).`
  ]
},
"bdd-select:1": {
  exp: `La clé primaire est une colonne dont la valeur est différente pour chaque ligne : elle permet de désigner une ligne sans ambiguïté.`,
  ex: [{ c: `id | nom\n 1 | Inès\n 2 | Hugo\n 3 | Inès    ← deux Inès, mais des id différents` }],
  more: [
    `Le nom ne suffit pas : deux élèves peuvent s'appeler pareil.`,
    `On utilise souvent un id numéroté automatiquement.`,
    `Une autre table peut désigner une ligne grâce à sa clé : c'est une clé étrangère, la base des jointures.`
  ]
},
"bdd-select:2": {
  exp: `SELECT dit quelles colonnes afficher, FROM dans quelle table chercher, et WHERE quelles lignes garder.`,
  ex: [{ c: `SELECT nom, age      -- les colonnes\nFROM eleves          -- la table\nWHERE age >= 18;     -- le filtre\n→ Inès 19\n  Sami 21` }],
  more: [
    `Lis une requête dans l'ordre FROM → WHERE → SELECT : d'abord la table, puis le filtre, puis les colonnes.`,
    `<code>SELECT *</code> affiche toutes les colonnes.`,
    `On combine des conditions avec AND et OR, comme en Python : <code>WHERE age &gt;= 18 AND ville = 'Melun'</code>.`
  ]
}
};
