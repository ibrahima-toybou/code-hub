/* Contenu de Code Hub : leçons, projets, cartes de départ, feuille de route. */
window.CH = window.CH || {};

CH.subjects = [
  { id: "py",   name: "Python",       long: "Programmation" },
  { id: "math", name: "Maths",        long: "Maths pour l'informatique" },
  { id: "cpu",  name: "Ordinateur",   long: "Fonctionnement de l'ordinateur" },
  { id: "sys",  name: "Linux",        long: "Linux et systèmes" },
  { id: "net",  name: "Réseaux",      long: "Réseaux" },
  { id: "bdd",  name: "Données",      long: "Bases de données" }
];

CH.lessons = [
/* ------------------------------------------------------------ 1 */
{
  id: "py-for", s: "py", title: "Répéter avec for", min: 10,
  goal: "Répéter une action un nombre précis de fois et parcourir une suite de nombres.",
  body: [
    "Une boucle répète un bloc de code. La boucle <code>for</code> sert quand on sait combien de fois répéter : <code>for i in range(5):</code> exécute le bloc 5 fois, avec <code>i</code> qui vaut 0, puis 1, 2, 3 et 4.",
    "<code>range</code> a trois formes. <code>range(n)</code> va de 0 à n − 1. <code>range(a, b)</code> va de a à b − 1. <code>range(a, b, pas)</code> avance de <em>pas</em> en <em>pas</em>, et le pas peut être négatif. La borne de fin n'est jamais incluse.",
    "Comme pour <code>if</code>, la ligne se termine par <code>:</code> et le bloc répété est indenté. Ce qui n'est plus indenté s'exécute une seule fois, après la boucle.",
    "<code>for</code> parcourt aussi les caractères d'un texte : <code>for lettre in \"abc\":</code> donne a, puis b, puis c."
  ],
  code: "for i in range(1, 4):\n    print(\"Tour\", i)\nprint(\"Fini\")",
  traps: [
    "<code>range(1, 10)</code> s'arrête à 9, pas à 10.",
    "Un <code>print</code> mal indenté se retrouve hors de la boucle et ne s'affiche qu'une fois.",
    "<code>for i in 5:</code> provoque une erreur : il faut <code>range(5)</code>."
  ],
  tip: "Pour aller de 1 à n inclus, écris <code>range(1, n + 1)</code>.",
  exs: [
    { t: "mcq", q: "Combien de fois s'affiche « ok » ?<pre>for i in range(4):\n    print(\"ok\")</pre>", o: ["3", "4", "5"], a: 1, why: "range(4) donne 0, 1, 2, 3 : quatre tours." },
    { t: "mcq", q: "Quels nombres donne <code>range(2, 6)</code> ?", o: ["2, 3, 4, 5, 6", "2, 3, 4, 5", "3, 4, 5, 6"], a: 1, why: "On part de 2 et on s'arrête avant 6." },
    { t: "type", q: "Quel est le dernier nombre affiché ?<pre>for i in range(0, 10, 3):\n    print(i)</pre>", a: ["9"], why: "On avance de 3 en 3 : 0, 3, 6, 9. Le suivant, 12, dépasse la borne." },
    { t: "code", title: "Table de multiplication",
      q: "Demande un entier n, puis affiche sa table de 1 à 10 au format <code>7 x 1 = 7</code>.",
      starter: "n = int(input(\"Quelle table ? \"))\n",
      tests: [
        { in: ["7"], out: "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70" },
        { in: ["2"], out: "2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n2 x 4 = 8\n2 x 5 = 10\n2 x 6 = 12\n2 x 7 = 14\n2 x 8 = 16\n2 x 9 = 18\n2 x 10 = 20" }
      ],
      hint: "Fais varier i de 1 à 10 avec range(1, 11), et utilise un f-string : f\"{n} x {i} = {n * i}\".",
      sol: "n = int(input(\"Quelle table ? \"))\nfor i in range(1, 11):\n    print(f\"{n} x {i} = {n * i}\")" },
    { t: "code", title: "Compte à rebours",
      q: "Demande un entier n, affiche n, n − 1, … jusqu'à 1 (un nombre par ligne), puis <code>Décollage !</code>",
      starter: "n = int(input(\"Départ : \"))\n",
      tests: [
        { in: ["3"], out: "3\n2\n1\nDécollage !" },
        { in: ["1"], out: "1\nDécollage !" }
      ],
      hint: "range accepte un pas négatif : range(n, 0, -1) descend de n jusqu'à 1.",
      sol: "n = int(input(\"Départ : \"))\nfor i in range(n, 0, -1):\n    print(i)\nprint(\"Décollage !\")" }
  ],
  cards: [
    { q: "Que donne range(5) ?", a: "0, 1, 2, 3, 4 : cinq nombres, la fin n'est pas incluse." },
    { q: "Comment parcourir de 1 à n inclus ?", a: "for i in range(1, n + 1):" },
    { q: "À quoi sert le 3e argument de range(a, b, pas) ?", a: "C'est le pas : de combien on avance à chaque tour. Il peut être négatif." }
  ]
},
/* ------------------------------------------------------------ 2 */
{
  id: "math-ensembles-1", s: "math", title: "Ensembles : les bases", min: 10,
  goal: "Lire et utiliser ∈, ⊂, ∪ et ∩, et faire le lien avec la logique.",
  body: [
    "Un ensemble est une collection d'objets distincts, sans ordre : {1, 2, 3} = {3, 1, 2}, et {1, 1, 2} = {1, 2}. On écrit x ∈ A quand x appartient à A, et x ∉ A sinon.",
    "A ⊂ B (A est inclus dans B) veut dire que tout élément de A est aussi dans B. En logique : ∀x, x ∈ A ⇒ x ∈ B. L'ensemble vide ∅ est inclus dans tous les ensembles.",
    "L'<strong>union</strong> A ∪ B contient les éléments qui sont dans A <em>ou</em> dans B. L'<strong>intersection</strong> A ∩ B contient ceux qui sont dans A <em>et</em> dans B. Tu retrouves le OU et le ET de la logique.",
    "Pour prouver que deux ensembles sont égaux, on montre A ⊂ B puis B ⊂ A : c'est la double inclusion."
  ],
  pre: "A = {1, 2, 3, 4}     B = {3, 4, 5}\n\nA ∪ B = {1, 2, 3, 4, 5}\nA ∩ B = {3, 4}\n2 ∈ A        2 ∉ B\n{3, 4} ⊂ A",
  traps: [
    "∈ relie un élément à un ensemble, ⊂ relie deux ensembles : on écrit 3 ∈ A mais {3} ⊂ A.",
    "Dans une union, un élément commun n'apparaît qu'une fois."
  ],
  tip: "∪ a la forme d'un U, comme « Union » : c'est le OU. ∩ est le U retourné : c'est le ET.",
  exs: [
    { t: "set", q: "A = {1, 2, 3, 4, 5} et B = {4, 5, 6}. Écris A ∩ B.", a: [4, 5], why: "Seuls 4 et 5 sont à la fois dans A et dans B." },
    { t: "set", q: "Avec les mêmes ensembles, écris A ∪ B.", a: [1, 2, 3, 4, 5, 6], why: "On réunit tout, sans répéter 4 et 5." },
    { t: "mcq", q: "A = {1, 2, 3, 4, 5} et C = {2, 4}. Est-ce que C ⊂ A ?", o: ["Vrai", "Faux"], a: 0, why: "2 et 4 sont tous les deux dans A." },
    { t: "mcq", q: "C = {2, 4}. Quelle écriture est correcte ?", o: ["4 ∈ C", "4 ⊂ C", "{4} ∈ C"], a: 0, why: "4 est un élément de C. Pour l'ensemble {4}, on écrirait {4} ⊂ C." },
    { t: "set", q: "B = {4, 5, 6} et C = {2, 4}. Écris B ∩ C.", a: [4], why: "4 est le seul élément commun." },
    { t: "mcq", q: "Si A ⊂ B, que vaut A ∩ B ?", o: ["A", "B", "∅"], a: 0, why: "Tous les éléments de A sont déjà dans B, donc ce qui est commun aux deux, c'est A." }
  ],
  cards: [
    { q: "Que contient A ∪ B ?", a: "Les éléments qui sont dans A OU dans B." },
    { q: "Que contient A ∩ B ?", a: "Les éléments qui sont dans A ET dans B." },
    { q: "Différence entre ∈ et ⊂ ?", a: "∈ : un élément appartient à un ensemble. ⊂ : un ensemble est inclus dans un autre." },
    { q: "Comment prouver que A = B ?", a: "Montrer A ⊂ B puis B ⊂ A (double inclusion)." }
  ]
},
/* ------------------------------------------------------------ 3 */
{
  id: "net-ip", s: "net", title: "L'adresse IPv4", min: 12,
  goal: "Comprendre une adresse IPv4, le rôle du masque et de la passerelle.",
  body: [
    "Sur un réseau, chaque machine a une adresse IP qui l'identifie, comme une adresse postale. En IPv4, elle s'écrit avec 4 nombres séparés par des points : 192.168.1.10.",
    "Chaque nombre est un octet (8 bits), donc il va de 0 à 255. Une adresse IPv4 fait 32 bits au total, ce qui donne environ 4,3 milliards d'adresses (2³²).",
    "Une adresse a deux parties : la <strong>partie réseau</strong>, commune à toutes les machines d'un même réseau, et la <strong>partie machine</strong>, propre à chacune. Le <strong>masque</strong> indique la frontière : avec 255.255.255.0, les 3 premiers octets forment la partie réseau. On l'écrit aussi /24, car il a 24 bits à 1.",
    "Deux machines sont sur le même réseau si leurs parties réseau sont identiques. Pour joindre une autre machine hors du réseau, par exemple sur Internet, une machine passe par la <strong>passerelle</strong>, souvent ta box."
  ],
  pre: "Adresse : 192.168.1.10\nMasque  : 255.255.255.0   (/24)\nRéseau  : 192.168.1.0\nMachine : .10\n\nEn binaire :\n11000000.10101000.00000001.00001010",
  traps: [
    "192.168.1.300 n'est pas une adresse valide : 300 dépasse 255.",
    "Avec un masque /24, 192.168.1.5 et 192.168.2.5 sont sur deux réseaux différents."
  ],
  tip: "Les adresses qui commencent par 10, 192.168 ou 172.16 à 172.31 sont <strong>privées</strong> : elles ne servent qu'à l'intérieur d'un réseau local.",
  exs: [
    { t: "mcq", q: "Laquelle est une adresse IPv4 valide ?", o: ["192.168.1.256", "10.0.0.1", "172.16.1"], a: 1, why: "256 dépasse 255, et 172.16.1 n'a que 3 nombres." },
    { t: "type", q: "Combien de bits contient une adresse IPv4 ?", a: ["32"], why: "4 octets de 8 bits : 4 × 8 = 32." },
    { t: "mcq", q: "Avec le masque 255.255.255.0, les adresses 192.168.1.20 et 192.168.1.75 sont-elles sur le même réseau ?", o: ["Oui", "Non"], a: 0, why: "Les 3 premiers octets (192.168.1) sont identiques." },
    { t: "mcq", q: "Avec le même masque, 192.168.1.20 et 192.168.2.20 sont-elles sur le même réseau ?", o: ["Oui", "Non"], a: 1, why: "Le 3e octet diffère (1 et 2), donc les parties réseau sont différentes." },
    { t: "type", q: "Écris 10 en binaire sur 8 bits.", a: ["00001010"], why: "10 = 8 + 2, soit 1010, complété à gauche par des 0." },
    { t: "type", q: "Quel masque correspond à /24 ?", a: ["255.255.255.0"], why: "24 bits à 1, soit trois octets 11111111 (255) puis un octet 0." }
  ],
  solo: {
    title: "Tes propres adresses",
    steps: [
      "Sous Windows, ouvre l'invite de commandes (<code>Windows + R</code>, tape <code>cmd</code>) et lance <code>ipconfig</code>. Pour ta connexion active, repère l'adresse IPv4, le masque et la passerelle par défaut.",
      "Dans Ubuntu, lance <code>ip a</code> et repère l'adresse après <code>inet</code> (pas 127.0.0.1). Compare avec Windows : VirtualBox crée souvent un petit réseau à part pour la machine virtuelle, d'où une adresse différente.",
      "Dans Ubuntu, lance <code>ping -c 4 8.8.8.8</code> puis <code>ping -c 4 google.com</code>. Le second doit d'abord transformer le nom en adresse IP : c'est le travail du DNS."
    ]
  },
  cards: [
    { q: "Valeur maximale d'un nombre dans une adresse IPv4 ?", a: "255, car c'est un octet (8 bits)." },
    { q: "À quoi sert le masque de sous-réseau ?", a: "À séparer la partie réseau de la partie machine d'une adresse." },
    { q: "Que veut dire /24 ?", a: "Les 24 premiers bits sont la partie réseau : masque 255.255.255.0." },
    { q: "Rôle de la passerelle ?", a: "Faire sortir les paquets du réseau local (c'est souvent la box)." }
  ]
},
/* ------------------------------------------------------------ 4 */
{
  id: "py-while", s: "py", title: "Répéter avec while", min: 12,
  goal: "Répéter tant qu'une condition est vraie, et éviter les boucles infinies.",
  body: [
    "<code>while condition:</code> répète le bloc tant que la condition est vraie. On l'utilise quand on ne sait pas à l'avance combien de tours il faudra.",
    "La condition est testée avant chaque tour. Si elle est fausse dès le départ, le bloc ne s'exécute jamais.",
    "Il faut que quelque chose dans la boucle finisse par rendre la condition fausse. Sinon, la boucle ne s'arrête jamais : c'est une <strong>boucle infinie</strong>. Ici, le site arrête ton programme au bout de 2 secondes.",
    "Usage typique : redemander une saisie tant qu'elle n'est pas valide."
  ],
  code: "n = 1\nwhile n < 100:\n    n = n * 2\nprint(n)",
  traps: [
    "Oublier de modifier la variable testée crée une boucle infinie.",
    "<code>while n < 100</code> et <code>while n <= 100</code> ne s'arrêtent pas au même moment."
  ],
  tip: "<code>for</code> quand tu connais le nombre de tours, <code>while</code> quand tu attends qu'une condition change.",
  exs: [
    { t: "mcq", q: "Qu'affiche ce code ?<pre>n = 10\nwhile n > 0:\n    n = n - 3\nprint(n)</pre>", o: ["-2", "1", "0"], a: 0, why: "n vaut 10, 7, 4, 1, puis -2 : la condition devient fausse et on affiche -2." },
    { t: "mcq", q: "Que se passe-t-il ?<pre>x = 5\nwhile x > 0:\n    print(x)</pre>", o: ["Il affiche 5, 4, 3, 2, 1", "Il affiche 5 une seule fois", "Il ne s'arrête jamais"], a: 2, why: "x n'est jamais modifié : la condition reste vraie pour toujours." },
    { t: "type", q: "Combien de fois le bloc s'exécute-t-il ?<pre>i = 0\nwhile i < 3:\n    i = i + 1</pre>", a: ["3"], why: "i passe de 0 à 1, 2 puis 3. À 3, la condition est fausse." },
    { t: "code", title: "Saisie valide",
      q: "Demande un âge. Tant qu'il est négatif, redemande-le. Puis affiche <code>Âge enregistré : X</code>.",
      starter: "age = int(input(\"Âge : \"))\n",
      tests: [
        { in: ["25"], out: "Âge enregistré : 25" },
        { in: ["-3", "-1", "40"], out: "Âge enregistré : 40" }
      ],
      hint: "La condition de la boucle est age < 0. Dans la boucle, redemande l'âge et range-le à nouveau dans age.",
      sol: "age = int(input(\"Âge : \"))\nwhile age < 0:\n    age = int(input(\"Âge invalide, recommence : \"))\nprint(f\"Âge enregistré : {age}\")" },
    { t: "code", title: "Nombre de chiffres",
      q: "Demande un entier strictement positif et affiche son nombre de chiffres. Astuce : <code>n // 10</code> enlève le dernier chiffre (1234 // 10 donne 123).",
      starter: "n = int(input(\"Nombre : \"))\n",
      tests: [
        { in: ["12345"], out: "5" },
        { in: ["7"], out: "1" },
        { in: ["1000"], out: "4" }
      ],
      hint: "Crée un compteur à 0. Tant que n > 0, enlève un chiffre avec n = n // 10 et ajoute 1 au compteur.",
      sol: "n = int(input(\"Nombre : \"))\nc = 0\nwhile n > 0:\n    n = n // 10\n    c = c + 1\nprint(c)" }
  ],
  cards: [
    { q: "Quand utiliser while plutôt que for ?", a: "Quand on ne sait pas à l'avance combien de tours il faudra." },
    { q: "Qu'est-ce qu'une boucle infinie ?", a: "Une boucle dont la condition ne devient jamais fausse." },
    { q: "Que fait n // 10 ?", a: "Une division entière par 10 : elle enlève le dernier chiffre (1234 // 10 = 123)." }
  ]
},
/* ------------------------------------------------------------ 5 */
{
  id: "cpu-portes", s: "cpu", title: "Les portes logiques", min: 10,
  goal: "Connaître les portes NON, ET, OU, XOR et voir comment elles additionnent.",
  body: [
    "Un processeur est fait de portes logiques : de minuscules circuits qui reçoivent des bits et en renvoient un. Ce sont le NON, le ET et le OU de ta séance de logique, avec 1 pour vrai et 0 pour faux.",
    "NON (NOT) inverse le bit. ET (AND) donne 1 seulement si les deux entrées valent 1. OU (OR) donne 1 si au moins une entrée vaut 1.",
    "Le OU exclusif (XOR) donne 1 si les deux entrées sont <em>différentes</em>. C'est la porte de l'addition : en binaire, 1 + 1 = 10. Le bit de droite (0) est donné par XOR, et la retenue (1) par ET. Ce circuit s'appelle un demi-additionneur.",
    "En assemblant des milliards de portes, on construit des additionneurs, de la mémoire, puis un processeur entier."
  ],
  pre: "A B | ET  OU  XOR\n0 0 |  0   0   0\n0 1 |  0   1   1\n1 0 |  0   1   1\n1 1 |  1   1   0\n\nDemi-additionneur :\nsomme   = A XOR B\nretenue = A ET B",
  traps: [
    "Le OU logique n'est pas le « ou bien » du français : 1 OU 1 vaut 1. Le « ou bien », c'est XOR.",
    "NON (A ET B) n'est pas (NON A) ET (NON B) : pense aux lois de De Morgan."
  ],
  tip: "XOR répond à la question « les deux bits sont-ils différents ? ».",
  exs: [
    { t: "type", q: "Combien vaut 1 ET 0 ?", a: ["0"], why: "ET ne donne 1 que si les deux entrées valent 1." },
    { t: "type", q: "Combien vaut 1 OU 0 ?", a: ["1"], why: "Au moins une entrée vaut 1." },
    { t: "type", q: "Combien vaut 1 XOR 1 ?", a: ["0"], why: "Les deux bits sont identiques, donc XOR donne 0." },
    { t: "type", q: "Combien vaut NON (1 ET 1) ?", a: ["0"], why: "1 ET 1 vaut 1, et NON 1 vaut 0." },
    { t: "mcq", q: "Dans un demi-additionneur, quelle porte donne la retenue ?", o: ["ET", "OU", "XOR"], a: 0, why: "Il n'y a une retenue que si les deux bits valent 1 : c'est ET." },
    { t: "code", title: "Demi-additionneur",
      q: "Demande deux bits a et b (0 ou 1). Affiche <code>somme = S, retenue = R</code> en utilisant les opérateurs Python <code>^</code> (XOR) et <code>&amp;</code> (ET).",
      starter: "a = int(input(\"a : \"))\nb = int(input(\"b : \"))\n",
      tests: [
        { in: ["1", "1"], out: "somme = 0, retenue = 1" },
        { in: ["1", "0"], out: "somme = 1, retenue = 0" },
        { in: ["0", "0"], out: "somme = 0, retenue = 0" }
      ],
      hint: "a ^ b donne la somme et a & b donne la retenue. Assemble-les avec un f-string.",
      sol: "a = int(input(\"a : \"))\nb = int(input(\"b : \"))\nprint(f\"somme = {a ^ b}, retenue = {a & b}\")" }
  ],
  cards: [
    { q: "Quand la porte ET donne-t-elle 1 ?", a: "Seulement si les deux entrées valent 1." },
    { q: "Que fait la porte XOR ?", a: "Elle donne 1 si les deux entrées sont différentes." },
    { q: "Comment marche un demi-additionneur ?", a: "somme = A XOR B, retenue = A ET B." }
  ]
},
/* ------------------------------------------------------------ 6 */
{
  id: "math-ensembles-2", s: "math", title: "Différence, complémentaire, cardinal", min: 12,
  goal: "Utiliser A \\ B, le complémentaire, le cardinal et le produit cartésien.",
  body: [
    "La <strong>différence</strong> A \\ B (« A privé de B ») contient les éléments de A qui ne sont pas dans B.",
    "Quand on travaille dans un ensemble de référence E, le <strong>complémentaire</strong> de A (noté Ā) contient les éléments de E qui ne sont pas dans A. C'est le NON de la logique.",
    "Le <strong>cardinal</strong> |A| est le nombre d'éléments d'un ensemble fini. Formule à retenir : |A ∪ B| = |A| + |B| − |A ∩ B|, car les éléments communs ont été comptés deux fois.",
    "Le <strong>produit cartésien</strong> A × B contient tous les couples (a, b) avec a ∈ A et b ∈ B. Il a |A| × |B| éléments."
  ],
  pre: "E = {1, 2, 3, 4, 5, 6}\nA = {1, 2, 3}      B = {2, 4, 6}\n\nA \\ B = {1, 3}\nĀ     = {4, 5, 6}\n|A ∪ B| = 3 + 3 − 1 = 5\n\nA × {x, y} = {(1,x), (1,y), (2,x),\n              (2,y), (3,x), (3,y)}   → 6 couples",
  traps: [
    "A \\ B et B \\ A ne sont pas égaux en général.",
    "Dans un couple, l'ordre compte : (1, 2) ≠ (2, 1). Dans un ensemble, il ne compte pas."
  ],
  tip: "Les lois de De Morgan marchent aussi pour les ensembles : le complémentaire de A ∪ B est Ā ∩ B̄.",
  exs: [
    { t: "set", q: "A = {1, 2, 3, 4} et B = {3, 4, 5}. Écris A \\ B.", a: [1, 2], why: "On garde les éléments de A qui ne sont pas dans B." },
    { t: "set", q: "Avec les mêmes ensembles, écris B \\ A.", a: [5], why: "5 est le seul élément de B absent de A." },
    { t: "type", q: "Avec les mêmes ensembles, combien vaut |A ∪ B| ?", a: ["5"], why: "|A| + |B| − |A ∩ B| = 4 + 3 − 2 = 5. On le vérifie : A ∪ B = {1, 2, 3, 4, 5}." },
    { t: "type", q: "Combien d'éléments contient A × B ?", a: ["12"], why: "|A| × |B| = 4 × 3 = 12 couples." },
    { t: "mcq", q: "E = {1, 2, …, 10} et A = {1, 2, 3, 4}. Combien d'éléments contient le complémentaire de A dans E ?", o: ["4", "6", "10"], a: 1, why: "Il reste 10 − 4 = 6 éléments : 5, 6, 7, 8, 9, 10." },
    { t: "mcq", q: "Quelle égalité est vraie ?", o: ["complémentaire de (A ∪ B) = Ā ∩ B̄", "complémentaire de (A ∪ B) = Ā ∪ B̄", "complémentaire de (A ∪ B) = A ∩ B"], a: 0, why: "C'est la loi de De Morgan : on échange ∪ et ∩ en passant au complémentaire." }
  ],
  cards: [
    { q: "Que contient A \\ B ?", a: "Les éléments de A qui ne sont pas dans B." },
    { q: "Formule de |A ∪ B| ?", a: "|A| + |B| − |A ∩ B|" },
    { q: "Combien d'éléments dans A × B ?", a: "|A| × |B|" },
    { q: "Couple ou ensemble : où l'ordre compte-t-il ?", a: "Dans un couple : (1, 2) ≠ (2, 1). Pas dans un ensemble." }
  ]
},
/* ------------------------------------------------------------ 7 */
{
  id: "sys-chemins", s: "sys", title: "Les chemins Linux", min: 10,
  goal: "Se repérer dans l'arborescence avec les chemins absolus et relatifs.",
  body: [
    "Sous Linux, tous les fichiers sont rangés dans un seul arbre qui part de la racine <code>/</code>. Ton dossier personnel est /home/ubuntu, abrégé <code>~</code>.",
    "Un <strong>chemin absolu</strong> part de la racine et commence par / : /home/ubuntu/projets/notes.txt. Il marche depuis n'importe quel dossier.",
    "Un <strong>chemin relatif</strong> part du dossier où tu te trouves (celui que donne <code>pwd</code>) : projets/notes.txt. Deux raccourcis : <code>.</code> est le dossier actuel, <code>..</code> le dossier parent.",
    "<code>cd</code> seul te ramène dans ~, et <code>cd -</code> revient au dossier précédent."
  ],
  pre: "/\n├── etc/\n└── home/\n    └── ubuntu/          ← ~\n        └── projets/\n            └── notes.txt\n\nDepuis /home/ubuntu :\n  cat projets/notes.txt                (relatif)\n  cat /home/ubuntu/projets/notes.txt   (absolu)\n\nDepuis /home/ubuntu/projets :\n  cd ..      → /home/ubuntu\n  cd ../..   → /home",
  traps: [
    "<code>cd /projets</code> cherche un dossier projets à la racine, pas dans ton dossier personnel.",
    "Linux distingue les majuscules : Notes.txt et notes.txt sont deux fichiers différents."
  ],
  tip: "Tape le début d'un nom puis la touche Tab : le terminal complète le chemin tout seul.",
  exs: [
    { t: "mcq", q: "Lequel est un chemin absolu ?", o: ["projets/notes.txt", "/etc/hosts", "../notes.txt"], a: 1, why: "Il commence par / : il part de la racine." },
    { t: "type", q: "Tu es dans /home/ubuntu/projets. Dans quel dossier t'amène <code>cd ..</code> ?", a: ["/home/ubuntu"], why: ".. est le dossier parent de projets." },
    { t: "type", q: "Tu es dans /home/ubuntu/projets. Dans quel dossier t'amène <code>cd ../..</code> ?", a: ["/home"], why: "On remonte deux fois : vers /home/ubuntu, puis vers /home." },
    { t: "type", q: "Pour l'utilisateur ubuntu, quel chemin absolu représente <code>~</code> ?", a: ["/home/ubuntu", "/home/ubuntu/"], why: "~ est le dossier personnel de l'utilisateur." },
    { t: "mcq", q: "Tu es dans /home/ubuntu. Quelle commande affiche le fichier /home/ubuntu/projets/notes.txt ?", o: ["cat /projets/notes.txt", "cat projets/notes.txt", "cat ../projets/notes.txt"], a: 1, why: "Le chemin relatif part du dossier actuel, /home/ubuntu." }
  ],
  solo: {
    title: "Promenade dans l'arbre",
    steps: [
      "Dans ta machine Ubuntu, lance <code>pwd</code>, puis <code>cd /</code> et <code>ls</code> pour voir la racine.",
      "Reviens chez toi avec <code>cd</code>, crée des dossiers imbriqués avec <code>mkdir -p essai/a/b</code>, puis entre dans <code>essai/a/b</code>.",
      "Prédis ce qu'affichera <code>pwd</code> après <code>cd ../..</code>, puis vérifie."
    ]
  },
  cards: [
    { q: "Qu'est-ce qu'un chemin absolu ?", a: "Un chemin qui part de la racine / et marche depuis n'importe quel dossier." },
    { q: "Que signifient . et .. ?", a: ". est le dossier actuel, .. le dossier parent." },
    { q: "Que fait cd tout seul ?", a: "Il ramène dans ton dossier personnel (~)." }
  ]
},
/* ------------------------------------------------------------ 8 */
{
  id: "py-accumulateurs", s: "py", title: "Compter et additionner", min: 12,
  goal: "Calculer une somme, un compte ou une moyenne avec une boucle.",
  body: [
    "Beaucoup de programmes parcourent des valeurs pour en tirer un résultat : une somme, un nombre d'éléments, un maximum. La méthode est toujours la même : une variable créée <strong>avant</strong> la boucle, mise à jour <strong>dans</strong> la boucle, affichée <strong>après</strong>.",
    "Un <strong>accumulateur</strong> part de 0 et ajoute chaque valeur : <code>total = total + x</code>, qu'on écrit aussi <code>total += x</code>.",
    "Un <strong>compteur</strong> part de 0 et ajoute 1 quand une condition est vraie : <code>if x % 2 == 0: nb += 1</code>.",
    "Pour une moyenne, on accumule la somme et on divise par le nombre de valeurs à la fin."
  ],
  code: "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)",
  traps: [
    "Créer l'accumulateur dans la boucle le remet à 0 à chaque tour.",
    "Un <code>print</code> placé dans la boucle affiche le résultat à chaque tour au lieu d'une seule fois."
  ],
  tip: "Pose-toi trois questions : que vaut ma variable avant ? que devient-elle dans la boucle ? que fais-je après ?",
  exs: [
    { t: "mcq", q: "Qu'affiche ce code ?<pre>t = 0\nfor i in range(4):\n    t += i\nprint(t)</pre>", o: ["6", "10", "4"], a: 0, why: "0 + 1 + 2 + 3 = 6." },
    { t: "mcq", q: "Qu'affiche ce code ?<pre>for i in range(1, 4):\n    s = 0\n    s += i\nprint(s)</pre>", o: ["6", "3", "0"], a: 1, why: "s est remis à 0 à chaque tour, donc il ne garde que la dernière valeur, 3." },
    { t: "code", title: "Somme de 1 à n",
      q: "Demande un entier n et affiche la somme 1 + 2 + … + n.",
      starter: "n = int(input(\"n : \"))\n",
      tests: [
        { in: ["4"], out: "10" },
        { in: ["10"], out: "55" },
        { in: ["1"], out: "1" }
      ],
      hint: "Un accumulateur total = 0 avant la boucle, total += i dans for i in range(1, n + 1).",
      sol: "n = int(input(\"n : \"))\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)" },
    { t: "code", title: "Moyenne de notes",
      q: "Demande d'abord combien de notes il y a, puis chaque note (elle peut avoir une virgule, tapée avec un point). Affiche <code>Moyenne : 12.50</code> avec 2 décimales.",
      starter: "k = int(input(\"Nombre de notes : \"))\n",
      tests: [
        { in: ["3", "10", "12", "15.5"], out: "Moyenne : 12.50" },
        { in: ["2", "8", "9"], out: "Moyenne : 8.50" }
      ],
      hint: "Répète k fois : lis une note avec float(input()) et ajoute-la à un total. À la fin, divise par k et utilise :.2f.",
      sol: "k = int(input(\"Nombre de notes : \"))\ntotal = 0\nfor i in range(k):\n    total += float(input(\"Note : \"))\nprint(f\"Moyenne : {total / k:.2f}\")" },
    { t: "code", title: "Multiples de 3",
      q: "Demande un entier n et affiche combien d'entiers de 1 à n sont multiples de 3.",
      starter: "n = int(input(\"n : \"))\n",
      tests: [
        { in: ["10"], out: "3" },
        { in: ["3"], out: "1" },
        { in: ["2"], out: "0" }
      ],
      hint: "Un compteur à 0, et pour chaque i de 1 à n : si i % 3 == 0, ajoute 1.",
      sol: "n = int(input(\"n : \"))\nnb = 0\nfor i in range(1, n + 1):\n    if i % 3 == 0:\n        nb += 1\nprint(nb)" }
  ],
  cards: [
    { q: "Les trois étapes d'un accumulateur ?", a: "Le créer avant la boucle, le mettre à jour dans la boucle, l'afficher après." },
    { q: "Que veut dire total += x ?", a: "total = total + x" },
    { q: "Valeur de départ d'un compteur ?", a: "0" }
  ]
},
/* ------------------------------------------------------------ 9 */
{
  id: "math-division", s: "math", title: "La division euclidienne", min: 12,
  goal: "Calculer un quotient et un reste, et les utiliser en Python.",
  body: [
    "Faire la division euclidienne de a par b (avec b > 0), c'est trouver deux entiers q (le <strong>quotient</strong>) et r (le <strong>reste</strong>) tels que a = b × q + r avec 0 ≤ r &lt; b. Ces deux nombres sont uniques.",
    "Exemple : 17 = 5 × 3 + 2, donc le quotient de 17 par 5 est 3 et le reste est 2.",
    "En Python, <code>a // b</code> donne le quotient et <code>a % b</code> le reste. b divise a exactement quand le reste est nul : c'est le test <code>a % b == 0</code> que tu utilises déjà.",
    "Le reste sert partout en informatique : savoir si un nombre est pair, convertir des minutes en heures, extraire les chiffres d'un nombre ou écrire un nombre en binaire."
  ],
  pre: "17  = 5 × 3 + 2     → 17 // 5 = 3     17 % 5 = 2\n100 = 7 × 14 + 2    → 100 // 7 = 14   100 % 7 = 2\n\n135 minutes :\n135 // 60 = 2 h     135 % 60 = 15 min",
  traps: [
    "Le reste est toujours plus petit que le diviseur : 23 = 5 × 3 + 8 n'est pas une division euclidienne, car 8 ≥ 5."
  ],
  tip: "Le dernier chiffre d'un nombre n est <code>n % 10</code>, et <code>n // 10</code> l'enlève.",
  exs: [
    { t: "type", q: "Quel est le reste de la division de 47 par 6 ?", a: ["5"], why: "47 = 6 × 7 + 5." },
    { t: "type", q: "Quel est le quotient de 47 par 6 ?", a: ["7"], why: "47 = 6 × 7 + 5." },
    { t: "mcq", q: "Laquelle est la division euclidienne de 23 par 5 ?", o: ["23 = 5 × 3 + 8", "23 = 5 × 4 + 3", "23 = 5 × 5 − 2"], a: 1, why: "Il faut un reste entre 0 et 4 : seul 3 convient." },
    { t: "type", q: "Combien vaut <code>2026 % 10</code> ?", a: ["6"], why: "Le reste de la division par 10, c'est le dernier chiffre." },
    { t: "code", title: "Convertisseur de durée",
      q: "Demande un nombre de minutes et affiche <code>X h Y min</code>.",
      starter: "m = int(input(\"Minutes : \"))\n",
      tests: [
        { in: ["135"], out: "2 h 15 min" },
        { in: ["59"], out: "0 h 59 min" },
        { in: ["600"], out: "10 h 0 min" }
      ],
      hint: "Les heures sont m // 60, les minutes restantes m % 60.",
      sol: "m = int(input(\"Minutes : \"))\nprint(f\"{m // 60} h {m % 60} min\")" },
    { t: "code", title: "Somme des chiffres",
      q: "Demande un entier positif et affiche la somme de ses chiffres. Utilise une boucle <code>while</code> avec <code>% 10</code> et <code>// 10</code>.",
      starter: "n = int(input(\"Nombre : \"))\n",
      tests: [
        { in: ["1234"], out: "10" },
        { in: ["9"], out: "9" },
        { in: ["505"], out: "10" }
      ],
      hint: "Tant que n > 0 : ajoute n % 10 à un total, puis fais n = n // 10.",
      sol: "n = int(input(\"Nombre : \"))\ntotal = 0\nwhile n > 0:\n    total += n % 10\n    n = n // 10\nprint(total)" }
  ],
  cards: [
    { q: "Division euclidienne de a par b ?", a: "a = b × q + r avec 0 ≤ r < b." },
    { q: "Quotient et reste en Python ?", a: "a // b donne le quotient, a % b le reste." },
    { q: "Dernier chiffre d'un nombre n ?", a: "n % 10" }
  ]
},
/* ------------------------------------------------------------ 10 */
{
  id: "cpu-ca2", s: "cpu", title: "Les négatifs en binaire (CA2)", min: 12,
  goal: "Écrire et lire des nombres négatifs en complément à 2, et soustraire en binaire.",
  body: [
    "Sur n bits, on représente les nombres négatifs avec le <strong>complément à 2</strong> (CA2). Le bit de gauche indique le signe : 0 pour positif, 1 pour négatif. Sur 8 bits, on va de −128 à 127.",
    "Pour obtenir −x : écris x en binaire, inverse tous les bits, puis ajoute 1. Méthode rapide à la main : recopie depuis la droite jusqu'au premier 1 inclus, puis inverse le reste.",
    "Pour lire un octet qui commence par 1, donne au bit de gauche la valeur <strong>−128</strong> et additionne les autres normalement : 11111011 = −128 + 123 = −5.",
    "L'intérêt : la soustraction devient une addition. A − B = A + CA2(B), en ignorant la retenue qui sort à gauche."
  ],
  pre: "5  = 00000101\n     inverser → 11111010\n     ajouter 1 → 11111011 = −5\n\n13 − 5 = 13 + CA2(5)\n  00001101\n+ 11111011\n= 1 00001000 → on ignore le 1 de gauche\n= 00001000 = 8",
  traps: [
    "Inverser sans ajouter 1 donne le CA1, pas le CA2.",
    "127 + 1 sur 8 bits donne 10000000, soit −128 : c'est un dépassement."
  ],
  tip: "−1 s'écrit toujours avec que des 1 : 11111111 sur 8 bits.",
  exs: [
    { t: "type", q: "Écris −3 en CA2 sur 8 bits.", a: ["11111101"], why: "3 = 00000011, inversé : 11111100, plus 1 : 11111101." },
    { t: "type", q: "Écris −1 en CA2 sur 8 bits.", a: ["11111111"], why: "1 = 00000001, inversé : 11111110, plus 1 : 11111111." },
    { t: "type", q: "Que vaut 10000000 en CA2 sur 8 bits ?", a: ["-128"], why: "Seul le bit de gauche est à 1 : il vaut −128." },
    { t: "type", q: "Que vaut 11111110 en CA2 sur 8 bits ?", a: ["-2"], why: "−128 + 126 = −2." },
    { t: "mcq", q: "Quelle est la plage d'un octet en CA2 ?", o: ["0 à 255", "−127 à 127", "−128 à 127"], a: 2, why: "Il y a 256 valeurs, de −2⁷ à 2⁷ − 1." },
    { t: "type", q: "Calcule 7 − 2 en CA2 sur 8 bits. Donne le résultat en binaire sur 8 bits.", a: ["00000101"], why: "7 = 00000111 et −2 = 11111110. La somme donne 1 00000101 : on ignore la retenue, il reste 00000101 = 5." }
  ],
  cards: [
    { q: "Comment calculer −x en CA2 ?", a: "Écrire x en binaire, inverser tous les bits, ajouter 1." },
    { q: "Plage d'un octet en CA2 ?", a: "De −128 à 127." },
    { q: "Comment soustraire en CA2 ?", a: "A − B = A + CA2(B), en ignorant la retenue de gauche." }
  ]
},
/* ------------------------------------------------------------ 11 */
{
  id: "py-listes", s: "py", title: "Les listes", min: 14,
  goal: "Ranger plusieurs valeurs dans une liste, y accéder et la parcourir.",
  body: [
    "Une liste range plusieurs valeurs dans une seule variable : <code>notes = [12, 15, 9]</code>. Les éléments sont numérotés à partir de 0 : <code>notes[0]</code> vaut 12 et <code>notes[2]</code> vaut 9. <code>notes[-1]</code> donne le dernier.",
    "<code>len(notes)</code> donne le nombre d'éléments. <code>notes.append(14)</code> ajoute 14 à la fin. <code>notes[1] = 16</code> remplace un élément.",
    "On parcourt une liste avec <code>for n in notes:</code>, qui donne chaque valeur à tour de rôle. Les accumulateurs servent ici : somme, compteur, maximum.",
    "Fonctions utiles : <code>sum(notes)</code>, <code>max(notes)</code>, <code>min(notes)</code> et <code>sorted(notes)</code>, qui renvoie une copie triée."
  ],
  code: "notes = [12, 15, 9]\nnotes.append(14)\nprint(len(notes))\nprint(notes[0], notes[-1])\nfor n in notes:\n    if n >= 12:\n        print(n, \"validé\")",
  traps: [
    "Les indices commencent à 0 : dans une liste de 4 éléments, le dernier est à l'indice 3. <code>notes[4]</code> provoque une <code>IndexError</code>.",
    "Pour construire une liste dans une boucle, crée-la vide avant : <code>notes = []</code>."
  ],
  tip: "Pour un maximum fait à la main, pars du premier élément de la liste, pas de 0 : sinon une liste de nombres négatifs donne un faux résultat.",
  exs: [
    { t: "type", q: "<code>l = [4, 8, 15, 16]</code>. Que vaut <code>l[1]</code> ?", a: ["8"], why: "L'indice 0 est 4, l'indice 1 est 8." },
    { t: "type", q: "Avec la même liste, que vaut <code>l[-1]</code> ?", a: ["16"], why: "L'indice -1 désigne le dernier élément." },
    { t: "type", q: "Que vaut <code>len([4, 8, 15, 16, 23])</code> ?", a: ["5"], why: "La liste contient 5 éléments." },
    { t: "mcq", q: "Que fait <code>l.append(5)</code> ?", o: ["Ajoute 5 à la fin de la liste", "Ajoute 5 au début de la liste", "Remplace le 5e élément"], a: 0, why: "append ajoute toujours à la fin." },
    { t: "code", title: "Au-dessus de la moyenne",
      q: "Demande k, puis k notes entières, et range-les dans une liste. Affiche <code>Moyenne : 13.00</code> (2 décimales), puis <code>Au-dessus : 2</code>, le nombre de notes strictement supérieures à la moyenne.",
      starter: "k = int(input(\"Nombre de notes : \"))\nnotes = []\n",
      tests: [
        { in: ["4", "10", "12", "14", "16"], out: "Moyenne : 13.00\nAu-dessus : 2" },
        { in: ["3", "10", "10", "10"], out: "Moyenne : 10.00\nAu-dessus : 0" }
      ],
      hint: "Remplis la liste avec append dans une boucle. La moyenne est sum(notes) / k. Ensuite, un second for compte les notes > moyenne.",
      sol: "k = int(input(\"Nombre de notes : \"))\nnotes = []\nfor i in range(k):\n    notes.append(int(input(\"Note : \")))\nmoy = sum(notes) / k\nprint(f\"Moyenne : {moy:.2f}\")\nnb = 0\nfor n in notes:\n    if n > moy:\n        nb += 1\nprint(f\"Au-dessus : {nb}\")" },
    { t: "code", title: "Le plus grand, sans max()",
      q: "Demande k, puis k entiers. Affiche le plus grand <strong>sans utiliser</strong> <code>max</code>. Attention aux nombres négatifs.",
      starter: "k = int(input(\"Combien ? \"))\n",
      tests: [
        { in: ["4", "3", "17", "-2", "9"], out: "17" },
        { in: ["3", "-5", "-1", "-9"], out: "-1" }
      ],
      hint: "Lis le premier nombre et garde-le comme plus grand. Pour les k − 1 suivants, remplace-le si tu trouves plus grand.",
      sol: "k = int(input(\"Combien ? \"))\ngrand = int(input())\nfor i in range(k - 1):\n    x = int(input())\n    if x > grand:\n        grand = x\nprint(grand)" }
  ],
  cards: [
    { q: "Indice du premier élément d'une liste ?", a: "0" },
    { q: "Comment obtenir le dernier élément de l ?", a: "l[-1]" },
    { q: "Ajouter x à la fin de la liste l ?", a: "l.append(x)" },
    { q: "Nombre d'éléments de la liste l ?", a: "len(l)" }
  ]
},
/* ------------------------------------------------------------ 12 */
{
  id: "net-couches", s: "net", title: "Le modèle en couches", min: 12,
  goal: "Comprendre pourquoi un réseau est découpé en couches et ce que fait chacune.",
  body: [
    "Envoyer un message sur un réseau pose plusieurs problèmes à la fois : transporter des bits, trouver la bonne machine, vérifier que tout arrive, comprendre le contenu. On découpe donc le travail en <strong>couches</strong> : chacune règle un problème et s'appuie sur celle du dessous.",
    "Le modèle <strong>TCP/IP</strong>, celui d'Internet, a 4 couches. <em>Accès réseau</em> : envoyer les bits sur le câble ou le Wi-Fi, vers une machine voisine (adresses MAC). <em>Internet</em> : acheminer les paquets de réseau en réseau jusqu'à la bonne machine (adresses IP). <em>Transport</em> : livrer au bon programme, avec un numéro de port, en mode fiable (TCP) ou rapide (UDP). <em>Application</em> : ce que les programmes se disent (HTTP pour le web, DNS pour les noms).",
    "Le modèle <strong>OSI</strong> découpe le même travail en 7 couches : physique, liaison, réseau, transport, session, présentation, application. Il sert surtout de vocabulaire : un « problème de couche 3 » est un problème d'adressage IP.",
    "À l'envoi, chaque couche ajoute son en-tête autour des données : c'est l'<strong>encapsulation</strong>. À la réception, chaque couche retire le sien."
  ],
  pre: "Couche TCP/IP   Rôle                   Exemples\nApplication     le contenu échangé     HTTP, DNS\nTransport       le bon programme       TCP, UDP (ports)\nInternet        la bonne machine       IP (adresses IP)\nAccès réseau    le voisin direct       Ethernet, Wi-Fi (MAC)",
  traps: [
    "Une adresse MAC désigne une carte réseau sur le réseau local ; une adresse IP sert à joindre une machine à travers plusieurs réseaux.",
    "TCP garantit que tout arrive dans l'ordre ; UDP est plus rapide mais sans garantie (appels vidéo, jeux en ligne)."
  ],
  tip: "Pour retenir les 7 couches OSI dans l'ordre : « <strong>P</strong>our <strong>L</strong>e <strong>R</strong>éseau, <strong>T</strong>out <strong>S</strong>e <strong>P</strong>asse <strong>A</strong>utomatiquement ».",
  exs: [
    { t: "mcq", q: "À quelle couche TCP/IP appartient le protocole IP ?", o: ["Application", "Transport", "Internet"], a: 2, why: "La couche Internet achemine les paquets jusqu'à la bonne machine grâce aux adresses IP." },
    { t: "mcq", q: "Quel protocole transforme google.com en adresse IP ?", o: ["DNS", "TCP", "Ethernet"], a: 0, why: "DNS est l'annuaire d'Internet." },
    { t: "mcq", q: "Lequel garantit que toutes les données arrivent, dans l'ordre ?", o: ["TCP", "UDP"], a: 0, why: "TCP vérifie et renvoie ce qui manque ; UDP n'en fait rien." },
    { t: "type", q: "Combien de couches compte le modèle OSI ?", a: ["7"], why: "Physique, liaison, réseau, transport, session, présentation, application." },
    { t: "mcq", q: "Comment s'appelle l'ajout d'un en-tête par chaque couche à l'envoi ?", o: ["L'encapsulation", "La compression", "Le chiffrement"], a: 0, why: "Chaque couche « emballe » les données de la couche du dessus." },
    { t: "mcq", q: "Une adresse MAC sert à…", o: ["joindre une machine voisine sur le même réseau local", "joindre une machine n'importe où sur Internet", "identifier un programme sur une machine"], a: 0, why: "La MAC agit à la couche accès réseau. L'IP sert pour Internet et le port pour le programme." }
  ],
  cards: [
    { q: "Les 4 couches de TCP/IP, de haut en bas ?", a: "Application, transport, internet, accès réseau." },
    { q: "À quoi sert le DNS ?", a: "À traduire un nom (google.com) en adresse IP." },
    { q: "TCP ou UDP pour un transfert de fichier ?", a: "TCP, car il garantit que tout arrive dans l'ordre." },
    { q: "Qu'est-ce que l'encapsulation ?", a: "Chaque couche ajoute son en-tête autour des données à l'envoi." }
  ]
},
/* ------------------------------------------------------------ 13 */
{
  id: "math-pgcd", s: "math", title: "PGCD et algorithme d'Euclide", min: 12,
  goal: "Calculer un PGCD avec l'algorithme d'Euclide, à la main puis en Python.",
  body: [
    "Le <strong>PGCD</strong> (plus grand commun diviseur) de deux entiers est le plus grand nombre qui les divise tous les deux. PGCD(12, 18) = 6.",
    "L'algorithme d'Euclide utilise la division euclidienne : PGCD(a, b) = PGCD(b, a % b), et PGCD(a, 0) = a. On remplace le couple (a, b) par (b, reste) jusqu'à obtenir un reste nul. Le dernier reste non nul est le PGCD.",
    "Si PGCD(a, b) = 1, on dit que a et b sont <strong>premiers entre eux</strong>, comme 8 et 15. Pour simplifier une fraction, on divise le numérateur et le dénominateur par leur PGCD.",
    "C'est un des plus vieux algorithmes connus (environ 300 avant notre ère), et on l'utilise encore en cryptographie."
  ],
  pre: "PGCD(252, 105) :\n252 = 105 × 2 + 42\n105 =  42 × 2 + 21\n 42 =  21 × 2 + 0    → PGCD = 21\n\nVérification : 252 = 21 × 12 et 105 = 21 × 5",
  traps: [
    "Ne confonds pas le PGCD avec le PPCM (le plus petit commun multiple) : PPCM(12, 18) = 36.",
    "Si a < b, la première étape échange simplement les deux nombres : 12 % 18 = 12."
  ],
  tip: "Dans le code, garde le reste dans une variable avant de décaler : r = a % b, puis a = b, puis b = r.",
  exs: [
    { t: "type", q: "Combien vaut PGCD(12, 18) ?", a: ["6"], why: "6 divise 12 et 18, et aucun nombre plus grand ne divise les deux." },
    { t: "type", q: "Combien vaut PGCD(48, 36) ?", a: ["12"], why: "48 = 36 × 1 + 12, puis 36 = 12 × 3 + 0." },
    { t: "mcq", q: "8 et 15 sont-ils premiers entre eux ?", o: ["Oui", "Non"], a: 0, why: "Leurs seuls diviseurs communs : 1. Donc PGCD(8, 15) = 1." },
    { t: "type", q: "Simplifie la fraction 42/56 (réponds sous la forme a/b).", a: ["3/4"], why: "PGCD(42, 56) = 14, et 42 / 14 = 3, 56 / 14 = 4." },
    { t: "code", title: "Algorithme d'Euclide",
      q: "Demande a puis b (entiers positifs) et affiche <code>PGCD = X</code> en appliquant l'algorithme d'Euclide avec une boucle <code>while</code>.",
      starter: "a = int(input(\"a : \"))\nb = int(input(\"b : \"))\n",
      tests: [
        { in: ["252", "105"], out: "PGCD = 21" },
        { in: ["12", "18"], out: "PGCD = 6" },
        { in: ["17", "5"], out: "PGCD = 1" },
        { in: ["7", "7"], out: "PGCD = 7" }
      ],
      hint: "Tant que b != 0 : calcule r = a % b, puis a = b, puis b = r. Quand la boucle s'arrête, a est le PGCD.",
      sol: "a = int(input(\"a : \"))\nb = int(input(\"b : \"))\nwhile b != 0:\n    r = a % b\n    a = b\n    b = r\nprint(f\"PGCD = {a}\")" }
  ],
  cards: [
    { q: "Qu'est-ce que le PGCD de a et b ?", a: "Le plus grand nombre qui divise à la fois a et b." },
    { q: "Relation clé de l'algorithme d'Euclide ?", a: "PGCD(a, b) = PGCD(b, a % b), et PGCD(a, 0) = a." },
    { q: "Que veut dire « premiers entre eux » ?", a: "Leur PGCD vaut 1." }
  ]
},
/* ------------------------------------------------------------ 14 */
{
  id: "sys-permissions", s: "sys", title: "Les droits sur les fichiers", min: 12,
  goal: "Lire les droits d'un fichier et les modifier avec chmod.",
  body: [
    "Sous Linux, chaque fichier a un propriétaire, un groupe et des droits. <code>ls -l</code> les affiche, par exemple <code>-rwxr-xr-- 1 ubuntu ubuntu 120 nov 18 salut.sh</code>.",
    "Le premier caractère indique le type : <code>-</code> pour un fichier, <code>d</code> pour un dossier. Viennent ensuite 3 groupes de 3 lettres : pour le propriétaire (u), le groupe (g) et les autres (o). <code>r</code> = lire, <code>w</code> = écrire, <code>x</code> = exécuter, <code>-</code> = droit absent.",
    "Chaque groupe de 3 droits est un nombre binaire sur 3 bits, donc un chiffre octal : r = 4, w = 2, x = 1. Ainsi rwx = 7, r-x = 5, r-- = 4, et <code>-rwxr-xr--</code> s'écrit 754.",
    "<code>chmod</code> change les droits : <code>chmod 755 salut.sh</code>, ou <code>chmod u+x salut.sh</code> pour ajouter l'exécution au propriétaire."
  ],
  pre: "-  rwx  r-x  r--\n   u    g    o\n   7    5    4      → chmod 754 salut.sh\n\nrwx = 4 + 2 + 1 = 7   (111 en binaire)\nr-x = 4 + 0 + 1 = 5   (101)\nr-- = 4 + 0 + 0 = 4   (100)",
  traps: [
    "Sur un dossier, x veut dire « pouvoir y entrer » avec cd.",
    "<code>chmod 777</code> donne tous les droits à tout le monde : à éviter."
  ],
  tip: "C'est le regroupement par 3 bits de ta leçon sur l'octal, appliqué aux droits.",
  exs: [
    { t: "type", q: "Quelle est la valeur octale de <code>rw-</code> ?", a: ["6"], why: "4 + 2 + 0 = 6." },
    { t: "type", q: "Écris en octal les droits de <code>-rw-r--r--</code>.", a: ["644"], why: "rw- = 6, r-- = 4, r-- = 4." },
    { t: "type", q: "Écris les 9 lettres de droits correspondant à 750.", a: ["rwxr-x---"], why: "7 = rwx, 5 = r-x, 0 = ---." },
    { t: "mcq", q: "Que fait <code>chmod u+x salut.sh</code> ?", o: ["Il rend le script exécutable par son propriétaire", "Il supprime le script", "Il donne tous les droits à tout le monde"], a: 0, why: "u = propriétaire, + = ajouter, x = exécution." },
    { t: "mcq", q: "Dans <code>drwxr-xr-x</code>, que signifie le <code>d</code> ?", o: ["C'est un dossier", "Le fichier est supprimable", "Le fichier est désactivé"], a: 0, why: "Le premier caractère donne le type : d pour directory (dossier)." }
  ],
  solo: {
    title: "Rendre un script exécutable",
    steps: [
      "Dans Ubuntu, crée un script : <code>echo 'echo Bonjour' > salut.sh</code>, puis regarde ses droits avec <code>ls -l salut.sh</code>.",
      "Essaie de le lancer avec <code>./salut.sh</code> : Linux refuse, car le droit x manque.",
      "Ajoute le droit avec <code>chmod u+x salut.sh</code>, vérifie avec <code>ls -l</code>, puis relance <code>./salut.sh</code>."
    ]
  },
  cards: [
    { q: "Valeurs de r, w et x en octal ?", a: "r = 4, w = 2, x = 1." },
    { q: "Que veut dire chmod 644 ?", a: "rw- pour le propriétaire, r-- pour le groupe et les autres." },
    { q: "Rendre un script exécutable par son propriétaire ?", a: "chmod u+x script.sh" }
  ]
},
/* ------------------------------------------------------------ 15 */
{
  id: "py-return", s: "py", title: "Fonctions qui renvoient un résultat", min: 12,
  goal: "Écrire des fonctions qui calculent et renvoient une valeur avec return.",
  body: [
    "Ta fonction <code>saluer</code> affichait du texte. Souvent, on veut plutôt qu'une fonction <em>calcule</em> une valeur et la renvoie pour qu'on la réutilise : c'est le rôle de <code>return</code>.",
    "Avec <code>def carre(x): return x * x</code>, l'instruction <code>y = carre(4)</code> range 16 dans y. <code>return</code> arrête aussi la fonction immédiatement.",
    "<code>print</code> et <code>return</code> sont différents : print montre une valeur à l'écran, return la donne au reste du programme. Une fonction sans return renvoie <code>None</code>.",
    "Une fonction peut avoir plusieurs paramètres : <code>def moyenne(a, b): return (a + b) / 2</code>."
  ],
  code: "def ttc(prix_ht):\n    return prix_ht * 1.2\n\ntotal = ttc(10) + ttc(5)\nprint(f\"{total:.2f}\")",
  traps: [
    "Une fonction qui fait print au lieu de return renvoie None : <code>x = f()</code> ne contient alors rien d'utile.",
    "Le code placé après un return dans la fonction ne s'exécute jamais."
  ],
  tip: "Une bonne fonction calcule et renvoie ; c'est le programme principal qui affiche.",
  exs: [
    { t: "mcq", q: "Qu'affiche ce code ?<pre>def f(x):\n    return x + 1\n\nprint(f(f(1)))</pre>", o: ["2", "3", "Rien"], a: 1, why: "f(1) vaut 2, puis f(2) vaut 3." },
    { t: "mcq", q: "Qu'affiche ce code ?<pre>def g(x):\n    print(x * 2)\n\ny = g(3)\nprint(y)</pre>", o: ["6 puis None", "6 puis 6", "None seulement"], a: 0, why: "g affiche 6 mais ne renvoie rien, donc y vaut None." },
    { t: "code", title: "Fonction est_pair",
      q: "Écris une fonction <code>est_pair(n)</code> qui renvoie <code>True</code> si n est pair et <code>False</code> sinon. Le programme demande ensuite un entier et affiche <code>pair</code> ou <code>impair</code> en utilisant ta fonction.",
      starter: "def est_pair(n):\n    \n\nx = int(input(\"Nombre : \"))\n",
      tests: [
        { in: ["4"], out: "pair" },
        { in: ["7"], out: "impair" },
        { in: ["0"], out: "pair" }
      ],
      hint: "La fonction peut renvoyer directement le résultat du test : return n % 2 == 0. Ensuite : if est_pair(x): …",
      sol: "def est_pair(n):\n    return n % 2 == 0\n\nx = int(input(\"Nombre : \"))\nif est_pair(x):\n    print(\"pair\")\nelse:\n    print(\"impair\")" },
    { t: "code", title: "Le maximum de trois",
      q: "Écris <code>max3(a, b, c)</code> qui renvoie le plus grand des trois nombres, sans utiliser <code>max</code>. Le programme demande 3 entiers et affiche <code>Max : X</code>.",
      starter: "def max3(a, b, c):\n    \n\n",
      tests: [
        { in: ["3", "9", "2"], out: "Max : 9" },
        { in: ["-1", "-7", "-3"], out: "Max : -1" },
        { in: ["5", "5", "1"], out: "Max : 5" }
      ],
      hint: "Pars de grand = a, puis compare avec b, puis avec c, et renvoie grand.",
      sol: "def max3(a, b, c):\n    grand = a\n    if b > grand:\n        grand = b\n    if c > grand:\n        grand = c\n    return grand\n\nx = int(input())\ny = int(input())\nz = int(input())\nprint(f\"Max : {max3(x, y, z)}\")" }
  ],
  cards: [
    { q: "Différence entre print et return ?", a: "print affiche à l'écran ; return donne la valeur au reste du programme." },
    { q: "Que renvoie une fonction sans return ?", a: "None" },
    { q: "Que se passe-t-il après un return ?", a: "La fonction s'arrête immédiatement." }
  ]
},
/* ------------------------------------------------------------ 16 */
{
  id: "bdd-select", s: "bdd", title: "Tables et requêtes SELECT", min: 12,
  goal: "Comprendre une table et l'interroger avec SELECT, WHERE et ORDER BY.",
  body: [
    "Une base de données relationnelle range les informations dans des <strong>tables</strong>. Une table ressemble à un tableau : chaque ligne est un enregistrement (un élève), chaque colonne un attribut (nom, âge, ville).",
    "Chaque ligne a une <strong>clé primaire</strong> qui l'identifie de façon unique, souvent une colonne <code>id</code>.",
    "On interroge la base avec le langage <strong>SQL</strong>. SELECT choisit les colonnes, FROM la table, WHERE filtre les lignes : <code>SELECT nom FROM eleves WHERE age >= 18;</code>",
    "ORDER BY trie le résultat (ASC croissant, DESC décroissant), et <code>*</code> veut dire « toutes les colonnes »."
  ],
  pre: "Table eleves\nid | nom   | age | ville\n 1 | Inès  |  19 | Melun\n 2 | Hugo  |  17 | Paris\n 3 | Sami  |  21 | Melun\n\nSELECT nom, age FROM eleves\nWHERE ville = 'Melun'\nORDER BY age DESC;\n\n→ Sami 21\n  Inès 19",
  traps: [
    "Le texte s'écrit entre apostrophes en SQL : <code>ville = 'Melun'</code>.",
    "En SQL, l'égalité s'écrit avec un seul <code>=</code>, contrairement à Python."
  ],
  tip: "Lis une requête dans cet ordre : FROM (dans quelle table), WHERE (quelles lignes), SELECT (quelles colonnes), ORDER BY (dans quel ordre).",
  exs: [
    { t: "mcq", q: "Avec la table eleves, que renvoie <code>SELECT nom FROM eleves WHERE age &lt; 18;</code> ?", o: ["Hugo", "Inès et Sami", "Personne"], a: 0, why: "Hugo est le seul à avoir moins de 18 ans." },
    { t: "type", q: "Combien de lignes renvoie <code>SELECT * FROM eleves WHERE ville = 'Melun';</code> ?", a: ["2"], why: "Inès et Sami habitent à Melun." },
    { t: "mcq", q: "Quel mot-clé filtre les lignes ?", o: ["WHERE", "ORDER BY", "FROM"], a: 0, why: "WHERE garde seulement les lignes qui respectent la condition." },
    { t: "mcq", q: "À quoi sert une clé primaire ?", o: ["À identifier chaque ligne de façon unique", "À trier la table", "À protéger la table par un mot de passe"], a: 0, why: "Deux lignes ne peuvent pas avoir la même clé primaire." },
    { t: "type", q: "Écris la requête qui donne les noms de tous les élèves triés par ordre alphabétique.", a: ["select nom from eleves order by nom", "select nom from eleves order by nom asc"], why: "SELECT nom FROM eleves ORDER BY nom; (ASC est l'ordre par défaut)." }
  ],
  cards: [
    { q: "Dans une table, que représentent les lignes et les colonnes ?", a: "Une ligne = un enregistrement, une colonne = un attribut." },
    { q: "À quoi sert la clé primaire ?", a: "À identifier chaque ligne de façon unique." },
    { q: "Rôle de SELECT, FROM et WHERE ?", a: "SELECT : les colonnes. FROM : la table. WHERE : le filtre sur les lignes." }
  ]
}
];

