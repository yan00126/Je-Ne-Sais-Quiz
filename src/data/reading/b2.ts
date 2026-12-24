import type { ComprehensionItem } from '../comprehension.ts';

// B2 reading: opinion pieces and reports where questions ask for the author's view, an implied idea or the role of a sentence.
export const READING_B2: ComprehensionItem[] = [
  {
    id: 'r030',
    level: 'B2',
    title: 'La semaine de quatre jours',
    text:
      'Plusieurs entreprises québécoises testent la semaine de quatre jours, sans baisse de salaire. ' +
      'Les premiers résultats sont encourageants : moins d’absences, des employés plus motivés et une productivité stable, voire en hausse. ' +
      'Les syndicats y voient une avancée sociale majeure. ' +
      'Les économistes, eux, invitent à la prudence : ce modèle fonctionne bien dans les bureaux, mais il est difficile à appliquer dans les hôpitaux, ' +
      'les commerces ou les usines, où il faut une présence continue. ' +
      'Généraliser la mesure risquerait donc de creuser l’écart entre les travailleurs qui peuvent en profiter et les autres.',
    questions: [
      {
        prompt: 'Que montrent les premiers résultats ?',
        choices: [
          'La productivité a fortement baissé',
          'Les employés sont plus motivés et la productivité ne diminue pas',
          'Les salaires ont baissé',
          'Les absences ont augmenté',
        ],
        answer: 1,
        explanation: '« Une productivité stable, voire en hausse » : elle ne baisse pas. « Voire » = et même.',
      },
      {
        prompt: 'Quelle réserve les économistes expriment-ils ?',
        choices: [
          'La mesure coûte trop cher aux entreprises',
          'Les employés travailleront moins bien',
          'La mesure ne convient pas à tous les secteurs',
          'Les syndicats s’y opposent',
        ],
        answer: 2,
        explanation: 'Elle est « difficile à appliquer dans les hôpitaux, les commerces ou les usines ».',
      },
      {
        prompt: 'Selon les économistes, quel serait le risque d’une généralisation ?',
        choices: [
          'Une hausse du chômage',
          'Des inégalités plus grandes entre travailleurs',
          'La fermeture des usines',
          'Une baisse des salaires',
        ],
        answer: 1,
        explanation: '« Creuser l’écart entre les travailleurs qui peuvent en profiter et les autres » = augmenter les inégalités.',
      },
    ],
  },
  {
    id: 'r031',
    level: 'B2',
    title: 'Les écrans à l’école',
    text:
      'Après avoir massivement équipé les classes de tablettes, certains pays font marche arrière. ' +
      'La Suède, par exemple, a décidé de revenir aux manuels papier dans les premières années du primaire. ' +
      'Les chercheurs constatent que la lecture sur papier favorise une meilleure compréhension des textes longs. ' +
      'Il ne s’agit pas pour autant de bannir le numérique : bien utilisé, il permet d’adapter les exercices au rythme de chaque élève. ' +
      'Le véritable enjeu, concluent les spécialistes, n’est pas l’outil lui-même, mais la formation des enseignants qui l’utilisent.',
    questions: [
      {
        prompt: 'Que signifie « faire marche arrière » dans ce texte ?',
        choices: ['Accélérer une réforme', 'Revenir sur une décision', 'Acheter plus de tablettes', 'Fermer des écoles'],
        answer: 1,
        explanation: 'Les pays avaient équipé les classes de tablettes ; maintenant ils reviennent au papier : ils changent de direction.',
      },
      {
        prompt: 'Quelle est la position du texte sur le numérique ?',
        choices: ['Il faut l’interdire à l’école', 'Il est toujours meilleur que le papier', 'Il peut être utile s’il est bien utilisé', 'Il n’a aucun effet'],
        answer: 2,
        explanation: '« Il ne s’agit pas pour autant de bannir le numérique : bien utilisé, il permet… » Le texte est nuancé.',
      },
      {
        prompt: 'Selon les spécialistes, qu’est-ce qui compte le plus ?',
        choices: ['Le prix des tablettes', 'Le choix entre papier et écran', 'Le nombre d’heures de cours', 'La formation des enseignants'],
        answer: 3,
        explanation: '« Le véritable enjeu […] n’est pas l’outil lui-même, mais la formation des enseignants. »',
      },
    ],
  },
  {
    id: 'r032',
    level: 'B2',
    title: 'Pénurie de main-d’œuvre en région',
    text:
      'Dans plusieurs régions du Québec, les entreprises peinent à recruter. ' +
      'Les restaurants réduisent leurs heures d’ouverture, faute de cuisiniers, et des usines refusent des commandes. ' +
      'Pour attirer des travailleurs, certaines municipalités offrent désormais une aide au logement ou des places en garderie. ' +
      'L’immigration est souvent présentée comme la solution, mais les employeurs rappellent que les délais de traitement des dossiers ' +
      'peuvent dépasser un an. D’ici là, certains postes resteront vacants, et des entreprises pourraient tout simplement fermer.',
    questions: [
      {
        prompt: 'Quelle conséquence de la pénurie le texte mentionne-t-il ?',
        choices: ['Des salaires plus bas', 'Des restaurants qui ouvrent moins longtemps', 'Plus de touristes', 'Des loyers moins chers'],
        answer: 1,
        explanation: '« Les restaurants réduisent leurs heures d’ouverture, faute de cuisiniers. » « Faute de » = par manque de.',
      },
      {
        prompt: 'Que proposent certaines municipalités ?',
        choices: ['Des baisses d’impôts', 'Des formations gratuites', 'De l’aide pour le logement et la garde des enfants', 'Des voitures de fonction'],
        answer: 2,
        explanation: '« Une aide au logement ou des places en garderie. »',
      },
      {
        prompt: 'Pourquoi l’immigration ne règle-t-elle pas le problème rapidement ?',
        choices: [
          'Les immigrants ne veulent pas vivre en région',
          'Les dossiers prennent beaucoup de temps à être traités',
          'Les employeurs préfèrent les travailleurs locaux',
          'Le gouvernement a fermé les frontières',
        ],
        answer: 1,
        explanation: '« Les délais de traitement des dossiers peuvent dépasser un an. »',
      },
    ],
  },
  {
    id: 'r033',
    level: 'B2',
    title: 'Courrier des lecteurs : les voitures électriques',
    text:
      'On nous présente la voiture électrique comme la solution miracle au réchauffement climatique. Je n’y crois pas. ' +
      'Certes, elle n’émet rien en roulant, et c’est un progrès. Mais sa batterie exige des métaux dont l’extraction pollue, ' +
      'et une voiture, électrique ou non, occupe toujours autant de place sur la route. ' +
      'Remplacer chaque voiture à essence par une voiture électrique ne réglera ni la congestion ni l’étalement urbain. ' +
      'Ce dont nos villes ont besoin, c’est de moins de voitures, pas de voitures différentes.\n\nJean-François L., Sherbrooke',
    questions: [
      {
        prompt: 'Quelle est l’opinion de l’auteur ?',
        choices: [
          'La voiture électrique est la meilleure solution',
          'Il faut réduire le nombre de voitures',
          'Les voitures électriques sont trop chères',
          'Il faut interdire les voitures à essence',
        ],
        answer: 1,
        explanation: 'Dernière phrase : « moins de voitures, pas de voitures différentes ».',
      },
      {
        prompt: 'À quoi sert la phrase qui commence par « Certes » ?',
        choices: [
          'À reconnaître un avantage avant de le critiquer',
          'À donner un exemple',
          'À conclure le texte',
          'À changer complètement d’avis',
        ],
        answer: 0,
        explanation: '« Certes… Mais… » : on admet un point (pas d’émissions en roulant), puis on présente une objection.',
      },
      {
        prompt: 'Quel problème la voiture électrique ne règle pas, selon l’auteur ?',
        choices: ['Le bruit', 'Le prix de l’essence', 'La congestion', 'Les accidents'],
        answer: 2,
        explanation: '« Ne réglera ni la congestion ni l’étalement urbain. »',
      },
    ],
  },
  {
    id: 'r034',
    level: 'B2',
    title: 'Les aînés et le numérique',
    text:
      'Prendre un rendez-vous médical, payer une facture, renouveler un permis : presque tout se fait aujourd’hui en ligne. ' +
      'Pour beaucoup d’aînés, cette transformation est une source d’exclusion. ' +
      'Selon un sondage, près d’un quart des plus de 75 ans n’utilisent jamais Internet. ' +
      'Des bibliothèques offrent des ateliers d’initiation, et des jeunes bénévoles aident les aînés à se servir d’une tablette. ' +
      'Mais pour les associations, ces initiatives ne suffisent pas : elles réclament que les services publics conservent toujours une option par téléphone ou au comptoir.',
    questions: [
      {
        prompt: 'Pourquoi le numérique peut-il exclure les aînés ?',
        choices: [
          'Les services en ligne sont plus chers',
          'Beaucoup de services ne sont plus accessibles autrement qu’en ligne',
          'Les aînés n’aiment pas les jeunes bénévoles',
          'Les bibliothèques ferment',
        ],
        answer: 1,
        explanation: '« Presque tout se fait aujourd’hui en ligne » ; ceux qui n’utilisent pas Internet sont donc mis de côté.',
      },
      {
        prompt: 'Que demandent les associations ?',
        choices: [
          'Plus d’ateliers en bibliothèque',
          'Des tablettes gratuites pour les aînés',
          'Que les services publics restent accessibles sans Internet',
          'L’interdiction des services en ligne',
        ],
        answer: 2,
        explanation: '« Elles réclament que les services publics conservent toujours une option par téléphone ou au comptoir. »',
      },
      {
        prompt: 'Que pensent les associations des ateliers et de l’aide des bénévoles ?',
        choices: ['Qu’ils sont inutiles', 'Qu’ils sont utiles mais insuffisants', 'Qu’ils coûtent trop cher', 'Qu’ils doivent remplacer les services au comptoir'],
        answer: 1,
        explanation: '« Ces initiatives ne suffisent pas » : elles ne sont pas rejetées, mais il faut plus.',
      },
    ],
  },
  {
    id: 'r035',
    level: 'B2',
    title: 'Le gaspillage alimentaire',
    text:
      'Au Canada, près de la moitié des aliments produits finissent à la poubelle. ' +
      'Contrairement à ce que l’on pourrait penser, les ménages sont responsables d’une part importante de ce gaspillage, ' +
      'souvent parce qu’ils confondent la date « meilleur avant » avec une date limite de consommation. ' +
      'Or, un yogourt dont la date est dépassée de quelques jours peut généralement être mangé sans danger. ' +
      'Des applications permettent maintenant aux épiceries de vendre à bas prix leurs invendus en fin de journée, ' +
      'une initiative qui profite à la fois aux commerçants, aux consommateurs et à l’environnement.',
    questions: [
      {
        prompt: 'Quelle erreur font souvent les ménages ?',
        choices: [
          'Ils achètent des produits trop chers',
          'Ils croient qu’un aliment « meilleur avant » est dangereux après la date',
          'Ils ne lisent pas les étiquettes',
          'Ils congèlent trop d’aliments',
        ],
        answer: 1,
        explanation: 'Ils « confondent la date “meilleur avant” avec une date limite de consommation ».',
      },
      {
        prompt: 'Quel rôle joue le mot « Or » dans le texte ?',
        choices: ['Il introduit une conclusion', 'Il donne un exemple chiffré', 'Il présente un fait qui contredit cette croyance', 'Il ajoute un deuxième problème'],
        answer: 2,
        explanation: '« Or » introduit un élément qui va contre l’idée précédente : l’aliment est en réalité encore bon.',
      },
      {
        prompt: 'À qui profitent les applications d’invendus ?',
        choices: ['Seulement aux épiceries', 'Seulement aux clients', 'Aux agriculteurs', 'Aux commerçants, aux clients et à l’environnement'],
        answer: 3,
        explanation: '« Une initiative qui profite à la fois aux commerçants, aux consommateurs et à l’environnement. »',
      },
    ],
  },
  {
    id: 'r036',
    level: 'B2',
    title: 'Le français au travail',
    text:
      'Au Québec, la Charte de la langue française fait du français la langue normale du travail. ' +
      'Pourtant, dans la région de Montréal, de plus en plus d’offres d’emploi exigent la maîtrise de l’anglais, même pour des postes ' +
      'où les employés ne parlent qu’avec des clients locaux. ' +
      'Les entreprises invoquent la concurrence internationale. Les défenseurs du français, eux, estiment que cette exigence est souvent injustifiée ' +
      'et qu’elle pénalise les francophones unilingues ainsi que les immigrants qui ont fait l’effort d’apprendre le français.',
    questions: [
      {
        prompt: 'Que constate le texte à Montréal ?',
        choices: [
          'Les entreprises refusent d’engager des immigrants',
          'L’anglais est de plus en plus exigé à l’embauche',
          'Les francophones quittent la région',
          'Les offres d’emploi sont seulement en anglais',
        ],
        answer: 1,
        explanation: '« De plus en plus d’offres d’emploi exigent la maîtrise de l’anglais. »',
      },
      {
        prompt: 'Comment les entreprises justifient-elles cette exigence ?',
        choices: ['Par la loi', 'Par la concurrence internationale', 'Par la demande des employés', 'Par le manque de traducteurs'],
        answer: 1,
        explanation: '« Les entreprises invoquent la concurrence internationale. » Invoquer = donner comme raison.',
      },
      {
        prompt: 'Selon les défenseurs du français, qui est pénalisé ?',
        choices: [
          'Les clients anglophones',
          'Les entreprises internationales',
          'Les francophones qui ne parlent pas anglais et certains immigrants',
          'Les étudiants étrangers',
        ],
        answer: 2,
        explanation: '« Les francophones unilingues ainsi que les immigrants qui ont fait l’effort d’apprendre le français. »',
      },
    ],
  },
  {
    id: 'r037',
    level: 'B2',
    title: 'Les feux de forêt',
    text:
      'L’été dernier, les feux de forêt ont détruit une superficie record au Canada, forçant l’évacuation de dizaines de milliers de personnes. ' +
      'Si les incendies font partie du cycle naturel de la forêt boréale, leur fréquence et leur intensité augmentent avec la hausse des températures. ' +
      'Les experts recommandent d’investir davantage dans la prévention, notamment en éclaircissant les forêts autour des villages. ' +
      'Ils soulignent aussi un problème moins visible : la fumée, transportée sur des centaines de kilomètres, ' +
      'a dégradé la qualité de l’air jusque dans les grandes villes, avec des effets sur la santé respiratoire.',
    questions: [
      {
        prompt: 'Que dit le texte sur les incendies dans la forêt boréale ?',
        choices: [
          'Ils n’existaient pas avant',
          'Ils sont naturels, mais plus fréquents et intenses avec le réchauffement',
          'Ils sont tous causés par l’humain',
          'Ils diminuent depuis quelques années',
        ],
        answer: 1,
        explanation: '« Si les incendies font partie du cycle naturel […], leur fréquence et leur intensité augmentent. » « Si » a ici le sens de « même si ».',
      },
      {
        prompt: 'Quel « problème moins visible » est mentionné ?',
        choices: ['La perte d’emplois', 'Le coût des évacuations', 'La pollution de l’air causée par la fumée', 'La disparition des animaux'],
        answer: 2,
        explanation: '« La fumée […] a dégradé la qualité de l’air jusque dans les grandes villes. »',
      },
      {
        prompt: 'Que recommandent les experts ?',
        choices: ['Évacuer toutes les régions boisées', 'Investir davantage dans la prévention', 'Interdire les feux de camp', 'Planter plus d’arbres près des villages'],
        answer: 1,
        explanation: '« Investir davantage dans la prévention, notamment en éclaircissant les forêts autour des villages. » Éclaircir = enlever des arbres, pas en planter.',
      },
    ],
  },
  {
    id: 'r038',
    level: 'B2',
    title: 'Les plateformes de location touristique',
    text:
      'En quelques années, les plateformes de location de courte durée ont transformé certains quartiers centraux. ' +
      'Des propriétaires préfèrent louer leur logement aux touristes, plus rentables que des locataires permanents. ' +
      'Résultat : l’offre de logements à long terme diminue et les loyers grimpent. ' +
      'Plusieurs villes ont réagi en exigeant que l’hébergement touristique se fasse uniquement dans la résidence principale du propriétaire. ' +
      'Les plateformes dénoncent une mesure excessive ; les associations de locataires, elles, jugent qu’elle arrive trop tard.',
    questions: [
      {
        prompt: 'Pourquoi des propriétaires choisissent-ils la location touristique ?',
        choices: ['Elle est plus simple', 'Elle rapporte plus d’argent', 'Elle est obligatoire', 'Les locataires sont trop exigeants'],
        answer: 1,
        explanation: 'Les touristes sont « plus rentables que des locataires permanents ».',
      },
      {
        prompt: 'Quelle mesure plusieurs villes ont-elles adoptée ?',
        choices: [
          'Interdire complètement la location touristique',
          'Limiter la location touristique à la résidence principale',
          'Taxer les touristes',
          'Baisser les loyers par une loi',
        ],
        answer: 1,
        explanation: 'L’hébergement touristique est permis « uniquement dans la résidence principale du propriétaire ».',
      },
      {
        prompt: 'Que pensent les associations de locataires de cette mesure ?',
        choices: ['Qu’elle est excessive', 'Qu’elle est inutile', 'Qu’elle aurait dû être prise plus tôt', 'Qu’elle va faire augmenter les loyers'],
        answer: 2,
        explanation: 'Elles « jugent qu’elle arrive trop tard » : elles sont d’accord, mais trouvent qu’on a attendu trop longtemps.',
      },
    ],
  },
  {
    id: 'r039',
    level: 'B2',
    title: 'L’intelligence artificielle et la traduction',
    text:
      'Les outils de traduction automatique ont fait des progrès spectaculaires. ' +
      'Faut-il en conclure qu’il est devenu inutile d’apprendre une langue étrangère ? Rien n’est moins sûr. ' +
      'Une langue n’est pas seulement un code : elle donne accès à l’humour, aux sous-entendus, à une manière de voir le monde. ' +
      'Par ailleurs, la confiance se construit difficilement à travers une machine. ' +
      'Un nouvel arrivant qui parle avec ses collègues sans écran entre eux tisse des liens qu’aucune application ne peut remplacer.',
    questions: [
      {
        prompt: 'Quelle est la thèse de l’auteur ?',
        choices: [
          'La traduction automatique est inutile',
          'Apprendre une langue reste important malgré la traduction automatique',
          'Il faut interdire les applications de traduction',
          'Les machines traduisent mieux que les humains',
        ],
        answer: 1,
        explanation: '« Rien n’est moins sûr » répond à la question : il n’est pas inutile d’apprendre une langue.',
      },
      {
        prompt: 'Que signifie « Rien n’est moins sûr » ?',
        choices: ['C’est certain', 'C’est très douteux', 'C’est dangereux', 'C’est sans importance'],
        answer: 1,
        explanation: 'Expression idiomatique : « rien n’est moins sûr » = c’est loin d’être certain.',
      },
      {
        prompt: 'Quel argument l’auteur ajoute-t-il avec « Par ailleurs » ?',
        choices: [
          'Les applications coûtent cher',
          'Il est difficile de créer la confiance par une machine',
          'Les machines font des erreurs de grammaire',
          'Les langues changent trop vite',
        ],
        answer: 1,
        explanation: '« Par ailleurs » ajoute un deuxième argument : « la confiance se construit difficilement à travers une machine ».',
      },
    ],
  },
  {
    id: 'r040',
    level: 'B2',
    title: 'La gratuité des musées',
    text:
      'Depuis janvier, l’entrée des musées nationaux est gratuite le premier dimanche de chaque mois. ' +
      'La fréquentation a doublé ces jours-là, et la proportion de visiteurs qui n’étaient jamais venus a fortement augmenté. ' +
      'Les directeurs de musée nuancent toutefois ce succès : les salles bondées nuisent à l’expérience, ' +
      'et une bonne partie des nouveaux visiteurs ne revient pas les jours payants. ' +
      'Pour eux, la gratuité attire, mais ce sont la médiation culturelle et les activités pour les familles qui fidélisent le public.',
    questions: [
      {
        prompt: 'Quel effet positif de la gratuité le texte mentionne-t-il ?',
        choices: [
          'Les musées gagnent plus d’argent',
          'De nouveaux publics découvrent les musées',
          'Les salles sont plus calmes',
          'Les visiteurs reviennent tous les jours payants',
        ],
        answer: 1,
        explanation: '« La proportion de visiteurs qui n’étaient jamais venus a fortement augmenté. »',
      },
      {
        prompt: 'Selon les directeurs, qu’est-ce qui fait revenir les visiteurs ?',
        choices: ['La gratuité', 'Les grandes expositions internationales', 'Les activités et l’accompagnement du public', 'Les prix réduits pour les étudiants'],
        answer: 2,
        explanation: '« Ce sont la médiation culturelle et les activités pour les familles qui fidélisent le public. » Fidéliser = faire revenir.',
      },
      {
        prompt: 'Quel problème de la gratuité les directeurs soulignent-ils ?',
        choices: ['Les musées perdent trop d’argent', 'Il y a trop de monde, ce qui gâche la visite', 'Les œuvres sont abîmées', 'Les touristes ne viennent plus'],
        answer: 1,
        explanation: '« Les salles bondées nuisent à l’expérience. » Bondé = plein de monde.',
      },
    ],
  },
  {
    id: 'r076',
    level: 'B2',
    title: 'Le réseautage, un art qui s’apprend',
    text:
      'Beaucoup de nouveaux arrivants envoient des dizaines de candidatures sans jamais obtenir de réponse. ' +
      'Ils en concluent que leur profil ne vaut rien. ' +
      'Or, une bonne partie des emplois ne sont jamais annoncés : ils se transmettent de bouche à oreille. ' +
      'D’où l’importance du réseautage, un mot qui fait souvent peur.\n\n' +
      'On imagine des soirées guindées où l’on distribue des cartes en souriant. La réalité est plus simple. ' +
      'Il s’agit de demander vingt minutes à quelqu’un pour parler de son métier, et non pour lui réclamer un poste. ' +
      'La nuance est essentielle : presque tout le monde accepte de donner un conseil, presque personne n’aime se sentir utilisé.\n\n' +
      'Reste la barrière culturelle. Dans certains pays, solliciter un inconnu passe pour de l’impolitesse. ' +
      'Ici, ne pas le faire passe parfois pour un manque d’intérêt. ' +
      'Personne ne prévient les candidats de ce malentendu, et c’est dommage, car il coûte cher.',
    questions: [
      {
        prompt: 'Pourquoi beaucoup de candidatures restent-elles sans réponse, selon le texte ?',
        choices: [
          'De nombreux postes ne sont pas affichés',
          'Les candidats manquent de compétences',
          'Les employeurs refusent les étrangers',
          'Les lettres des candidats sont souvent mal écrites',
        ],
        answer: 0,
        explanation: '« Une bonne partie des emplois ne sont jamais annoncés : ils se transmettent de bouche à oreille. »',
      },
      {
        prompt: 'Quelle est la bonne façon d’aborder un professionnel ?',
        choices: [
          'Lui demander un conseil sur son métier',
          'Lui demander directement un emploi',
          'Lui donner sa carte dans une soirée',
          'Lui envoyer son dossier complet',
        ],
        answer: 0,
        explanation: '« Il s’agit de demander vingt minutes à quelqu’un pour parler de son métier, et non pour lui réclamer un poste. »',
      },
      {
        prompt: 'Quel malentendu l’auteur souligne-t-il ?',
        choices: [
          'La réserve polie peut être prise pour de l’indifférence',
          'Les Canadiens n’aiment pas parler de travail',
          'Les cartes de visite sont mal vues',
          'Les conseils sont toujours payants',
        ],
        answer: 0,
        explanation: '« Ici, ne pas le faire passe parfois pour un manque d’intérêt », alors qu’ailleurs, le faire est impoli.',
      },
    ],
  },
  {
    id: 'r077',
    level: 'B2',
    title: 'S’installer loin des grandes villes',
    text:
      'Pour combler la pénurie de main-d’œuvre, plusieurs régions courtisent les immigrants. ' +
      'Vidéos séduisantes, logement offert le premier mois : tout est fait pour attirer. ' +
      'Mais attirer et retenir sont deux choses différentes. ' +
      'Selon une étude, près de la moitié des familles repartent avant trois ans.\n\n' +
      'On invoque souvent l’hiver ou le manque de transport. Les chercheurs avancent une autre explication : l’emploi du conjoint. ' +
      'Quand un seul des deux adultes trouve sa place, la famille tout entière finit par partir. ' +
      'L’intégration ne se joue donc pas uniquement à l’usine ; elle se joue aussi à l’aréna, à l’école et à la table des voisins.\n\n' +
      'Une petite ville l’a bien compris. Chaque nouvelle famille y est jumelée à une famille d’ici pendant un an. ' +
      'Le programme ne coûte presque rien, et neuf familles sur dix sont toujours là. ' +
      'Comme quoi une société d’accueil, c’est d’abord des gens qui accueillent.',
    questions: [
      {
        prompt: 'Quelle est la principale cause des départs, selon les chercheurs ?',
        choices: [
          'L’un des conjoints ne trouve pas d’emploi',
          'L’hiver est trop long',
          'Les transports sont insuffisants',
          'Les entreprises n’offrent le logement que le premier mois',
        ],
        answer: 0,
        explanation: '« Les chercheurs avancent une autre explication : l’emploi du conjoint. »',
      },
      {
        prompt: 'Pourquoi l’auteur mentionne-t-il l’aréna et la table des voisins ?',
        choices: [
          'Pour montrer que les liens sociaux comptent',
          'Pour décrire les loisirs de la région',
          'Pour critiquer le manque d’activités',
          'Pour attirer des touristes',
        ],
        answer: 0,
        explanation: '« L’intégration ne se joue donc pas uniquement à l’usine ; elle se joue aussi à l’aréna, à l’école et à la table des voisins. »',
      },
      {
        prompt: 'Que montre l’exemple de la petite ville ?',
        choices: [
          'Une mesure humaine et peu coûteuse peut suffire à retenir les familles',
          'Il faut payer les familles pour qu’elles restent',
          'Les petites villes n’ont pas de problème de main-d’œuvre',
          'Le jumelage est trop compliqué',
        ],
        answer: 0,
        explanation: '« Le programme ne coûte presque rien, et neuf familles sur dix sont toujours là. »',
      },
    ],
  },
  {
    id: 'r078',
    level: 'B2',
    title: 'La transition énergétique, entre urgence et réalisme',
    text:
      'Tout le monde, ou presque, s’accorde sur l’objectif : réduire notre dépendance aux combustibles fossiles. ' +
      'C’est sur le rythme que l’on se dispute. Les plus pressés rappellent que chaque année perdue rendra la facture plus lourde. ' +
      'Les plus prudents font valoir qu’une transition énergétique menée trop vite frapperait d’abord les ménages modestes, qui n’ont pas les moyens de changer de voiture ou d’isoler leur maison.\n\n' +
      'Ces deux discours ont chacun leur part de vérité, mais ils partagent un angle mort. ' +
      'On débat sans fin de la façon de produire l’énergie, et très peu de la quantité que nous consommons. ' +
      'L’énergie la plus propre reste pourtant celle dont on n’a pas besoin. ' +
      'Isoler un immeuble mal conçu fait moins rêver qu’un parc d’éoliennes ; c’est peut-être pour cette raison qu’aucun ministre ne se fait photographier devant de la laine minérale.',
    questions: [
      {
        prompt: 'Sur quoi porte surtout le désaccord ?',
        choices: ['Sur la vitesse du changement', 'Sur l’objectif lui-même', 'Sur le choix des éoliennes', 'Sur le prix des voitures'],
        answer: 0,
        explanation: '« C’est sur le rythme que l’on se dispute. » L’objectif, lui, fait presque l’unanimité.',
      },
      {
        prompt: 'Que craignent les plus prudents ?',
        choices: [
          'Que les moins riches paient le plus',
          'Que les éoliennes tombent en panne',
          'Que la production d’énergie propre soit insuffisante',
          'Que l’énergie devienne gratuite',
        ],
        answer: 0,
        explanation: '« Une transition énergétique menée trop vite frapperait d’abord les ménages modestes ».',
      },
      {
        prompt: 'Que veut dire l’auteur dans sa dernière phrase ?',
        choices: [
          'L’isolation est utile, mais peu spectaculaire',
          'Les ministres n’aiment pas les photos',
          'La laine minérale est dangereuse',
          'Les éoliennes sont inutiles',
        ],
        answer: 0,
        explanation: '« Isoler un immeuble mal conçu fait moins rêver qu’un parc d’éoliennes ». L’ironie vise les politiciens qui préfèrent les projets visibles.',
      },
    ],
  },
  {
    id: 'r079',
    level: 'B2',
    title: 'Vivre plus longtemps, et après ?',
    text:
      'L’espérance de vie a progressé de façon remarquable en un siècle. ' +
      'On présente pourtant le vieillissement de la population comme une catastrophe annoncée : hôpitaux débordés, retraites impayables, villages endormis. ' +
      'Ce vocabulaire en dit long sur notre regard.\n\nIl repose sur une image dépassée. ' +
      'Un retraité de 68 ans n’a pas grand-chose en commun avec celui d’il y a cinquante ans. ' +
      'Il garde ses petits-enfants, dirige une association, reprend parfois un emploi à temps partiel. ' +
      'Si l’on calculait la valeur de ces heures données, on parlerait moins d’un fardeau.\n\nCela ne signifie pas que tout va bien. ' +
      'L’écart se creuse entre ceux qui vieillissent en santé et ceux que des métiers durs ont usés avant l’heure. ' +
      'Repousser l’âge de la retraite pour tous, comme certains le proposent, reviendrait à demander le même effort à un professeur et à un couvreur.',
    questions: [
      {
        prompt: 'Que reproche l’auteur au discours habituel ?',
        choices: ['Il présente les aînés comme un problème', 'Il exagère l’espérance de vie', 'Il oublie les hôpitaux', 'Il est trop optimiste'],
        answer: 0,
        explanation: '« On présente pourtant le vieillissement de la population comme une catastrophe annoncée ».',
      },
      {
        prompt: 'Pourquoi parle-t-il des « heures données » ?',
        choices: [
          'Pour rappeler l’apport des retraités à la société',
          'Pour demander que les aînés reprennent un emploi à temps partiel',
          'Pour demander qu’ils soient payés',
          'Pour montrer qu’ils s’ennuient',
        ],
        answer: 0,
        explanation: '« Si l’on calculait la valeur de ces heures données, on parlerait moins d’un fardeau. »',
      },
      {
        prompt: 'Pourquoi compare-t-il un professeur et un couvreur ?',
        choices: [
          'Pour montrer qu’une règle unique serait injuste',
          'Pour défendre le salaire des professeurs',
          'Pour encourager les métiers manuels',
          'Pour proposer une retraite plus tardive',
        ],
        answer: 0,
        explanation: '« Repousser l’âge de la retraite pour tous […] reviendrait à demander le même effort » ; « ceux que des métiers durs ont usés avant l’heure ».',
      },
    ],
  },
  {
    id: 'r080',
    level: 'B2',
    title: 'Se loger, un luxe ?',
    text:
      'La crise du logement ne touche plus seulement les plus pauvres. ' +
      'Des infirmières, des enseignants, des couples avec deux salaires renoncent à vivre près de leur travail. ' +
      'Comment en est-on arrivé là ?\n\nLa réponse la plus courante tient en un mot : la rareté. ' +
      'Il suffirait de construire davantage. C’est vrai, mais incomplet, car on construit surtout ce qui rapporte. ' +
      'Un petit appartement haut de gamme attire l’investisseur ; un logement à loyer modéré pour une famille de quatre, beaucoup moins. ' +
      'Le logement est ainsi devenu un investissement immobilier avant d’être un toit.\n\n' +
      'Certaines villes tentent de renverser la logique. ' +
      'Elles achètent des immeubles et les confient à des organismes sans but lucratif, de sorte que les loyers échappent durablement au marché. ' +
      'Les critiques parlent d’une goutte d’eau dans l’océan. ' +
      'Peut-être, mais dans la ville qui s’y est mise il y a quarante ans, un logement sur quatre fonctionne aujourd’hui de cette façon.',
    questions: [
      {
        prompt: 'Selon l’auteur, pourquoi construire plus ne suffit-il pas ?',
        choices: [
          'On construit surtout les logements les plus rentables',
          'Il n’y a plus de terrains',
          'Les villes manquent d’argent pour payer tous les travaux',
          'Personne ne veut vivre en ville',
        ],
        answer: 0,
        explanation: '« C’est vrai, mais incomplet, car on construit surtout ce qui rapporte. »',
      },
      {
        prompt: 'Quel est le but des villes qui achètent des immeubles ?',
        choices: [
          'Protéger les loyers contre la spéculation',
          'Les revendre plus cher',
          'Loger leurs employés',
          'Attirer des investisseurs et construire plus vite',
        ],
        answer: 0,
        explanation: '« De sorte que les loyers échappent durablement au marché. »',
      },
      {
        prompt: 'Que répond l’auteur à la critique de la « goutte d’eau » ?',
        choices: [
          'Avec le temps, l’effet peut devenir important',
          'La critique est entièrement juste',
          'Le marché finira par régler lui-même le problème',
          'Il faut abandonner cette idée',
        ],
        answer: 0,
        explanation: '« Dans la ville qui s’y est mise il y a quarante ans, un logement sur quatre fonctionne aujourd’hui de cette façon. »',
      },
    ],
  },
  {
    id: 'r081',
    level: 'B2',
    title: 'Laisser pousser l’herbe',
    text:
      'Au printemps dernier, une ville a cessé de tondre une partie de ses parcs. ' +
      'En quelques semaines, les fleurs sauvages sont revenues, puis les abeilles, les papillons, les oiseaux. ' +
      'Pour les biologistes, l’expérience est un succès : sans pesticide ni budget, la biodiversité a doublé en une saison.\n\n' +
      'Tout le monde n’a pas applaudi. ' +
      'Le service des plaintes a reçu trois cents appels de résidents qui jugeaient le quartier « négligé ». ' +
      'Leur réaction n’a rien de ridicule. ' +
      'Depuis un siècle, la pelouse rase est synonyme d’ordre et de respectabilité ; on ne change pas un goût par un communiqué.\n\n' +
      'La ville a donc rusé. Elle a gardé une bande tondue autour de chaque pré et planté un panneau expliquant ce qui y vivait. ' +
      'Rien d’autre n’a changé. Les plaintes, elles, ont presque disparu. Il suffisait de montrer que le désordre était voulu.',
    questions: [
      {
        prompt: 'Quel a été l’effet de l’expérience sur la nature ?',
        choices: ['Le nombre d’espèces a augmenté', 'Les pesticides sont devenus nécessaires', 'Les oiseaux ont disparu', 'L’herbe est morte'],
        answer: 0,
        explanation: '« Sans pesticide ni budget, la biodiversité a doublé en une saison. »',
      },
      {
        prompt: 'Comment l’auteur juge-t-il les plaintes des résidents ?',
        choices: ['Il les trouve compréhensibles', 'Il les trouve ridicules', 'Il les trouve malhonnêtes', 'Il les partage entièrement'],
        answer: 0,
        explanation: '« Leur réaction n’a rien de ridicule. »',
      },
      {
        prompt: 'Pourquoi les plaintes ont-elles diminué ?',
        choices: [
          'Les gens ont compris que c’était intentionnel',
          'La ville a recommencé à tondre',
          'Les résidents ont déménagé',
          'La ville a envoyé un communiqué à tous les résidents',
        ],
        answer: 0,
        explanation: '« Il suffisait de montrer que le désordre était voulu. »',
      },
    ],
  },
  {
    id: 'r082',
    level: 'B2',
    title: 'Les hésitants ne sont pas des ennemis',
    text:
      'Quand un vaccin efficace existe et qu’une partie de la population le refuse, la tentation est grande de se moquer. ' +
      'C’est pourtant la pire des stratégies. ' +
      'Les études le montrent : bombarder quelqu’un de statistiques renforce souvent sa méfiance, car il se sent traité comme un ignorant.\n\n' +
      'Une médecin de famille raconte avoir changé d’approche. ' +
      'Au lieu de réfuter, elle pose une question : « Qu’est-ce qui vous inquiète ? » La réponse surprend souvent. ' +
      'Tel patient ne doute pas de la science ; il a perdu un proche à cause d’une erreur médicale. ' +
      'Tel autre a peur des piqûres et n’ose pas le dire.\n\n' +
      'Écouter prend dix minutes que le système de santé n’accorde pas toujours. ' +
      'Ces dix minutes sont pourtant le meilleur investissement contre la propagation d’une maladie contagieuse. ' +
      'La confiance se gagne une personne à la fois et se perd par milliers.',
    questions: [
      {
        prompt: 'Pourquoi les statistiques sont-elles parfois inefficaces ?',
        choices: [
          'Elles donnent aux gens l’impression d’être méprisés',
          'Elles sont souvent fausses',
          'Elles sont trop difficiles à comprendre pour la population',
          'Elles font peur aux enfants',
        ],
        answer: 0,
        explanation: '« Bombarder quelqu’un de statistiques renforce souvent sa méfiance, car il se sent traité comme un ignorant. »',
      },
      {
        prompt: 'Que découvre la médecin en posant sa question ?',
        choices: [
          'Les raisons du refus sont souvent personnelles',
          'Les patients n’ont aucune raison',
          'Tous les patients rejettent la science',
          'Les patients manquent de temps',
        ],
        answer: 0,
        explanation: '« Tel patient ne doute pas de la science ; il a perdu un proche à cause d’une erreur médicale. »',
      },
      {
        prompt: 'Quel obstacle l’auteur mentionne-t-il ?',
        choices: ['Les médecins manquent de temps', 'Les vaccins coûtent trop cher', 'Les patients refusent de parler', 'Les études se contredisent'],
        answer: 0,
        explanation: '« Écouter prend dix minutes que le système de santé n’accorde pas toujours. »',
      },
    ],
  },
  {
    id: 'r083',
    level: 'B2',
    title: 'Un diplôme, mais à quel prix ?',
    text:
      'À 28 ans, Thomas a un baccalauréat, une maîtrise et 41 000 $ de dette. ' +
      'Il ne regrette rien, dit-il, avant d’ajouter qu’il n’ouvre plus les lettres de la banque. Son cas est loin d’être isolé.\n\n' +
      'Ceux qui défendent le prêt étudiant avancent un argument solide : un diplômé gagnera davantage durant toute sa carrière ; il est donc normal qu’il finance une partie de ses études. ' +
      'Pourquoi l’ouvrier paierait-il, par ses impôts, la formation du futur avocat ?\n\n' +
      'L’argument oublie cependant ce qu’une dette fait aux choix. ' +
      'Un médecin endetté s’installera plus volontiers dans une banlieue riche que dans un village. ' +
      'Une juriste renoncera au poste modeste dont elle rêvait. La société paie donc quand même, mais autrement. ' +
      'Augmenter la bourse des étudiants les moins fortunés, ce ne serait pas leur faire un cadeau : ce serait racheter leur liberté, et un peu la nôtre.',
    questions: [
      {
        prompt: 'Quel est l’argument en faveur du prêt étudiant ?',
        choices: [
          'Celui qui profite du diplôme doit y contribuer',
          'Les études ne servent à rien',
          'Les étudiants doivent apprendre à gérer leur argent',
          'Les ouvriers gagnent trop',
        ],
        answer: 0,
        explanation: '« Un diplômé gagnera davantage durant toute sa carrière ; il est donc normal qu’il finance une partie de ses études. »',
      },
      {
        prompt: 'Selon l’auteur, quel est l’effet caché de la dette ?',
        choices: [
          'Elle oriente les choix de carrière',
          'Elle pousse à arrêter les études',
          'Elle fait baisser les salaires',
          'Elle enrichit les villages',
        ],
        answer: 0,
        explanation: '« Un médecin endetté s’installera plus volontiers dans une banlieue riche que dans un village. »',
      },
      {
        prompt: 'Quelle mesure l’auteur défend-il ?',
        choices: [
          'Une aide plus élevée pour les étudiants modestes',
          'La fin des prêts étudiants',
          'Un impôt plus élevé pour les ouvriers et les avocats',
          'Un impôt pour les diplômés',
        ],
        answer: 0,
        explanation: '« Augmenter la bourse des étudiants les moins fortunés, ce ne serait pas leur faire un cadeau ».',
      },
    ],
  },
  {
    id: 'r084',
    level: 'B2',
    title: 'Le nom sur le curriculum vitae',
    text:
      'Des chercheurs ont envoyé des milliers de candidatures fictives, parfaitement identiques, à un détail près : le nom. ' +
      'Résultat : à compétences égales, une personne au nom à consonance étrangère doit envoyer beaucoup plus de dossiers pour obtenir une entrevue.\n\n' +
      'La plupart des recruteurs interrogés se disent choqués et jurent qu’ils n’auraient jamais fait cela. ' +
      'Ils sont probablement sincères, et c’est bien là le problème. ' +
      'La discrimination la plus répandue n’est pas une décision ; c’est un réflexe. ' +
      'Face à cent dossiers et dix minutes, on choisit ce qui ressemble à ce que l’on connaît.\n\n' +
      'Rendre les dossiers anonymes corrige une partie du biais, mais ne fait souvent que le déplacer à l’étape suivante, celle de l’entrevue. ' +
      'Certaines entreprises vont plus loin : mêmes questions pour tous, critères fixés à l’avance, notes données séparément par trois personnes. ' +
      'C’est moins convivial. C’est aussi plus juste.',
    questions: [
      {
        prompt: 'Que montre l’expérience des chercheurs ?',
        choices: [
          'Le nom influence les chances d’être reçu',
          'Les dossiers sont lus trop lentement',
          'Les candidats mentent souvent',
          'Les compétences ne sont pas égales',
        ],
        answer: 0,
        explanation: '« À compétences égales, une personne au nom à consonance étrangère doit envoyer beaucoup plus de dossiers pour obtenir une entrevue. »',
      },
      {
        prompt: 'Pourquoi la sincérité des recruteurs est-elle « le problème » ?',
        choices: [
          'Ils discriminent sans s’en rendre compte',
          'Ils refusent de répondre',
          'Ils défendent la discrimination',
          'Ils manquent d’expérience',
        ],
        answer: 0,
        explanation: '« La discrimination la plus répandue n’est pas une décision ; c’est un réflexe. »',
      },
      {
        prompt: 'Quelle est la limite des dossiers anonymes ?',
        choices: [
          'Le biais peut réapparaître à l’entrevue',
          'Ils sont interdits',
          'Ils demandent trop de temps aux trois évaluateurs',
          'Ils favorisent les étrangers',
        ],
        answer: 0,
        explanation: 'L’anonymat « ne fait souvent que le déplacer à l’étape suivante, celle de l’entrevue ».',
      },
    ],
  },
  {
    id: 'r085',
    level: 'B2',
    title: 'Peut-on tout dire en ligne ?',
    text:
      'Chaque fois qu’un réseau social supprime un message, quelqu’un crie à la censure. ' +
      'Le mot est mal choisi : la liberté d’expression protège le citoyen contre l’État, elle n’oblige aucune entreprise à publier tout ce qu’on lui envoie. ' +
      'Un journal n’a jamais été tenu d’imprimer toutes les lettres de ses lecteurs.\n\nFaut-il pour autant dormir tranquille ? Non. ' +
      'Quand trois ou quatre plateformes concentrent l’essentiel du débat public, leurs règles internes pèsent autant qu’une loi, sans avoir été votées par personne. ' +
      'Un compte peut disparaître en une nuit, sans explication ni recours.\n\n' +
      'La vraie question n’est donc pas de savoir s’il faut modérer. ' +
      'Laisser passer les menaces, c’est aussi faire taire quelqu’un : celui qui les reçoit. ' +
      'La question est de savoir qui fixe les règles, et devant qui il en répond.',
    questions: [
      {
        prompt: 'Pourquoi l’auteur juge-t-il le mot « censure » mal choisi ?',
        choices: [
          'Une entreprise n’est pas l’État',
          'Aucun message n’est supprimé',
          'Les messages sont toujours faux',
          'La loi interdit la modération',
        ],
        answer: 0,
        explanation: '« La liberté d’expression protège le citoyen contre l’État, elle n’oblige aucune entreprise à publier tout ce qu’on lui envoie. »',
      },
      {
        prompt: 'Qu’est-ce qui l’inquiète malgré tout ?',
        choices: [
          'Le pouvoir énorme de quelques plateformes',
          'Le nombre de comptes supprimés',
          'La publication de toutes les lettres de lecteurs',
          'Le manque de menaces signalées',
        ],
        answer: 0,
        explanation: '« Leurs règles internes pèsent autant qu’une loi, sans avoir été votées par personne. »',
      },
      {
        prompt: 'Quelle est sa position sur la modération ?',
        choices: [
          'Elle est nécessaire, mais doit être encadrée',
          'Elle doit disparaître',
          'Elle doit être confiée aux seules entreprises',
          'Elle est sans importance',
        ],
        answer: 0,
        explanation: '« La question est de savoir qui fixe les règles, et devant qui il en répond. »',
      },
    ],
  },
  {
    id: 'r086',
    level: 'B2',
    title: 'Une rue rendue aux piétons',
    text:
      'L’été, la rue Saint-Paul devient une rue piétonne. La première année, l’opposition était féroce. ' +
      'Un restaurateur avait même accroché un cercueil à sa vitrine pour annoncer la mort du commerce. ' +
      'Quatre ans plus tard, c’est lui qui préside l’association qui réclame la fermeture de la rue toute l’année.\n\n' +
      'Que s’est-il passé ? Les chiffres, d’abord : les ventes ont grimpé. Mais les habitants parlent surtout d’autre chose. ' +
      'On entend les conversations. Les enfants courent sans qu’on leur tienne la main. ' +
      'Une dame de 84 ans, qui ne sortait plus, descend chaque soir s’asseoir sur un banc.\n\n' +
      'L’expérience n’est pas transposable partout. ' +
      'La rue Saint-Paul est étroite, bien desservie par le métro et bordée de terrasses. ' +
      'Fermer un boulevard de banlieue sans offrir d’autre moyen de s’y rendre serait une tout autre affaire. ' +
      'Une bonne idée au mauvais endroit reste une mauvaise idée.',
    questions: [
      {
        prompt: 'Que symbolise l’histoire du restaurateur ?',
        choices: ['Un changement complet d’opinion', 'L’échec du projet', 'La colère des clients', 'La fermeture d’un commerce'],
        answer: 0,
        explanation: '« C’est lui qui préside l’association qui réclame la fermeture de la rue toute l’année. » Il y était d’abord farouchement opposé.',
      },
      {
        prompt: 'Qu’apprécient surtout les habitants ?',
        choices: ['Une vie de quartier plus agréable', 'La baisse des prix', 'Le stationnement gratuit', 'La fermeture de la rue toute l’année'],
        answer: 0,
        explanation: '« On entend les conversations. Les enfants courent sans qu’on leur tienne la main. »',
      },
      {
        prompt: 'Quelle mise en garde l’auteur formule-t-il ?',
        choices: [
          'Le modèle ne convient pas à toutes les rues',
          'Il faut fermer tous les boulevards',
          'Les terrasses sont trop bruyantes',
          'Le métro est insuffisant',
        ],
        answer: 0,
        explanation: '« L’expérience n’est pas transposable partout. »',
      },
    ],
  },
  {
    id: 'r087',
    level: 'B2',
    title: 'L’eau, cette évidence',
    text:
      'Le Canada possède une part importante de l’eau douce de la planète. ' +
      'Peut-être est-ce la raison pour laquelle nous la traitons si mal. ' +
      'On lave sa voiture à l’eau potable, on arrose l’asphalte, on laisse couler le robinet en se brossant les dents. ' +
      'L’abondance rend distrait.\n\nCette abondance est pourtant trompeuse. ' +
      'Une grande partie de cette eau coule vers le nord, loin des villes. ' +
      'Des communautés, notamment autochtones, doivent encore faire bouillir l’eau du robinet, dans l’un des pays les plus riches du monde. ' +
      'Quant aux rivières du Sud, elles baissent chaque été un peu plus.\n\nFaut-il faire payer l’eau plus cher ? ' +
      'Un tarif selon la consommation réduit le gaspillage, l’expérience de plusieurs villes le prouve. ' +
      'Encore faut-il garantir à chacun une quantité de base à très faible prix. ' +
      'On ne règle pas un problème de piscines en privant une famille de douches.',
    questions: [
      {
        prompt: 'Pourquoi gaspillons-nous l’eau, selon l’auteur ?',
        choices: [
          'Nous croyons qu’il y en aura toujours assez',
          'Elle est de mauvaise qualité',
          'Elle est trop chère',
          'Nous payons déjà l’eau trop cher pour y faire attention',
        ],
        answer: 0,
        explanation: '« L’abondance rend distrait. »',
      },
      {
        prompt: 'Pourquoi l’abondance est-elle « trompeuse » ?',
        choices: ['L’eau n’est pas là où on en a besoin', 'L’eau est entièrement polluée', 'Les chiffres sont faux', 'Le pays exporte son eau'],
        answer: 0,
        explanation: '« Une grande partie de cette eau coule vers le nord, loin des villes. »',
      },
      {
        prompt: 'À quelle condition accepte-t-il un tarif plus élevé ?',
        choices: [
          'Le strict nécessaire doit rester très abordable',
          'Tout le monde doit payer le même prix',
          'Les piscines doivent être interdites',
          'Les villes doivent garder les profits',
        ],
        answer: 0,
        explanation: '« Encore faut-il garantir à chacun une quantité de base à très faible prix. »',
      },
    ],
  },
  {
    id: 'r088',
    level: 'B2',
    title: 'Éloge de l’ennui',
    text:
      'Une minute d’attente à un arrêt d’autobus, et déjà la main cherche le téléphone. ' +
      'Nous avons déclaré la guerre au temps libre vide. ' +
      'Des chercheurs ont mesuré jusqu’où va cette peur : laissés seuls dans une pièce pendant quinze minutes, certains participants ont préféré s’administrer une légère décharge électrique plutôt que de rester avec leurs pensées.\n\n' +
      'C’est dommage, car s’ennuyer est utile. ' +
      'Quand rien ne l’occupe, le cerveau ne s’éteint pas ; il relie des idées éloignées, trie des souvenirs, prépare des solutions. ' +
      'Combien d’inventions sont nées sous la douche plutôt qu’au bureau ?\n\n' +
      'Je ne plaide pas pour une vie sans écran, je serais mal placé pour le faire. ' +
      'Je propose un exercice modeste : la prochaine fois que vous attendez l’autobus, attendez l’autobus. ' +
      'Il ne se passera probablement rien. C’est tout l’intérêt.',
    questions: [
      {
        prompt: 'Que montre l’expérience des chercheurs ?',
        choices: [
          'Beaucoup supportent mal l’inactivité',
          'Les gens aiment les décharges électriques',
          'Quinze minutes suffisent pour se reposer',
          'Le téléphone rend malade',
        ],
        answer: 0,
        explanation: 'Certains ont préféré une décharge « plutôt que de rester avec leurs pensées ».',
      },
      {
        prompt: 'Pourquoi l’auteur parle-t-il de la douche ?',
        choices: [
          'Pour illustrer la créativité d’un esprit au repos',
          'Pour recommander une bonne hygiène',
          'Pour critiquer le travail de bureau',
          'Pour montrer que les gens travaillent même à la maison',
        ],
        answer: 0,
        explanation: '« Quand rien ne l’occupe, le cerveau ne s’éteint pas ; il relie des idées éloignées ».',
      },
      {
        prompt: 'Que laisse entendre « je serais mal placé pour le faire » ?',
        choices: [
          'L’auteur utilise lui aussi beaucoup les écrans',
          'L’auteur n’a pas de téléphone',
          'L’auteur n’a pas étudié la question d’assez près pour en parler',
          'L’auteur est chercheur',
        ],
        answer: 0,
        explanation: '« Je ne plaide pas pour une vie sans écran, je serais mal placé pour le faire. »',
      },
    ],
  },
  {
    id: 'r089',
    level: 'B2',
    title: 'Parler de salaire',
    text:
      'Demandez à un collègue des nouvelles de son divorce, il vous répondra peut-être. ' +
      'Demandez-lui combien il gagne, et un froid s’installera. ' +
      'Ce silence n’est pas neutre : il profite à l’employeur, seul à connaître tous les chiffres.\n\n' +
      'Une loi récente oblige, dans certains endroits, à indiquer le salaire dans une offre d’emploi. ' +
      'Les entreprises prédisaient des conflits à n’en plus finir. Il y en a eu, au début. ' +
      'Puis les écarts les plus difficiles à justifier ont été corrigés, souvent en faveur des femmes, qui négocient moins parce qu’on le leur pardonne moins.\n\n' +
      'La transparence a tout de même un défaut. ' +
      'Quand chaque augmentation devient publique, certains patrons préfèrent n’en accorder aucune plutôt que de devoir l’expliquer aux autres. ' +
      'On corrige alors l’injustice par le bas. ' +
      'Afficher les chiffres ne suffit donc pas ; il faut aussi expliquer comment on les fixe.',
    questions: [
      {
        prompt: 'À qui profite le silence sur les salaires ?',
        choices: ['À l’employeur', 'Aux collègues les plus jeunes', 'Aux syndicats', 'À tout le monde'],
        answer: 0,
        explanation: '« Il profite à l’employeur, seul à connaître tous les chiffres. »',
      },
      {
        prompt: 'Pourquoi les femmes négocient-elles moins, selon l’auteur ?',
        choices: [
          'On les juge plus sévèrement quand elles le font',
          'Elles sont satisfaites de leur salaire',
          'Elles connaissent mal la loi',
          'Elles ignorent combien gagnent leurs collègues masculins',
        ],
        answer: 0,
        explanation: '« Qui négocient moins parce qu’on le leur pardonne moins. »',
      },
      {
        prompt: 'Quel effet négatif la transparence peut-elle avoir ?',
        choices: ['Moins d’augmentations accordées', 'Plus de divorces', 'Des offres d’emploi plus rares', 'Des salaires secrets'],
        answer: 0,
        explanation: '« Certains patrons préfèrent n’en accorder aucune plutôt que de devoir l’expliquer aux autres. »',
      },
    ],
  },
  {
    id: 'r090',
    level: 'B2',
    title: 'Étudier à distance : pour qui ?',
    text:
      'La formation à distance devait démocratiser le savoir. ' +
      'Plus de trajet, plus d’horaire, plus de frontières : une mère de famille à la campagne pourrait suivre le même cours qu’un étudiant de la capitale. ' +
      'Sur ce point, la promesse a été tenue.\n\nLes chiffres d’abandon racontent une autre histoire. ' +
      'Dans les cours entièrement en ligne et gratuits, moins d’un inscrit sur dix va jusqu’au bout. ' +
      'Ceux qui réussissent sont, pour la plupart, déjà diplômés. ' +
      'L’outil qui devait réduire les écarts risque donc de les accentuer : il aide surtout ceux qui savent déjà apprendre seuls.\n\n' +
      'Ce n’est pas une fatalité. Une université a ajouté un appel hebdomadaire de quinze minutes avec un tuteur. ' +
      'Le contenu n’a pas changé d’une ligne, et le taux de réussite a triplé. ' +
      'On apprend rarement pour une plateforme ; on apprend souvent pour quelqu’un qui remarquera notre absence.',
    questions: [
      {
        prompt: 'Quelle promesse a été tenue ?',
        choices: [
          'L’accès aux cours est plus facile',
          'Tous les étudiants réussissent',
          'Les cours sont plus courts',
          'Les diplômes sont mieux reconnus',
        ],
        answer: 0,
        explanation: '« Une mère de famille à la campagne pourrait suivre le même cours qu’un étudiant de la capitale. Sur ce point, la promesse a été tenue. »',
      },
      {
        prompt: 'Quel paradoxe l’auteur souligne-t-il ?',
        choices: [
          'L’outil profite surtout aux gens déjà instruits',
          'Les cours gratuits coûtent cher',
          'Les étudiants préfèrent les longs trajets',
          'Les professeurs travaillent moins',
        ],
        answer: 0,
        explanation: '« L’outil qui devait réduire les écarts risque donc de les accentuer ».',
      },
      {
        prompt: 'Pourquoi le taux de réussite a-t-il triplé dans cette université ?',
        choices: [
          'Les étudiants se sentent accompagnés',
          'L’université a simplifié le contenu de ses cours',
          'Les examens ont disparu',
          'Les cours sont devenus payants',
        ],
        answer: 0,
        explanation: '« On apprend souvent pour quelqu’un qui remarquera notre absence. »',
      },
    ],
  },
  {
    id: 'r091',
    level: 'B2',
    title: 'Les arts, premières victimes',
    text:
      'Quand il faut réduire les dépenses d’une école, on commence rarement par les mathématiques. ' +
      'On supprime la danse, la peinture, la chorale. Personne n’ose dire que c’est inutile ; on parle de « priorités ».\n\n' +
      'Les défenseurs des arts répondent en général par des études : la musique améliorerait la mémoire, le théâtre faciliterait l’expression orale. ' +
      'C’est sans doute exact, mais j’y vois un piège. ' +
      'Si l’on justifie la musique par les résultats en mathématiques, il suffira qu’une étude démontre le contraire pour la supprimer. ' +
      'Demande-t-on aux mathématiques d’améliorer le chant ?\n\nLes arts méritent leur place pour ce qu’ils sont. ' +
      'Ils apprennent à recommencer, à regarder longtemps, à accepter qu’une question ait plusieurs réponses. ' +
      'Pour certains élèves, enfin, l’atelier est la seule pièce de l’école où ils ne sont pas en échec. ' +
      'Cela ne se mesure pas, et c’est justement pourquoi il faut le dire.',
    questions: [
      {
        prompt: 'Que critique l’auteur dans le premier paragraphe ?',
        choices: [
          'Une façon hypocrite de présenter les coupes',
          'Le coût des mathématiques',
          'Le choix des mathématiques comme première coupe',
          'Le salaire des enseignants',
        ],
        answer: 0,
        explanation: '« Personne n’ose dire que c’est inutile » : on préfère un mot plus élégant, « priorités ».',
      },
      {
        prompt: 'Pourquoi se méfie-t-il des études en faveur des arts ?',
        choices: [
          'Elles font dépendre les arts d’une autre matière',
          'Elles prouvent que la musique nuit aux mathématiques',
          'Elles coûtent trop cher',
          'Elles sont trop rares',
        ],
        answer: 0,
        explanation: '« Si l’on justifie la musique par les résultats en mathématiques, il suffira qu’une étude démontre le contraire pour la supprimer. »',
      },
      {
        prompt: 'Que représente l’atelier pour certains élèves ?',
        choices: ['Un lieu où ils réussissent', 'Un moment de repos', 'Une punition', 'Une préparation à l’examen'],
        answer: 0,
        explanation: '« L’atelier est la seule pièce de l’école où ils ne sont pas en échec. »',
      },
    ],
  },
  {
    id: 'r092',
    level: 'B2',
    title: 'Le village qui ne voulait plus de selfies',
    text:
      'Il y a dix ans, un photographe célèbre a publié une image de ce village de pêcheurs. ' +
      'Aujourd’hui, 400 000 visiteurs y passent chaque été, pour 600 habitants. ' +
      'Ils restent en moyenne quarante minutes : le temps de se garer, de prendre la même photo et de repartir.\n\n' +
      '« On dit que nous vivons du tourisme. Disons plutôt que nous vivons dedans », résume une résidente. ' +
      'Les loyers ont doublé, l’épicerie est devenue une boutique de souvenirs, et l’école ferme cet automne, faute d’enfants.\n\n' +
      'Le conseil municipal n’a pas voulu interdire l’accès. ' +
      'Il a choisi de décourager la visite éclair : stationnement cher la première heure, puis gratuit pour ceux qui dorment sur place. ' +
      'On espère moins de touristes, mais des touristes qui achètent du poisson, posent des questions et retiennent le nom du village. ' +
      'L’idée n’est pas de fermer la porte ; c’est de demander aux gens d’entrer pour vrai.',
    questions: [
      {
        prompt: 'Quel est le problème des visites actuelles ?',
        choices: [
          'Elles sont trop brèves pour profiter au village',
          'Elles ont lieu en hiver',
          'Elles coûtent trop cher aux touristes',
          'Elles sont trop rares',
        ],
        answer: 0,
        explanation: '« Ils restent en moyenne quarante minutes : le temps de se garer, de prendre la même photo et de repartir. »',
      },
      {
        prompt: 'Que veut dire la résidente ?',
        choices: [
          'Le tourisme envahit leur vie quotidienne',
          'Le tourisme les rend riches',
          'Le tourisme va disparaître',
          'Le village manque de visiteurs',
        ],
        answer: 0,
        explanation: '« Disons plutôt que nous vivons dedans ».',
      },
      {
        prompt: 'Quelle est la stratégie du conseil municipal ?',
        choices: [
          'Favoriser les visiteurs qui restent plus longtemps',
          'Interdire les photos',
          'Fermer le village l’été',
          'Augmenter le prix du stationnement pour ceux qui dorment',
        ],
        answer: 0,
        explanation: '« Stationnement cher la première heure, puis gratuit pour ceux qui dorment sur place. »',
      },
    ],
  },
  {
    id: 'r093',
    level: 'B2',
    title: 'Reculer devant la mer',
    text:
      'La fonte des glaces et la hausse du niveau de la mer cessent d’être des abstractions quand une maison tombe à l’eau. ' +
      'Sur la côte, une municipalité a perdu douze mètres de terrain en dix ans. On a d’abord construit un mur. ' +
      'Il a tenu quatre hivers et a déplacé le problème chez les voisins.\n\n' +
      'Le conseil a donc pris une décision douloureuse : déplacer la rue principale, l’église et quarante maisons. ' +
      'Des dédommagements sont prévus. Plusieurs familles refusent. ' +
      '« On ne rembourse pas une vue, ni un cimetière », dit un homme dont le grand-père a bâti la maison.\n\n' +
      'Les ingénieurs parlent de « recul stratégique », comme les militaires. ' +
      'L’expression choque, mais elle a le mérite de la franchise : contre la mer, il n’y a pas de victoire. ' +
      'Il y a seulement le choix entre partir de façon organisée, avec ses voisins, ou partir une nuit de tempête, chacun pour soi.',
    questions: [
      {
        prompt: 'Pourquoi le mur a-t-il été un échec ?',
        choices: [
          'Il n’a pas duré et a nui aux voisins',
          'Il a coûté trop peu',
          'Il a été détruit par les voisins après l’hiver',
          'Il n’a jamais été terminé',
        ],
        answer: 0,
        explanation: '« Il a tenu quatre hivers et a déplacé le problème chez les voisins. »',
      },
      {
        prompt: 'Pourquoi certaines familles refusent-elles de partir ?',
        choices: [
          'Leur attachement n’a pas de prix',
          'Elles ne croient pas au danger',
          'Elles trouvent la somme trop faible',
          'Elles viennent d’arriver',
        ],
        answer: 0,
        explanation: '« On ne rembourse pas une vue, ni un cimetière ».',
      },
      {
        prompt: 'Que pense l’auteur de l’expression « recul stratégique » ?',
        choices: ['Elle est dure, mais honnête', 'Elle est mensongère', 'Elle est trop optimiste', 'Elle est comique'],
        answer: 0,
        explanation: '« L’expression choque, mais elle a le mérite de la franchise ».',
      },
    ],
  },
  {
    id: 'r094',
    level: 'B2',
    title: 'Manger local, un réflexe à nuancer',
    text:
      'Acheter une tomate cultivée à dix kilomètres semble toujours préférable à une tomate venue de loin. ' +
      'Ce n’est pourtant pas si simple. ' +
      'En février, la tomate locale a poussé dans une serre chauffée ; selon la source d’énergie, son bilan peut être pire que celui d’une tomate transportée par bateau.\n\n' +
      'Ce qui pèse le plus, rappellent les agronomes, ce n’est pas la distance, c’est ce que l’on met dans l’assiette. ' +
      'Remplacer deux repas de bœuf par semaine par des légumineuses aurait davantage d’effet que d’acheter tout le reste au village voisin.\n\n' +
      'Faut-il bouder le marché ? Surtout pas ! ' +
      'Acheter un produit de saison à un producteur que l’on connaît, c’est faire vivre une région, préserver des terres et retrouver du goût. ' +
      'Ce sont d’excellentes raisons. Simplement, ne demandons pas à l’agriculture locale de sauver la planète à elle seule.',
    questions: [
      {
        prompt: 'Pourquoi l’auteur parle-t-il de la tomate de février ?',
        choices: [
          'Pour montrer que « local » n’est pas toujours plus écologique',
          'Pour recommander les serres',
          'Pour prouver que le transport par bateau est le plus polluant de tous',
          'Pour dire que les tomates sont chères',
        ],
        answer: 0,
        explanation: '« Son bilan peut être pire que celui d’une tomate transportée par bateau. »',
      },
      {
        prompt: 'Quel geste a le plus d’effet, selon les agronomes ?',
        choices: ['Manger moins de bœuf', 'Acheter au village voisin', 'Cultiver ses légumes', 'Refuser les produits importés'],
        answer: 0,
        explanation: '« Remplacer deux repas de bœuf par semaine par des légumineuses aurait davantage d’effet ».',
      },
      {
        prompt: 'Quelle est la conclusion de l’auteur ?',
        choices: [
          'Il faut acheter local, mais pour de bonnes raisons',
          'Il faut éviter les marchés',
          'L’agriculture locale est inutile',
          'Il faut toujours choisir le produit le moins éloigné',
        ],
        answer: 0,
        explanation: '« Ce sont d’excellentes raisons. » Mais l’agriculture locale ne sauvera pas la planète « à elle seule ».',
      },
    ],
  },
  {
    id: 'r095',
    level: 'B2',
    title: 'Le bonheur en solde',
    text:
      'Un manteau neuf procure un plaisir réel. Le problème est sa durée : au bout de quelques semaines, on ne le voit plus. ' +
      'Les psychologues appellent cela l’adaptation. ' +
      'La société de consommation repose entièrement sur ce petit mécanisme, puisqu’un client comblé serait un mauvais client.\n\n' +
      'Des travaux suggèrent toutefois que l’argent peut contribuer au bonheur, à condition de le dépenser autrement. ' +
      'Une sortie, un cours ou un repas entre amis laissent des souvenirs qui s’améliorent avec le temps ; un objet, lui, s’use. ' +
      'Mieux encore : dépenser pour quelqu’un d’autre rend plus heureux que dépenser pour soi, même quand la somme est minime.\n\n' +
      'Gardons-nous cependant de faire la morale à ceux qui comptent chaque dollar. ' +
      'Il est facile de mépriser les objets quand on ne manque de rien. ' +
      'En dessous d’un certain revenu, un lave-linge fait davantage pour le bonheur qu’un coucher de soleil.',
    questions: [
      {
        prompt: 'Que signifie « un client comblé serait un mauvais client » ?',
        choices: [
          'Le commerce a besoin de notre insatisfaction',
          'Les clients satisfaits se plaignent',
          'Les vendeurs sont malhonnêtes',
          'Il faut éviter les soldes',
        ],
        answer: 0,
        explanation: '« La société de consommation repose entièrement sur ce petit mécanisme ». Si le plaisir durait, on n’achèterait plus.',
      },
      {
        prompt: 'Quelle dépense rend plus heureux ?',
        choices: [
          'Celle que l’on fait pour les autres',
          'Celle qui coûte le plus cher',
          'Celle que l’on fait en solde',
          'Celle qui dure le plus longtemps',
        ],
        answer: 0,
        explanation: '« Dépenser pour quelqu’un d’autre rend plus heureux que dépenser pour soi, même quand la somme est minime. »',
      },
      {
        prompt: 'Pourquoi l’auteur parle-t-il du lave-linge ?',
        choices: [
          'Pour rappeler que certains objets sont essentiels aux plus pauvres',
          'Pour critiquer les appareils modernes',
          'Pour montrer que les objets s’usent plus vite que les souvenirs des gens',
          'Pour conseiller un achat',
        ],
        answer: 0,
        explanation: '« Il est facile de mépriser les objets quand on ne manque de rien. »',
      },
    ],
  },
  {
    id: 'r096',
    level: 'B2',
    title: 'Gratuit, vraiment ?',
    text:
      'Une lampe de poche sur votre téléphone n’a aucune raison de connaître votre position. ' +
      'Pourtant, bien des applications gratuites la demandent. ' +
      'Tout le monde a entendu la formule : si c’est gratuit, c’est vous le produit. ' +
      'Elle est devenue si banale qu’on ne l’écoute plus.\n\n« Je n’ai rien à cacher », répond-on. ' +
      'L’argument confond le secret et la vie privée. Vous fermez la porte des toilettes sans rien y faire d’illégal. ' +
      'De plus, une donnée isolée est anodine ; c’est leur assemblage qui parle. ' +
      'Des achats, un trajet hebdomadaire et une heure de coucher suffisent parfois à deviner une grossesse, une maladie ou une dépression.\n\n' +
      'Protéger ses données ne devrait pas exiger un diplôme en informatique. ' +
      'On ne demande pas au client d’inspecter les freins d’une voiture avant de l’acheter. ' +
      'C’est à la loi de rendre le produit sûr, et aux entreprises de prouver qu’il l’est.',
    questions: [
      {
        prompt: 'Pourquoi l’auteur parle-t-il de la porte des toilettes ?',
        choices: [
          'Pour montrer que la vie privée n’a rien de suspect',
          'Pour faire rire le lecteur',
          'Pour parler d’hygiène',
          'Pour montrer que les gens ont souvent quelque chose à cacher',
        ],
        answer: 0,
        explanation: '« L’argument confond le secret et la vie privée. »',
      },
      {
        prompt: 'Qu’est-ce qui rend les données dangereuses ?',
        choices: ['Le fait de les combiner', 'Leur prix', 'Leur quantité dans le téléphone', 'Leurs erreurs'],
        answer: 0,
        explanation: '« Une donnée isolée est anodine ; c’est leur assemblage qui parle. »',
      },
      {
        prompt: 'Qui doit agir en priorité, selon l’auteur ?',
        choices: ['La loi et les entreprises', 'Les utilisateurs', 'Les informaticiens', 'Les vendeurs de voitures'],
        answer: 0,
        explanation: '« C’est à la loi de rendre le produit sûr, et aux entreprises de prouver qu’il l’est. »',
      },
    ],
  },
  {
    id: 'r097',
    level: 'B2',
    title: 'Ceux qui soignent dans l’ombre',
    text:
      'Elle se lève à cinq heures pour laver sa mère, part travailler, revient, prépare les repas, trie les médicaments. ' +
      'Personne ne la paie, et elle ne se plaint pas. Au Canada, des millions de personnes aident ainsi un proche malade ou âgé. ' +
      'Sans elles, le système de santé s’effondrerait en quelques semaines.\n\nOn les appelle « proches aidants ». Le mot « aidant » ' +
      'est trompeur, car il suggère un coup de main. Il s’agit souvent d’un second emploi, sans salaire, sans congé et sans relève. ' +
      'Beaucoup finissent par s’épuiser, et tombent malades à leur tour.\n\n' +
      'Les crédits d’impôt existent, mais ils arrivent un an plus tard. ' +
      'Ce que demandent les principaux intéressés est plus concret : quelqu’un qui vienne le jeudi après-midi, pour pouvoir dormir, marcher, ou simplement ne s’occuper de personne. ' +
      'Le répit n’est pas un luxe ; c’est ce qui permet de continuer.',
    questions: [
      {
        prompt: 'Pourquoi le mot « aidant » est-il trompeur ?',
        choices: [
          'Il sous-estime l’ampleur du travail',
          'Il fait croire que ces personnes sont bien payées',
          'Il est réservé aux femmes',
          'Il est trop récent',
        ],
        answer: 0,
        explanation: '« Il suggère un coup de main », alors qu’« il s’agit souvent d’un second emploi, sans salaire, sans congé et sans relève ».',
      },
      {
        prompt: 'Quel reproche l’auteur fait-il aux crédits d’impôt ?',
        choices: ['Ils arrivent trop tard', 'Ils sont trop généreux', 'Ils sont réservés aux riches', 'Ils n’existent pas'],
        answer: 0,
        explanation: '« Les crédits d’impôt existent, mais ils arrivent un an plus tard. »',
      },
      {
        prompt: 'Que demandent surtout les proches aidants ?',
        choices: ['Du temps de repos', 'Une formation médicale', 'Un meilleur salaire', 'Des médicaments gratuits'],
        answer: 0,
        explanation: '« Le répit n’est pas un luxe ; c’est ce qui permet de continuer. » Le répit = une pause, du repos.',
      },
    ],
  },
  {
    id: 'r098',
    level: 'B2',
    title: 'Deux langues dans la tête',
    text:
      'On a longtemps déconseillé aux parents immigrants de parler leur langue à la maison : l’enfant allait tout mélanger, prendre du retard, échouer à l’école. ' +
      'Ces craintes ont fait taire bien des familles. Elles étaient infondées.\n\n' +
      'Oui, un enfant bilingue mélange parfois deux langues dans une même phrase. ' +
      'Ce n’est pas un signe de confusion, mais une ressource : il utilise le mot qui lui vient le plus vite. ' +
      'Son vocabulaire dans chaque langue peut être un peu plus réduit au départ, mais le total dépasse souvent celui de ses camarades. ' +
      'Le retard, quand il existe, disparaît avant l’adolescence.\n\nCe qui se perd, en revanche, ne se rattrape pas toujours. ' +
      'Des adultes racontent leur tristesse de ne pouvoir échanger que des sourires avec leur grand-mère. ' +
      'Transmettre une langue maternelle, ce n’est donc pas freiner l’intégration ; c’est éviter qu’elle se paie d’un silence.',
    questions: [
      {
        prompt: 'Que conseillait-on autrefois aux parents immigrants ?',
        choices: ['D’abandonner leur langue à la maison', 'D’enseigner deux langues', 'De retarder l’entrée à l’école', 'De parler lentement'],
        answer: 0,
        explanation: '« On a longtemps déconseillé aux parents immigrants de parler leur langue à la maison ».',
      },
      {
        prompt: 'Comment l’auteur explique-t-il le mélange des langues ?',
        choices: ['C’est une stratégie efficace', 'C’est un trouble du langage', 'C’est un manque d’éducation', 'C’est une habitude dangereuse'],
        answer: 0,
        explanation: '« Ce n’est pas un signe de confusion, mais une ressource : il utilise le mot qui lui vient le plus vite. »',
      },
      {
        prompt: 'Quel est le risque si la langue n’est pas transmise ?',
        choices: [
          'Une rupture avec une partie de la famille',
          'Un retard à l’école qui dure jusqu’à l’âge adulte',
          'Un accent plus fort',
          'Un vocabulaire trop riche',
        ],
        answer: 0,
        explanation: '« Des adultes racontent leur tristesse de ne pouvoir échanger que des sourires avec leur grand-mère. »',
      },
    ],
  },
  {
    id: 'r099',
    level: 'B2',
    title: 'Faire parler les chiffres',
    text:
      '« Huit dentistes sur dix recommandent ce produit. » Avant d’être impressionné, demandez-vous : combien de dentistes ? ' +
      'Choisis par qui ? Qui recommandaient quoi d’autre en même temps ? ' +
      'Une statistique n’est pas un fait brut ; c’est la réponse à une question, et tout dépend de la question.\n\n' +
      'Prenons un titre fréquent : tel aliment « double le risque » d’une maladie rare. ' +
      'Si ce risque passe d’une personne sur un million à deux, il a bel et bien doublé. Le journal n’a pas menti. ' +
      'Il a seulement omis de dire que le danger restait minuscule.\n\nFaut-il alors se méfier de tous les chiffres ? ' +
      'Ce serait tomber dans l’erreur inverse, et laisser le champ libre à ceux qui préfèrent les impressions aux preuves. ' +
      'Un sondage d’opinion bien mené nous renseigne mieux que dix chauffeurs de taxi. ' +
      'Il faut simplement lui poser, à lui aussi, quelques questions.',
    questions: [
      {
        prompt: 'Que reproche l’auteur à l’exemple des dentistes ?',
        choices: ['On ignore comment il a été obtenu', 'Les dentistes ont menti', 'Le produit est dangereux', 'Huit sur dix, c’est trop peu'],
        answer: 0,
        explanation: '« Une statistique n’est pas un fait brut ; c’est la réponse à une question ». Ici, on ne connaît pas la question.',
      },
      {
        prompt: 'Pourquoi le titre sur l’aliment est-il trompeur ?',
        choices: [
          'Il cache que le risque reste très faible',
          'Il donne un chiffre faux',
          'Il parle d’une maladie inexistante',
          'Il exagère le nombre de malades',
        ],
        answer: 0,
        explanation: '« Il a seulement omis de dire que le danger restait minuscule. »',
      },
      {
        prompt: 'Quelle attitude l’auteur recommande-t-il ?',
        choices: [
          'Utiliser les chiffres avec esprit critique',
          'Rejeter toutes les statistiques',
          'Croire les journaux',
          'Se fier d’abord à son impression et à son entourage',
        ],
        answer: 0,
        explanation: '« Il faut simplement lui poser, à lui aussi, quelques questions. »',
      },
    ],
  },
  {
    id: 'r100',
    level: 'B2',
    title: 'Quand les citoyens tiennent la bourse',
    text:
      'Chaque année, une ville confie deux millions de dollars à ses habitants. ' +
      'Tout citoyen de plus de douze ans peut proposer un projet, puis voter : une patinoire, des bancs, une cuisine collective. ' +
      'Le maire s’engage à réaliser les gagnants en moins de dix-huit mois.\n\n' +
      'Ses adversaires dénoncent un gadget : cette somme représente à peine un pour cent du budget. Ils n’ont pas tort. ' +
      'Ils font aussi remarquer que les participants sont souvent des gens instruits, qui ont le temps d’assister aux réunions.\n\n' +
      'La ville a réagi en déplaçant les assemblées dans les écoles, les lieux de culte et les laveries, avec garderie et interprètes. ' +
      'La participation a changé de visage. ' +
      'Mais le résultat le plus étonnant est ailleurs : ceux qui ont voté pour un banc commencent à demander des comptes sur les quatre-vingt-dix-neuf pour cent restants. ' +
      'C’est peut-être ce que les élus redoutaient, et c’est sûrement ce qu’il fallait espérer.',
    questions: [
      {
        prompt: 'Quelle critique l’auteur reconnaît-il comme fondée ?',
        choices: [
          'La somme en jeu est modeste',
          'Les projets ne sont jamais réalisés',
          'Les enfants ne peuvent pas voter',
          'Le maire choisit les gagnants',
        ],
        answer: 0,
        explanation: '« Cette somme représente à peine un pour cent du budget. Ils n’ont pas tort. »',
      },
      {
        prompt: 'Comment la ville a-t-elle élargi la participation ?',
        choices: [
          'En se rapprochant des gens et en les aidant à venir',
          'En invitant surtout les gens instruits aux réunions',
          'En rendant le vote obligatoire',
          'En organisant tout par Internet',
        ],
        answer: 0,
        explanation: '« La ville a réagi en déplaçant les assemblées dans les écoles, les lieux de culte et les laveries, avec garderie et interprètes. »',
      },
      {
        prompt: 'Quel est l’effet le plus important, selon l’auteur ?',
        choices: [
          'Les habitants s’intéressent à tout le budget',
          'La ville a plus de patinoires, de bancs et de cuisines',
          'Les élus gagnent plus facilement',
          'Les impôts ont baissé',
        ],
        answer: 0,
        explanation: '« Ceux qui ont voté pour un banc commencent à demander des comptes sur les quatre-vingt-dix-neuf pour cent restants. »',
      },
    ],
  },
];
