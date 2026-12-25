import type { ComprehensionItem } from '../comprehension.ts';

// B2 reading from published articles: Global Voices, whose stories are under the Creative Commons Attribution 3.0
// licence (republishing and adapting allowed, with the author, a link to the story and a mention of the changes: see
// SourceLine). Shortened and reworded to exam length, facts unchanged. Not for stories republished from another site
// « dans le cadre d’un accord de partage de contenu »: those may have other terms.
export const READING_ARTICLES: ComprehensionItem[] = [
  {
    id: 'r101',
    level: 'B2',
    title: 'Manger ce que l’on produit',
    source: {
      title: 'Haïti : une entrepreneuse connait le succès grâce à la promotion des produits locaux',
      author: 'Jude Pierre Louis',
      translator: 'Guillaume Cottin',
      url: 'https://fr.globalvoices.org/2026/11/25/304396/',
    },
    text:
      'Depuis l’ouverture de son marché dans les années 1990, Haïti consomme surtout des produits importés. ' +
      'Les petits agriculteurs, mal équipés, peinent à soutenir cette concurrence, et une partie de leurs récoltes risque de se perdre.\n\n' +
      'C’est de ce constat qu’est partie Rébetha Charles, 38 ans, agronome de formation. ' +
      'En 2020, déçue par son milieu professionnel, elle quitte une organisation internationale. ' +
      'Le lendemain, elle lance son entreprise avec moins de dix dollars. ' +
      'Les débuts sont rudes : il lui faut plus de cinq mois pour trouver la bonne recette de son premier produit, à base de banane et de fruit à pain. ' +
      'Aujourd’hui, elle emploie plus de vingt personnes, travaille avec un réseau de près de deux mille fournisseurs et vend jusqu’au Canada.\n\n' +
      'Son ambition dépasse pourtant le commerce. ' +
      'Si les consommateurs choisissaient davantage les produits d’ici, estime-t-elle, les paysans ne seraient plus obligés de quitter leur région pour gagner leur vie. ' +
      'Dans un pays marqué par la violence et l’instabilité, acheter un pot de beurre d’arachide local devient ainsi une façon de faire vivre les campagnes.',
    questions: [
      {
        prompt: 'Pourquoi les petits agriculteurs haïtiens sont-ils en difficulté ?',
        choices: [
          'Les produits étrangers leur font concurrence',
          'Les Haïtiens mangent moins',
          'Ils vendent toutes leurs récoltes au Canada',
          'Ils manquent de terres',
        ],
        answer: 0,
        explanation: '« Les petits agriculteurs, mal équipés, peinent à soutenir cette concurrence » : celle des produits importés.',
      },
      {
        prompt: 'Que montre le récit des débuts de l’entreprise ?',
        choices: [
          'La persévérance de sa fondatrice',
          'L’importance d’avoir beaucoup d’argent au départ',
          'L’aide des organisations internationales',
          'La facilité de créer un produit',
        ],
        answer: 0,
        explanation: '« Il lui faut plus de cinq mois pour trouver la bonne recette de son premier produit ». Elle a pourtant continué.',
      },
      {
        prompt: 'Quel effet espère-t-elle pour les paysans ?',
        choices: [
          'Qu’ils puissent vivre de leur travail chez eux',
          'Qu’ils créent leur propre usine',
          'Qu’ils partent travailler dans une autre région',
          'Qu’ils exportent toutes leurs récoltes',
        ],
        answer: 0,
        explanation: '« Les paysans ne seraient plus obligés de quitter leur région pour gagner leur vie. »',
      },
    ],
  },
  {
    id: 'r102',
    level: 'B2',
    title: 'Dans le rayon des biscuits',
    source: {
      title: 'Comment l’Équateur lutte-t-il contre la présence d’acides gras trans industriels dans les rayons de supermarchés ?',
      author: 'Carlos E. Flores',
      translator: 'Corinne Molton',
      url: 'https://fr.globalvoices.org/2026/11/18/304203/',
    },
    text:
      'Au supermarché, rien ne distingue au premier regard un biscuit qui contient des gras trans industriels d’un autre qui n’en contient pas. ' +
      'Obtenues en ajoutant de l’hydrogène à une huile, ces graisses améliorent la texture d’un aliment et prolongent sa conservation. ' +
      'Pour le fabricant, c’est un avantage ; pour le cœur, beaucoup moins. ' +
      'L’Organisation mondiale de la santé leur attribue plus de 278 000 décès par an.\n\n' +
      'L’Équateur a fixé une limite dès 2013, mais des chercheurs et des associations réunis à Quito la jugent incomplète. ' +
      'Elle ne vise pas clairement tous les produits transformés, et le texte ne précise pas à quel rythme les contrôles doivent avoir lieu. ' +
      'Ils réclament donc un suivi régulier et l’interdiction pure et simple des huiles en cause.\n\n' +
      'Leur critique va plus loin : on demande trop souvent au consommateur de porter seul la responsabilité de sa santé. ' +
      'Mais on n’achète que ce qui est offert, à un prix que l’on peut payer. ' +
      'Répéter aux gens de mieux choisir, sans changer l’offre, risque surtout de les décourager.',
    questions: [
      {
        prompt: 'Pourquoi les fabricants utilisent-ils ces graisses ?',
        choices: [
          'Les aliments se conservent plus longtemps',
          'Elles sont recommandées par la loi équatorienne',
          'Elles sont meilleures pour le cœur',
          'Les consommateurs les demandent',
        ],
        answer: 0,
        explanation: '« Ces graisses améliorent la texture d’un aliment et prolongent sa conservation. »',
      },
      {
        prompt: 'Que reprochent les associations à la règle de 2013 ?',
        choices: [
          'Son champ et ses contrôles sont mal définis',
          'Elle a été adoptée trop rapidement et sans débat',
          'Elle interdit trop de produits',
          'Elle ne fixe aucune limite',
        ],
        answer: 0,
        explanation: '« Elle ne vise pas clairement tous les produits transformés, et le texte ne précise pas à quel rythme les contrôles doivent avoir lieu. »',
      },
      {
        prompt: 'Que pensent-elles des conseils donnés aux consommateurs ?',
        choices: [
          'Ils sont inutiles si l’offre ne change pas',
          'Ils devraient être plus sévères et plus fréquents',
          'Ils ont déjà sauvé beaucoup de vies',
          'Ils coûtent trop cher à l’État',
        ],
        answer: 0,
        explanation: '« Répéter aux gens de mieux choisir, sans changer l’offre, risque surtout de les décourager. »',
      },
    ],
  },
  {
    id: 'r103',
    level: 'B2',
    title: 'Le nuage a soif',
    source: {
      title: 'Le coût humain lié à l’essor des centres de données en Amérique latine',
      author: 'Daria Dergacheva, Fernanda Canofre et Sydney Allen',
      translator: 'Emilie Frapiccini',
      url: 'https://fr.globalvoices.org/2026/10/13/303964/',
    },
    text:
      'On parle du « nuage » comme s’il flottait au-dessus de nos têtes. ' +
      'Il occupe en réalité d’immenses entrepôts remplis de serveurs, qui réclament des terres, de l’électricité et beaucoup d’eau pour ne pas surchauffer. ' +
      'Avec l’essor de l’intelligence artificielle, la demande devrait augmenter d’environ 20 % par an jusqu’en 2030.\n\n' +
      'L’Amérique latine est devenue un terrain convoité. Le Chili, qui comptait six projets en 2017, en aura soixante-six en 2026. ' +
      'Au Brésil, un complexe géant doit s’installer à Eldorado do Sul, une ville dévastée par une inondation historique en 2024. ' +
      'On lui a accordé une puissance électrique équivalente à la consommation de six millions d’habitants. ' +
      'Selon un média brésilien, la procédure a été simplifiée au point que l’entreprise n’aurait ni étude d’impact ni audience publique à organiser.\n\n' +
      'Les gouvernements y voient une promesse de croissance. ' +
      'Une association de consommateurs brésilienne décrit l’envers du décor dans plusieurs pays de la région : des quartiers privés d’eau, des factures d’électricité plus lourdes, des chantiers approuvés sans consulter la population. ' +
      'Elle réclame des règles claires pour encadrer leur multiplication.',
    questions: [
      {
        prompt: 'Pourquoi le mot « nuage » est-il trompeur ?',
        choices: ['Il cache une réalité matérielle', 'Il ne s’emploie qu’au Brésil', 'Il désigne un outil dépassé', 'Il fait peur aux habitants'],
        answer: 0,
        explanation: '« Il occupe en réalité d’immenses entrepôts remplis de serveurs, qui réclament des terres, de l’électricité et beaucoup d’eau ».',
      },
      {
        prompt: 'Qu’est-ce qui inquiète dans le projet d’Eldorado do Sul ?',
        choices: [
          'Il échapperait à certaines vérifications',
          'Il a été abandonné après l’inondation de 2024',
          'Il coûtera six millions à la ville',
          'Il ne créera pas d’électricité',
        ],
        answer: 0,
        explanation: '« L’entreprise n’aurait ni étude d’impact ni audience publique à organiser. » Le conditionnel montre que l’information vient d’une autre source.',
      },
      {
        prompt: 'Que reproche-t-on à certains projets ?',
        choices: [
          'On n’a pas consulté les habitants',
          'Ils créent trop peu d’emplois locaux',
          'Ils sont interdits par l’État',
          'Ils ralentissent Internet',
        ],
        answer: 0,
        explanation: '« Des chantiers approuvés sans consulter la population. »',
      },
    ],
  },
  {
    id: 'r104',
    level: 'B2',
    title: 'Le bal du village',
    source: {
      title: 'Au Cameroun, avant les écrans, la piste de danse réunissait les foules',
      author: 'Julienne Honba',
      translator: 'Frederic Daniel Ngono',
      url: 'https://fr.globalvoices.org/2026/09/07/303624/',
    },
    text:
      'Le jour, ce n’est qu’un coin d’herbe. La nuit venue, quatre piquets et quelques lumières en font une piste de danse. ' +
      'Pendant les vacances, les villages du sud du Cameroun organisent leur bal, et des jeunes viennent parfois de la capitale pour y participer.\n\n' +
      'Rien n’annonce un grand événement : pas de programme, pas de cérémonie, pas d’invitation. Tout semble improvisé. ' +
      'C’est une illusion, car chaque village a sa date, et une petite équipe s’occupe à l’avance du terrain et de la sécurité. ' +
      'Autour de la piste, des vendeuses de boissons profitent de l’affluence pour arrondir leurs fins de mois. ' +
      'Le trajet, en revanche, reste le point faible : la nuit, les transports se font rares, les prix peuvent doubler, et l’on monte parfois à trois ou quatre sur une moto.\n\n' +
      'On pourrait croire que le téléphone finirait par vider ces soirées. Pour l’instant, il n’en est rien. ' +
      'Un écran permet de joindre des centaines de personnes sans quitter sa chambre ; un bal exige l’inverse. ' +
      'Il faut se déplacer, se montrer, oser parler à quelqu’un. C’est peut-être justement ce que les jeunes viennent y chercher.',
    questions: [
      {
        prompt: 'Pourquoi l’auteur parle-t-il d’une « illusion » ?',
        choices: [
          'Le bal est en fait préparé à l’avance',
          'La piste de danse est très petite',
          'Les jeunes croient être dans la capitale',
          'Le bal n’a pas vraiment lieu chaque année',
        ],
        answer: 0,
        explanation: '« C’est une illusion, car chaque village a sa date, et une petite équipe s’occupe à l’avance du terrain et de la sécurité. »',
      },
      {
        prompt: 'Quel est le principal problème de ces soirées ?',
        choices: ['Le transport de nuit', 'Le prix des boissons', 'Le manque de participants', 'L’absence de musique'],
        answer: 0,
        explanation: '« Le trajet, en revanche, reste le point faible : la nuit, les transports se font rares ».',
      },
      {
        prompt: 'Selon l’auteur, qu’est-ce qui attire encore les jeunes ?',
        choices: [
          'Le contact réel avec les autres',
          'La possibilité d’utiliser leur téléphone',
          'Un programme élaboré et des cérémonies',
          'L’espoir de gagner un peu d’argent',
        ],
        answer: 0,
        explanation: '« Il faut se déplacer, se montrer, oser parler à quelqu’un. » C’est le contraire de l’écran.',
      },
    ],
  },
  {
    id: 'r105',
    level: 'B2',
    title: 'Un pays sans territoire',
    source: {
      title: 'Tuvalu veut devenir une « Nation Numérique » face à la montée du niveau des eaux',
      author: 'Mong Palatino',
      translator: 'Clément Blavet',
      url: 'https://fr.globalvoices.org/2026/08/02/302245/',
    },
    text:
      'Que devient un pays quand sa terre disparaît ? ' +
      'Pour Tuvalu, petit État du Pacifique d’environ 12 000 habitants, la question n’a rien de théorique : d’ici un siècle, ses îles pourraient être englouties. ' +
      'En 2021, son ministre des Affaires étrangères avait marqué les esprits en prononçant un discours avec de l’eau jusqu’aux genoux.\n\n' +
      'Depuis, l’archipel construit son double numérique. ' +
      'Le projet prévoit une copie virtuelle de ses 124 îles et îlots, des services publics en ligne et une sorte d’arche où sont conservés les objets, les récits et les savoir-faire. ' +
      'Ce sont les habitants qui choisissent ce qui mérite d’y entrer : la fabrication d’un canoë, un ballon traditionnel, un chapeau tressé. ' +
      'Ils peuvent aussi décider que certains souvenirs resteront réservés à leur famille.\n\nDes voix s’élèvent toutefois. ' +
      'Préparer sa version virtuelle, n’est-ce pas admettre que l’on a déjà perdu ? Les défenseurs du projet répondent que non. ' +
      'Renouveler un passeport en ligne, sans traverser l’océan, aide d’abord ceux qui vivent encore sur place. ' +
      'À leurs yeux, le but n’est pas de partir, mais de pouvoir rester.',
    questions: [
      {
        prompt: 'Pourquoi le ministre a-t-il parlé debout dans la mer ?',
        choices: [
          'Pour rendre le danger visible',
          'Pour inaugurer une nouvelle plage',
          'Pour montrer que son pays a déjà disparu',
          'Pour annoncer le départ des habitants',
        ],
        answer: 0,
        explanation: 'Il a prononcé « un discours avec de l’eau jusqu’aux genoux » : l’image montre la montée de la mer.',
      },
      {
        prompt: 'Quel rôle les habitants jouent-ils dans le projet ?',
        choices: [
          'Ils décident de ce qui sera conservé',
          'Ils financent la copie virtuelle des îles',
          'Ils fabriquent des objets pour les touristes',
          'Ils votent pour ou contre le départ',
        ],
        answer: 0,
        explanation: '« Ce sont les habitants qui choisissent ce qui mérite d’y entrer ».',
      },
      {
        prompt: 'Que répondent les défenseurs du projet aux critiques ?',
        choices: [
          'Il améliore la vie de ceux qui restent',
          'Il permettra de quitter les îles plus vite',
          'Il empêchera la mer de monter',
          'Il ne concerne que les générations futures',
        ],
        answer: 0,
        explanation: '« Renouveler un passeport en ligne, sans traverser l’océan, aide d’abord ceux qui vivent encore sur place. »',
      },
    ],
  },
  {
    id: 'r106',
    level: 'B2',
    title: 'Le retour du cheval sauvage',
    source: {
      title: 'Retour d’espèces menacées grâce aux efforts de conservation menés dans le monde entier',
      author: 'Estefanía Salazar, Sydney Allen, Anastasia Pestova et Nurbek Bekmurzaev',
      translator: 'Corinne Molton',
      url: 'https://fr.globalvoices.org/2026/07/23/302221/',
    },
    text:
      'À la fin des années 1960, le cheval de Przewalski, considéré comme le dernier véritable cheval sauvage, avait disparu de la nature. ' +
      'La chasse, la perte de son habitat et la concurrence du bétail avaient eu raison de lui. ' +
      'L’espèce ne survivait plus que dans des zoos, grâce aux descendants de quelques poulains capturés en Mongolie vers 1900.\n\n' +
      'Des spécialistes mongols et néerlandais ont alors tenté l’inverse de ce que l’homme fait depuis des millénaires. ' +
      'On sait apprivoiser un animal sauvage ; rendre la liberté à un animal né en captivité est beaucoup plus rare. ' +
      'Après des années de reproduction contrôlée, les premiers chevaux sont arrivés en 1992 dans un parc national de Mongolie. ' +
      'Ils y sont aujourd’hui 450, et le pays en compte plus de mille, soit la moitié de la population mondiale.\n\n' +
      'D’autres pays ont suivi, de la Chine à l’Espagne. ' +
      'Le succès est réel, même si tous ces animaux descendent d’une douzaine d’ancêtres à peine. ' +
      'Le contexte, lui, reste alarmant : selon un rapport publié en 2019 sous l’égide de l’ONU, plus d’un million d’espèces sont menacées d’extinction, en grande partie à cause de l’homme.',
    questions: [
      {
        prompt: 'Comment l’espèce a-t-elle échappé à l’extinction ?',
        choices: [
          'Elle a survécu en captivité',
          'Elle s’est cachée dans un parc de Mongolie',
          'Elle a été élevée avec le bétail',
          'La chasse a été interdite à temps',
        ],
        answer: 0,
        explanation: '« L’espèce ne survivait plus que dans des zoos, grâce aux descendants de quelques poulains ».',
      },
      {
        prompt: 'Qu’est-ce qui rend ce projet inhabituel ?',
        choices: [
          'On a rendu sa liberté à un animal',
          'On a apprivoisé un cheval rare',
          'Deux pays ont partagé un zoo',
          'Les chevaux viennent d’Espagne',
        ],
        answer: 0,
        explanation: '« Rendre la liberté à un animal né en captivité est beaucoup plus rare. »',
      },
      {
        prompt: 'Pourquoi le contexte reste-t-il « alarmant » ?',
        choices: [
          'D’autres espèces sont menacées',
          'Les chevaux du parc sont malades',
          'Le nombre de chevaux diminue',
          'L’Espagne a renoncé au projet',
        ],
        answer: 0,
        explanation: '« Plus d’un million d’espèces sont menacées d’extinction ».',
      },
    ],
  },
  {
    id: 'r107',
    level: 'B2',
    title: 'La ferme redevenue forêt',
    source: {
      title: 'D’une terre aride à une forêt prospère : l’histoire de l’Institut Terra fondé par le photographe Sebastião Salgado au Brésil',
      author: 'Ana Cavalcanti',
      translator: 'Clément Blavet',
      url: 'https://fr.globalvoices.org/2026/06/03/301573/',
    },
    text:
      'Dans les années 1990, le photographe brésilien Sebastião Salgado rentre épuisé de ses reportages sur la guerre et le génocide. ' +
      'Il espère retrouver la ferme de son enfance. Il découvre un sol nu, une eau de plus en plus rare, un paysage dévasté.\n\n' +
      'Plutôt que de vendre, il fonde en 1998, avec sa femme Lélia, un institut chargé de faire renaître la forêt. ' +
      'Les premiers arbres sont plantés l’année suivante par des élèves du coin. ' +
      'Vingt-cinq ans plus tard, plus de trois millions d’arbres indigènes couvrent environ 700 hectares, et les animaux sont revenus. ' +
      'Dans une interview, Salgado a confié que cette terre l’avait guéri.\n\n' +
      'Le photographe est mort en 2025, mais le projet lui survit. ' +
      'Un programme éducatif a touché plus de 80 000 élèves et enseignants de la région. ' +
      'Un autre encourage les petits agriculteurs voisins à cultiver le café et le cacao au milieu des arbres. ' +
      'Le sol s’en trouve renforcé, l’eau est économisée, et la forêt devient une source de revenus. ' +
      'L’institut espère que cette méthode sera reprise ailleurs au Brésil, là où la sécheresse menace.',
    questions: [
      {
        prompt: 'Dans quel état Salgado retrouve-t-il la ferme ?',
        choices: [
          'Elle est complètement dégradée',
          'Elle est occupée par des soldats',
          'Elle est devenue une forêt épaisse',
          'Elle vient d’être vendue à des voisins',
        ],
        answer: 0,
        explanation: '« Il découvre un sol nu, une eau de plus en plus rare, un paysage dévasté. »',
      },
      {
        prompt: 'Quel a été l’effet du projet sur Salgado lui-même ?',
        choices: [
          'Il lui a permis de se remettre',
          'Il l’a obligé à arrêter la photographie',
          'Il l’a éloigné de sa femme Lélia',
          'Il l’a rendu malade',
        ],
        answer: 0,
        explanation: '« Salgado a confié que cette terre l’avait guéri. »',
      },
      {
        prompt: 'Que gagnent les agriculteurs voisins ?',
        choices: [
          'Ils peuvent vivre de la forêt',
          'Ils reçoivent des terres gratuites',
          'Ils n’ont plus besoin d’eau',
          'Ils peuvent couper les arbres',
        ],
        answer: 0,
        explanation: '« Le sol s’en trouve renforcé, l’eau est économisée, et la forêt devient une source de revenus. »',
      },
    ],
  },
  {
    id: 'r108',
    level: 'B2',
    title: 'L’IA parle-t-elle votre langue ?',
    source: {
      title: 'Traduire ou trahir : l’impact des modèles d’IA sur les communautés linguistiques à ressources limitées',
      author: 'Aaron Spitler',
      translator: 'Emilie Frapiccini',
      url: 'https://fr.globalvoices.org/2026/05/25/301669/',
    },
    text:
      'Demandez à un assistant d’intelligence artificielle de rédiger une lettre en anglais : le résultat sera convaincant. ' +
      'Faites le même essai en tamoul, et vous risquez d’obtenir un texte confus, truffé de fautes. ' +
      'La raison est simple : ces outils apprennent à partir de ce qu’ils trouvent en ligne, et l’anglais y règne en maître.\n\n' +
      'Des millions de personnes sont ainsi privées d’un outil que l’on présente comme universel. ' +
      'Mais le problème n’est pas seulement pratique. Avec la langue voyagent des valeurs et une vision du monde. ' +
      'À force de recevoir des réponses pensées ailleurs, on finit par prendre pour universel ce qui n’est que le point de vue des plus riches.\n\n' +
      'Certains ont voulu combler le vide en publiant des textes traduits automatiquement dans des langues peu représentées. ' +
      'L’intention était bonne, le remède pire que le mal : ces pages pleines d’erreurs servent à leur tour à former les machines. ' +
      'Pour sortir de ce cercle vicieux, l’auteur invite les entreprises à ralentir et à travailler avec les communautés concernées.',
    questions: [
      {
        prompt: 'Pourquoi l’outil échoue-t-il en tamoul ?',
        choices: [
          'Il a appris surtout en anglais',
          'Le tamoul est trop complexe',
          'Personne n’écrit plus en tamoul',
          'Les entreprises l’ont interdit',
        ],
        answer: 0,
        explanation: '« Ces outils apprennent à partir de ce qu’ils trouvent en ligne, et l’anglais y règne en maître. »',
      },
      {
        prompt: 'Quel danger culturel le texte décrit-il ?',
        choices: [
          'Une seule vision du monde s’impose à tous',
          'Les gens cessent d’écrire des lettres',
          'L’anglais perd peu à peu sa richesse',
          'Les langues se mélangent trop vite',
        ],
        answer: 0,
        explanation: '« On finit par prendre pour universel ce qui n’est que le point de vue des plus riches. »',
      },
      {
        prompt: 'Pourquoi le remède est-il « pire que le mal » ?',
        choices: ['Il multiplie les erreurs', 'Il coûte beaucoup trop cher', 'Il fait disparaître des textes', 'Il ralentit les traducteurs'],
        answer: 0,
        explanation: '« Ces pages pleines d’erreurs servent à leur tour à former les machines. »',
      },
    ],
  },
  {
    id: 'r109',
    level: 'B2',
    title: 'Une seule floraison',
    source: {
      title: 'Trinité-et-Tobago : ce palmier grandiose est en fleur pour la seule et unique fois de sa vie',
      author: 'Janine Mendes-Franco',
      translator: 'Anna Turquois',
      url: 'https://fr.globalvoices.org/2024/04/26/286770/',
    },
    text:
      'Au printemps 2024, les habitants de Port-d’Espagne, à Trinité-et-Tobago, se sont pressés au jardin botanique pour saluer un mourant. ' +
      'Un palmier talipot venait de fleurir, et cet arbre ne fleurit qu’une fois. ' +
      'Ensuite, il donne des milliers de petits fruits, puis il meurt.\n\n' +
      'On le surnomme le palmier de cent ans, à tort : il fleurit en général entre vingt-cinq et quatre-vingts ans, dès qu’il a atteint sa maturité. ' +
      'Le spectacle, lui, n’est pas exagéré. Aucune autre plante ne porte une aussi grande grappe de fleurs sur une même tige. ' +
      'Dans ce pays de carnaval, beaucoup y ont vu une immense coiffe de plumes.\n\n' +
      'L’arbre vient d’Asie, où ses feuilles servaient autrefois de papier. ' +
      'Un écologiste a donc demandé que ses graines soient récoltées et distribuées dans les pépinières du pays. ' +
      'Il imagine même qu’un jeune botaniste plante ces graines, puis suive les arbres jusqu’à leur floraison. ' +
      'Ce serait le projet d’une vie entière. ' +
      'En attendant, les visiteurs se dépêchent de prendre des photos : aucun d’eux ne reverra cet arbre en fleur.',
    questions: [
      {
        prompt: 'Pourquoi l’auteur parle-t-il d’un « mourant » ?',
        choices: [
          'L’arbre meurt après avoir fleuri',
          'L’arbre a été abîmé par les visiteurs',
          'L’arbre est attaqué par une maladie',
          'Le jardin botanique va fermer',
        ],
        answer: 0,
        explanation: '« Ensuite, il donne des milliers de petits fruits, puis il meurt. »',
      },
      {
        prompt: 'Pourquoi le surnom de l’arbre est-il trompeur ?',
        choices: [
          'Il peut fleurir bien avant cent ans',
          'Il vit en réalité beaucoup plus de cent ans',
          'Il ne vient pas vraiment d’Asie',
          'Il ne produit jamais de fleurs',
        ],
        answer: 0,
        explanation: '« On le surnomme le palmier de cent ans, à tort : il fleurit en général entre vingt-cinq et quatre-vingts ans ».',
      },
      {
        prompt: 'Pourquoi serait-ce « le projet d’une vie entière » ?',
        choices: ['L’arbre fleurit très tard', 'Il faudrait s’installer en Asie', 'Les graines sont très rares', 'Le travail serait mal payé'],
        answer: 0,
        explanation: 'Le palmier « fleurit en général entre vingt-cinq et quatre-vingts ans, dès qu’il a atteint sa maturité ».',
      },
    ],
  },
  {
    id: 'r110',
    level: 'B2',
    title: 'Célèbres, mais mal payés',
    source: {
      title: 'Dans une économie de petits boulots, les créatifs africains peinent à obtenir des revenus décents',
      author: 'Joel Hevi',
      url: 'https://fr.globalvoices.org/2026/04/08/301146/',
    },
    text:
      'Leurs chansons passent dans le monde entier, leurs vidéos sont imitées partout. ' +
      'Pourtant, selon un rapport publié en 2026, six créateurs africains sur dix gagnent moins de cent dollars par mois grâce à leur travail en ligne. ' +
      'Le marché est évalué à trois milliards de dollars ; c’est le partage qui pose problème.\n\n' +
      'Pour s’en sortir, il faut savoir tout faire : filmer, monter, négocier, tenir ses comptes, donner des formations. ' +
      'Cette polyvalence a un prix. ' +
      'L’auteur la compare à une taxe invisible, car le temps consacré aux factures n’est plus disponible pour créer. ' +
      'Beaucoup s’épuisent, sans contrat ni protection sociale.\n\n' +
      'À cela s’ajoute un obstacle que l’on imagine mal à Toronto ou à Berlin : recevoir son argent. ' +
      'Dans la plupart des pays francophones au sud du Sahara, certains services de paiement internationaux sont absents ou limités. ' +
      'Un client étranger peut donc aimer une œuvre, vouloir l’acheter et ne pas y parvenir. ' +
      'Des plateformes africaines ont comblé une partie du vide. ' +
      'D’après une étude, les créateurs qui s’en servent sont nettement plus autonomes que ceux qui dépendent uniquement des services occidentaux.',
    questions: [
      {
        prompt: 'Quel est le problème principal, selon le premier paragraphe ?',
        choices: [
          'La répartition inégale des revenus',
          'Le manque d’intérêt pour les œuvres africaines',
          'La mauvaise qualité des vidéos en ligne',
          'La baisse de la valeur du marché',
        ],
        answer: 0,
        explanation: '« Le marché est évalué à trois milliards de dollars ; c’est le partage qui pose problème. »',
      },
      {
        prompt: 'Pourquoi l’auteur compare-t-il la polyvalence à une taxe ?',
        choices: [
          'Elle prend du temps à la création',
          'Elle rapporte de l’argent à l’État',
          'Elle oblige à payer des formations chères',
          'Elle est la même pour tous les créateurs',
        ],
        answer: 0,
        explanation: '« Le temps consacré aux factures n’est plus disponible pour créer. »',
      },
      {
        prompt: 'Que montre l’étude sur ces plateformes ?',
        choices: [
          'Elles favorisent l’autonomie',
          'Elles sont moins sûres que les autres',
          'Elles attirent peu de clients',
          'Elles coûtent plus cher',
        ],
        answer: 0,
        explanation: '« Les créateurs qui s’en servent sont nettement plus autonomes ».',
      },
    ],
  },
];
