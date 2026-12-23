import type { ComprehensionItem } from '../comprehension.ts';

// B2 listening: interviews, debates, reports and commentary, 85 to 115 words. Heard once at normal speed, like
// the TCF. Questions ask for opinions, nuances and reasons, so the speaker's connectors are the key.
export const LISTENING_B2: ComprehensionItem[] = [
  {
    id: 'l034',
    level: 'B2',
    title: 'Faut-il interdire les voitures au centre-ville ?',
    text:
      'Animateur : La ville veut fermer le centre aux voitures. Vous êtes commerçante : cela vous inquiète ? ' +
      'Commerçante : Au départ, j’étais franchement contre. Je craignais de perdre mes clients de la banlieue. ' +
      'Puis nous avons fait un essai pendant l’été, et mes ventes ont augmenté de dix pour cent. Les gens flânent, ils prennent leur temps. ' +
      'Animateur : Donc, vous êtes convaincue ? ' +
      'Commerçante : À moitié. L’été, c’est une chose ; l’hiver, c’en est une autre. ' +
      'Si la ville n’améliore pas d’abord les transports en commun, je crains que le projet ne tourne mal.',
    questions: [
      {
        prompt: 'Comment l’opinion de la commerçante a-t-elle évolué ?',
        choices: ['Elle était contre et elle est maintenant plus favorable', 'Elle était favorable et elle est maintenant contre', 'Elle a toujours été favorable', 'Elle n’a jamais changé d’avis'],
        answer: 0,
        explanation: '« Au départ, j’étais franchement contre », puis elle se dit convaincue « à moitié » : plus favorable, avec des réserves.',
      },
      {
        prompt: 'Quelle condition pose-t-elle ?',
        choices: ['Une baisse des taxes', 'De meilleurs transports en commun', 'Un nouvel essai en été', 'Des stationnements gratuits'],
        answer: 1,
        explanation: '« Si la ville n’améliore pas d’abord les transports en commun, je crains que le projet ne tourne mal. »',
      },
    ],
  },
  {
    id: 'l035',
    level: 'B2',
    title: 'Reconnaissance des diplômes étrangers',
    text:
      'Selon un rapport publié hier, près d’un immigrant diplômé sur trois occupe un emploi pour lequel il est surqualifié. ' +
      'Les auteurs pointent du doigt la lenteur des ordres professionnels, dont les démarches peuvent durer plus de deux ans. ' +
      'Plusieurs provinces ont pourtant promis de réduire ces délais. ' +
      'Le rapport souligne aussi un aspect moins connu : beaucoup de candidats abandonnent, non pas parce qu’ils échouent aux examens, ' +
      'mais parce que le processus coûte trop cher. Il recommande donc la création de prêts sans intérêt.',
    questions: [
      {
        prompt: 'Pourquoi beaucoup de candidats abandonnent-ils ?',
        choices: ['Ils échouent aux examens', 'Le processus est trop coûteux', 'Ils changent de profession', 'Ils retournent dans leur pays'],
        answer: 1,
        explanation: '« Non pas parce qu’ils échouent aux examens, mais parce que le processus coûte trop cher. » La structure « non pas… mais » donne la vraie raison.',
      },
      {
        prompt: 'Que propose le rapport ?',
        choices: ['Supprimer les ordres professionnels', 'Simplifier les examens', 'Offrir une aide financière', 'Limiter le nombre de candidats'],
        answer: 2,
        explanation: '« La création de prêts sans intérêt » est une aide financière.',
      },
    ],
  },
  {
    id: 'l036',
    level: 'B2',
    title: 'L’intelligence artificielle à l’école',
    text:
      'Animatrice : Vos élèves utilisent l’intelligence artificielle pour leurs devoirs. Faut-il l’interdire ? ' +
      'Enseignant : Ce serait illusoire. Ils l’utiliseront de toute façon, autant leur apprendre à le faire intelligemment. ' +
      'Dans ma classe, je leur demande de corriger un texte produit par la machine. Ils y trouvent des erreurs et, croyez-moi, ils adorent ça ! ' +
      'Animatrice : Vous n’y voyez aucun danger ? ' +
      'Enseignant : Si, bien sûr. Le risque, ce n’est pas la tricherie, c’est la paresse intellectuelle. ' +
      'Voilà pourquoi je continue à faire écrire mes élèves à la main, en classe, chaque semaine.',
    questions: [
      {
        prompt: 'Que pense l’enseignant d’une interdiction ?',
        choices: ['Elle serait inutile', 'Elle est urgente', 'Elle existe déjà', 'Elle plairait aux élèves'],
        answer: 0,
        explanation: '« Ce serait illusoire » : cela ne marcherait pas, puisque les élèves « l’utiliseront de toute façon ».',
      },
      {
        prompt: 'Quel est, selon lui, le vrai danger ?',
        choices: ['La tricherie aux examens', 'Le coût des outils', 'Que les élèves ne fassent plus d’effort pour réfléchir', 'Que les enseignants perdent leur emploi'],
        answer: 2,
        explanation: '« Ce n’est pas la tricherie, c’est la paresse intellectuelle » : ne plus faire l’effort de penser.',
      },
    ],
  },
  {
    id: 'l037',
    level: 'B2',
    title: 'Vivre en colocation après 60 ans',
    text:
      'Longtemps réservée aux étudiants, la colocation séduit désormais les retraités. ' +
      'Diane, soixante-huit ans, partage une grande maison avec trois amies depuis deux ans. ' +
      '« On croit souvent que c’est pour économiser. C’est vrai, mais ce n’est pas l’essentiel. Après mon divorce, le plus dur, c’était le silence », raconte-t-elle. ' +
      'La formule exige néanmoins une bonne organisation : un contrat clair, des règles pour le ménage et surtout le droit de fermer sa porte. ' +
      'Les spécialistes y voient une solution prometteuse, à mi-chemin entre l’isolement et la résidence pour personnes âgées.',
    questions: [
      {
        prompt: 'Quelle est la principale motivation de Diane ?',
        choices: ['Réduire ses dépenses', 'Ne plus être seule', 'Aider ses amies', 'Quitter une résidence'],
        answer: 1,
        explanation: 'Économiser « n’est pas l’essentiel » ; « le plus dur, c’était le silence » : elle souffrait de la solitude.',
      },
      {
        prompt: 'Qu’est-ce qui est particulièrement important pour que cela fonctionne ?',
        choices: ['Partager tous les repas', 'Avoir le même âge', 'Respecter la vie privée de chacun', 'Embaucher une femme de ménage'],
        answer: 2,
        explanation: '« Et surtout le droit de fermer sa porte » : pouvoir être tranquille chez soi.',
      },
    ],
  },
  {
    id: 'l038',
    level: 'B2',
    title: 'Le gaspillage alimentaire',
    text:
      'Experte : On accuse souvent les supermarchés, mais près de la moitié du gaspillage alimentaire se produit chez nous, dans nos cuisines. ' +
      'Animateur : Parce qu’on achète trop ? ' +
      'Experte : En partie. Il y a aussi une confusion autour des dates. « Meilleur avant » ne veut pas dire « dangereux après ». ' +
      'Un yogourt se mange très bien une semaine plus tard. ' +
      'Animateur : Que faire, concrètement ? ' +
      'Experte : Inutile de culpabiliser les gens. Mieux vaut leur donner des outils simples : planifier trois repas, pas sept, et cuisiner les restes le jeudi. ' +
      'Ce sont les petites habitudes qui durent.',
    questions: [
      {
        prompt: 'D’après l’experte, où se produit une grande partie du gaspillage ?',
        choices: ['Dans les supermarchés', 'Dans les restaurants', 'À la maison', 'Pendant le transport'],
        answer: 2,
        explanation: '« Près de la moitié du gaspillage alimentaire se produit chez nous, dans nos cuisines. »',
      },
      {
        prompt: 'Quelle approche recommande-t-elle ?',
        choices: ['Punir ceux qui gaspillent', 'Encourager des gestes simples', 'Supprimer toutes les dates', 'Planifier tous les repas de la semaine'],
        answer: 1,
        explanation: '« Inutile de culpabiliser les gens. Mieux vaut leur donner des outils simples. » Elle conseille de planifier trois repas, « pas sept ».',
      },
    ],
  },
  {
    id: 'l039',
    level: 'B2',
    title: 'Quitter la ville pour la campagne',
    text:
      'Journaliste : Il y a trois ans, vous avez quitté Montréal pour un village de huit cents habitants. Des regrets ? ' +
      'Homme : Aucun, même si j’avais une image un peu romantique de la campagne. ' +
      'Je m’imaginais jardiner tous les jours ; en réalité, je passe mes hivers à déneiger ! ' +
      'Journaliste : Et sur le plan professionnel ? ' +
      'Homme : Sans le télétravail, rien n’aurait été possible. La vraie surprise, c’est la vie sociale. ' +
      'En ville, je ne connaissais pas mes voisins. Ici, si ma voiture tombe en panne, trois personnes s’arrêtent. ' +
      'Cela dit, il faut accepter que tout le monde sache tout sur vous.',
    questions: [
      {
        prompt: 'Qu’est-ce qui a surpris cet homme ?',
        choices: ['Le prix des maisons', 'La solidarité des habitants', 'Le manque de travail', 'La beauté du jardin'],
        answer: 1,
        explanation: '« La vraie surprise, c’est la vie sociale » : si sa voiture tombe en panne, « trois personnes s’arrêtent ».',
      },
      {
        prompt: 'Quel inconvénient mentionne-t-il ?',
        choices: ['L’isolement', 'La mauvaise connexion Internet', 'Le manque de vie privée', 'L’ennui en hiver'],
        answer: 2,
        explanation: '« Il faut accepter que tout le monde sache tout sur vous. » « Cela dit » annonce une réserve.',
      },
    ],
  },
  {
    id: 'l040',
    level: 'B2',
    title: 'Chronique : le bruit au bureau',
    text:
      'On nous avait promis que les bureaux ouverts favoriseraient la collaboration. Or, plusieurs études montrent exactement l’inverse : ' +
      'quand on supprime les murs, les employés se parlent moins et s’écrivent davantage. Pourquoi ? Parce que chacun cherche à se protéger. ' +
      'On met ses écouteurs, on évite les regards. Certaines entreprises font donc marche arrière et réinstallent des pièces fermées. ' +
      'Je ne plaide pas pour un retour aux petits bureaux gris de nos parents. ' +
      'Mais avant de décider de l’aménagement, on pourrait peut-être demander leur avis à ceux qui y travaillent.',
    questions: [
      {
        prompt: 'Quel est l’effet réel des bureaux ouverts, selon les études ?',
        choices: ['Les employés collaborent mieux', 'Les employés communiquent moins de vive voix', 'Les employés arrivent plus tôt', 'Les employés sont moins fatigués'],
        answer: 1,
        explanation: '« Les employés se parlent moins et s’écrivent davantage. » « Or » introduit la contradiction avec la promesse.',
      },
      {
        prompt: 'Que souhaite la personne qui parle ?',
        choices: ['Revenir aux bureaux individuels', 'Généraliser le télétravail', 'Consulter les employés', 'Interdire les écouteurs'],
        answer: 2,
        explanation: '« On pourrait peut-être demander leur avis à ceux qui y travaillent. » Elle ne veut pas d’un retour aux petits bureaux.',
      },
    ],
  },
  {
    id: 'l041',
    level: 'B2',
    title: 'Apprendre une langue à l’âge adulte',
    text:
      'Animatrice : On entend souvent qu’après trente ans, il est trop tard pour apprendre une langue. ' +
      'Chercheuse : C’est un mythe tenace. Les enfants ont un avantage pour l’accent, je vous l’accorde. ' +
      'En revanche, les adultes progressent plus vite au début, car ils comprennent les règles et savent organiser leur apprentissage. ' +
      'Animatrice : Alors, pourquoi tant de gens abandonnent-ils ? ' +
      'Chercheuse : Ils étudient beaucoup une semaine, puis plus rien. Vingt minutes par jour valent mieux que trois heures le dimanche. ' +
      'Et il faut accepter de parler avant de se sentir prêt, sans quoi on ne l’est jamais.',
    questions: [
      {
        prompt: 'Quel avantage la chercheuse reconnaît-elle aux enfants ?',
        choices: ['La prononciation', 'La mémoire', 'La motivation', 'La grammaire'],
        answer: 0,
        explanation: '« Les enfants ont un avantage pour l’accent, je vous l’accorde » : elle admet ce point seulement.',
      },
      {
        prompt: 'Que conseille-t-elle ?',
        choices: ['Attendre d’être prêt avant de parler', 'Étudier longtemps la fin de semaine', 'Travailler un peu chaque jour', 'Commencer par l’accent'],
        answer: 2,
        explanation: '« Vingt minutes par jour valent mieux que trois heures le dimanche. »',
      },
    ],
  },
  {
    id: 'l042',
    level: 'B2',
    title: 'Pénurie de médecins de famille',
    text:
      'Dans cette région, un habitant sur quatre n’a pas de médecin de famille. Pour y remédier, le gouvernement mise sur les infirmières praticiennes, ' +
      'qui peuvent désormais poser certains diagnostics et prescrire des médicaments. ' +
      'La mesure est bien accueillie par les patients, dont le temps d’attente a diminué de moitié. ' +
      'Du côté des médecins, l’enthousiasme est plus mesuré : ils ne s’opposent pas au principe, mais réclament une formation plus longue. ' +
      'Le ministre a reconnu que cette solution ne réglerait pas tout, sans pour autant annoncer d’autres mesures.',
    questions: [
      {
        prompt: 'Quelle est la position des médecins ?',
        choices: ['Ils refusent la mesure', 'Ils l’acceptent avec des réserves', 'Ils la trouvent parfaite', 'Ils ne se sont pas exprimés'],
        answer: 1,
        explanation: '« Ils ne s’opposent pas au principe, mais réclament une formation plus longue » : un accord avec des réserves.',
      },
      {
        prompt: 'Quel effet la mesure a-t-elle déjà eu ?',
        choices: ['Les patients attendent moins', 'Les médecins sont plus nombreux', 'Les médicaments coûtent moins cher', 'Les infirmières sont mieux payées'],
        answer: 0,
        explanation: '« Le temps d’attente a diminué de moitié. »',
      },
    ],
  },
  {
    id: 'l043',
    level: 'B2',
    title: 'Le tourisme de masse',
    text:
      'Animateur : Votre île reçoit deux millions de visiteurs par an pour vingt mille habitants. Est-ce encore supportable ? ' +
      'Mairesse : Pour l’économie, le tourisme reste indispensable, et je ne laisserai personne dire le contraire. ' +
      'Toutefois, nos jeunes n’arrivent plus à se loger, car les appartements sont loués à la semaine. ' +
      'Animateur : Vous allez donc limiter les visiteurs ? ' +
      'Mairesse : Nous préférons agir sur la durée. Une taxe sera imposée à ceux qui viennent quelques heures seulement, ' +
      'tandis que les séjours d’une semaine en seront exemptés. Moins de monde à la fois, mais des gens qui restent.',
    questions: [
      {
        prompt: 'Quel problème touche les jeunes de l’île ?',
        choices: ['Le chômage', 'Le manque de logements', 'Le bruit', 'La hausse des taxes'],
        answer: 1,
        explanation: '« Nos jeunes n’arrivent plus à se loger, car les appartements sont loués à la semaine. »',
      },
      {
        prompt: 'Qui devra payer la taxe ?',
        choices: ['Tous les touristes', 'Les propriétaires', 'Les visiteurs qui restent une semaine', 'Les visiteurs de passage'],
        answer: 3,
        explanation: 'La taxe vise « ceux qui viennent quelques heures seulement » ; les longs séjours « en seront exemptés » (ne la paieront pas).',
      },
    ],
  },
];