/* Projets du dimanche (≈ 30 min) */
CH.projects = [
{
  id: "p-cinema", title: "Calculateur de billet de cinéma", min: 30, after: [],
  intro: "Un programme qui calcule le prix d'un billet selon l'âge, le statut d'étudiant et le jour de la semaine. Tu as déjà tout ce qu'il faut : input, conditions et f-strings.",
  rules: [
    "Le programme demande, dans cet ordre : l'âge, si la personne est étudiante (<code>oui</code> ou <code>non</code>), puis le jour.",
    "Âge négatif : afficher <code>Âge invalide</code>, sans prix.",
    "Moins de 14 ans : 6 €. 65 ans et plus : 7 €. Étudiant de 14 à 64 ans : 8 €. Sinon : 12 €.",
    "Le mercredi, 2 € de réduction sur tous les tarifs.",
    "Format exact : <code>Prix : 6.00 €</code>"
  ],
  starter: "age = int(input(\"Âge : \"))\netudiant = input(\"Étudiant (oui/non) : \")\njour = input(\"Jour : \")\n",
  tests: [
    { in: ["10", "non", "lundi"], out: "Prix : 6.00 €" },
    { in: ["30", "non", "samedi"], out: "Prix : 12.00 €" },
    { in: ["22", "oui", "mercredi"], out: "Prix : 6.00 €" },
    { in: ["70", "non", "mercredi"], out: "Prix : 5.00 €" },
    { in: ["70", "oui", "lundi"], out: "Prix : 7.00 €" },
    { in: ["10", "non", "mercredi"], out: "Prix : 4.00 €" },
    { in: ["-3", "non", "lundi"], out: "Âge invalide" },
    { in: ["22", "Oui", "MERCREDI"], out: "Prix : 6.00 €", bonus: true }
  ],
  bonusText: "Bonus : accepte aussi <code>Oui</code>, <code>MERCREDI</code>… (tu connais déjà la méthode qui met un texte en minuscules).",
  hint: "Calcule d'abord le tarif dans une variable prix avec if / elif / else, en testant les âges avant le statut d'étudiant. Applique ensuite la réduction du mercredi, puis affiche avec :.2f.",
  sol: "age = int(input(\"Âge : \"))\netudiant = input(\"Étudiant (oui/non) : \").lower()\njour = input(\"Jour : \").lower()\nif age < 0:\n    print(\"Âge invalide\")\nelse:\n    if age < 14:\n        prix = 6\n    elif age >= 65:\n        prix = 7\n    elif etudiant == \"oui\":\n        prix = 8\n    else:\n        prix = 12\n    if jour == \"mercredi\":\n        prix = prix - 2\n    print(f\"Prix : {prix:.2f} €\")"
},
{
  id: "p-binaire", title: "Convertisseur décimal → binaire", min: 30, after: ["py-while", "math-division"],
  intro: "Ton propre convertisseur, qui applique la méthode des divisions successives par 2 que tu connais déjà sur papier.",
  rules: [
    "Le programme demande un entier positif ou nul et affiche son écriture binaire, sans utiliser <code>bin()</code>.",
    "Méthode : tant que le nombre est positif, le reste de la division par 2 donne un bit (de droite à gauche), et on continue avec le quotient.",
    "<code>str(x)</code> transforme un nombre en texte, et <code>\"1\" + \"10\"</code> donne <code>\"110\"</code>.",
    "Cas particulier : 0 s'écrit <code>0</code>."
  ],
  starter: "n = int(input(\"Nombre : \"))\n",
  tests: [
    { in: ["25"], out: "11001" },
    { in: ["6"], out: "110" },
    { in: ["255"], out: "11111111" },
    { in: ["1"], out: "1" },
    { in: ["0"], out: "0" }
  ],
  bonusText: "Défi libre : fais un deuxième programme qui convertit en base 16 (les restes de 10 à 15 deviennent A à F).",
  hint: "Pars d'un texte vide bits = \"\". Dans la boucle : bits = str(n % 2) + bits, puis n = n // 2. Traite le cas 0 avant la boucle.",
  sol: "n = int(input(\"Nombre : \"))\nif n == 0:\n    print(\"0\")\nelse:\n    bits = \"\"\n    while n > 0:\n        bits = str(n % 2) + bits\n        n = n // 2\n    print(bits)"
},
{
  id: "p-notes", title: "Bulletin de notes", min: 30, after: ["py-listes"],
  intro: "Un mini-bulletin : moyenne, meilleure note, plus basse et nombre d'admis, à partir d'une liste de notes.",
  rules: [
    "Le programme demande le nombre de notes k, puis les k notes (décimales possibles).",
    "Il affiche 4 lignes, dans cet ordre et à ce format :",
    "<code>Moyenne : 12.50</code>, <code>Meilleure : 16.00</code>, <code>Plus basse : 9.00</code>, <code>Admis : 3/4</code> (une note est admise si elle vaut au moins 10)."
  ],
  starter: "k = int(input(\"Nombre de notes : \"))\nnotes = []\n",
  tests: [
    { in: ["4", "9", "12", "13", "16"], out: "Moyenne : 12.50\nMeilleure : 16.00\nPlus basse : 9.00\nAdmis : 3/4" },
    { in: ["3", "8", "9.5", "10"], out: "Moyenne : 9.17\nMeilleure : 10.00\nPlus basse : 8.00\nAdmis : 1/3" }
  ],
  bonusText: "Défi libre : affiche aussi les notes triées de la plus haute à la plus basse.",
  hint: "Remplis la liste avec append et float(input()). sum, max et min font le gros du travail ; un compteur suffit pour les admis.",
  sol: "k = int(input(\"Nombre de notes : \"))\nnotes = []\nfor i in range(k):\n    notes.append(float(input(\"Note : \")))\nadmis = 0\nfor n in notes:\n    if n >= 10:\n        admis += 1\nprint(f\"Moyenne : {sum(notes) / k:.2f}\")\nprint(f\"Meilleure : {max(notes):.2f}\")\nprint(f\"Plus basse : {min(notes):.2f}\")\nprint(f\"Admis : {admis}/{k}\")"
}
];

/* Cartes de départ : ce que tu as déjà appris avant la plateforme */
CH.seedCards = [
  { id: "s-py1", s: "py", q: "Quel type renvoie toujours input() ?", a: "Un str (du texte), même si on tape un nombre." },
  { id: "s-py2", s: "py", q: "Comment transformer la saisie en entier ?", a: "int(input(\"...\"))" },
  { id: "s-py3", s: "py", q: "Afficher x avec 2 décimales ?", a: "f\"{x:.2f}\" (le résultat est un str)." },
  { id: "s-py4", s: "py", q: "Différence entre = et == ?", a: "= range une valeur dans une variable, == compare." },
  { id: "s-py5", s: "py", q: "Dans if / elif / else, combien de blocs s'exécutent ?", a: "Un seul : le premier dont la condition est vraie." },
  { id: "s-py6", s: "py", q: "Tester qu'un nombre n est pair ?", a: "n % 2 == 0" },
  { id: "s-py7", s: "py", q: "Que donne \"12\" + \"3\" ?", a: "\"123\" : le + colle deux textes." },
  { id: "s-py8", s: "py", q: "« n multiple de 3 ou de 5 » en Python ?", a: "n % 3 == 0 or n % 5 == 0" },
  { id: "s-ma1", s: "math", q: "Dans quel seul cas P ⇒ Q est-elle fausse ?", a: "Quand P est vraie et Q fausse." },
  { id: "s-ma2", s: "math", q: "Négation de « P ET Q » ?", a: "(NON P) OU (NON Q)" },
  { id: "s-ma3", s: "math", q: "Négation de « ∀x ∈ E, P(x) » ?", a: "∃x ∈ E, NON P(x)" },
  { id: "s-ma4", s: "math", q: "Réciproque de P ⇒ Q ?", a: "Q ⇒ P. Elle n'est pas forcément vraie." },
  { id: "s-ma5", s: "math", q: "Que faut-il pour réfuter une phrase en ∀ ?", a: "Un seul contre-exemple." },
  { id: "s-ma6", s: "math", q: "Comment se lit le symbole ≤ ?", a: "« inférieur ou égal à »" },
  { id: "s-cp1", s: "cpu", q: "Que vaut 1101 en décimal ?", a: "8 + 4 + 1 = 13" },
  { id: "s-cp2", s: "cpu", q: "Écris 25 en binaire.", a: "11001 (16 + 8 + 1)" },
  { id: "s-cp3", s: "cpu", q: "Combien de valeurs avec n bits ?", a: "2ⁿ valeurs, de 0 à 2ⁿ − 1." },
  { id: "s-cp4", s: "cpu", q: "Valeurs possibles d'un octet ?", a: "256 valeurs, de 0 à 255." },
  { id: "s-cp5", s: "cpu", q: "Passer du binaire à l'hexadécimal ?", a: "Regrouper les bits par 4 depuis la droite (1010 = A)." },
  { id: "s-cp6", s: "cpu", q: "Codes ASCII de A et de a ?", a: "A = 65, a = 97." },
  { id: "s-cp7", s: "cpu", q: "0,625 en binaire ?", a: "0,101 (multiplications successives par 2)." },
  { id: "s-sy1", s: "sys", q: "Afficher le dossier où l'on se trouve ?", a: "pwd" },
  { id: "s-sy2", s: "sys", q: "Différence entre > et >> ?", a: "> remplace tout le contenu, >> ajoute à la fin." },
  { id: "s-sy3", s: "sys", q: "Renommer a.txt en b.txt ?", a: "mv a.txt b.txt" },
  { id: "s-sy4", s: "sys", q: "Pourquoi se méfier de rm ?", a: "La suppression est définitive : il n'y a pas de corbeille." }
];

/* Feuille de route L2/L3 : "done" = déjà acquis avant la plateforme ; "lessons" = leçons qui le valident. */
CH.roadmap = [
  { s: "py", items: [
    { t: "Bases : variables, types, input, f-strings, fonctions", done: true },
    { t: "Conditions, and / or / not, %", done: true },
    { t: "Boucles for et while", lessons: ["py-for", "py-while", "py-accumulateurs"] },
    { t: "Listes", lessons: ["py-listes"] },
    { t: "Fonctions qui renvoient (return)", lessons: ["py-return"] },
    { t: "Dictionnaires" }, { t: "Erreurs (exceptions) et fichiers" }, { t: "Récursivité" },
    { t: "Algorithmes de recherche et de tri" }, { t: "Complexité" },
    { t: "Piles, files, arbres, graphes" }, { t: "Un langage compilé (C)" }
  ]},
  { s: "math", items: [
    { t: "Logique : connecteurs, implication, quantificateurs", done: true },
    { t: "Ensembles", lessons: ["math-ensembles-1", "math-ensembles-2"] },
    { t: "Arithmétique : division euclidienne, PGCD", lessons: ["math-division", "math-pgcd"] },
    { t: "Applications (fonctions)" }, { t: "Raisonnements : récurrence, absurde" },
    { t: "Dénombrement et probabilités" }, { t: "Suites" },
    { t: "Algèbre linéaire : matrices, systèmes" }, { t: "Graphes" }
  ]},
  { s: "cpu", items: [
    { t: "Binaire, bases 2 / 8 / 16, ASCII", done: true },
    { t: "Nombres négatifs (CA2)", lessons: ["cpu-ca2"] },
    { t: "Portes logiques", lessons: ["cpu-portes"] },
    { t: "Virgule flottante (vérification)" }, { t: "Processeur et mémoire" }
  ]},
  { s: "sys", items: [
    { t: "Commandes de base du terminal", done: true },
    { t: "Chemins absolus et relatifs", lessons: ["sys-chemins"] },
    { t: "Droits sur les fichiers", lessons: ["sys-permissions"] },
    { t: "Processus" }, { t: "Scripts bash" }
  ]},
  { s: "net", items: [
    { t: "Adresse IPv4 et masque", lessons: ["net-ip"] },
    { t: "Modèle en couches", lessons: ["net-couches"] },
    { t: "Sous-réseaux et routage" }, { t: "DNS, HTTP et ports" }
  ]},
  { s: "bdd", items: [
    { t: "Tables et SELECT", lessons: ["bdd-select"] },
    { t: "Jointures" }, { t: "Modèle relationnel" }
  ]}
];

CH.milestones = [
  { date: "2027-01-08", label: "Rendez-vous avec l'assistante sociale du Crous : bourse et aides possibles dans ta situation" },
  { date: "2027-01-31", label: "Liste de 8 à 10 écoles d'ingé cyber (et la L3 en plan B), avec leurs dates et leurs aides" },
  { date: "2027-03-02", label: "Ouverture probable du dossier social étudiant (date à confirmer sur messervices.etudiant.gouv.fr)" },
  { date: "2027-03-31", label: "Dossiers de candidature bouclés" },
  { date: "2027-04-15", label: "Entretiens d'admission (avril et mai) : prépare ton histoire, du développement à la cyber" },
  { date: "2027-05-31", label: "Date limite probable du dossier social étudiant (à confirmer)" }
];
