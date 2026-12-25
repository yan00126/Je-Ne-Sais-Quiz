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
  {
    id: 'l076',
    level: 'B2',
    title: 'La santé mentale au travail',
    text:
      'Animateur : On parle de plus en plus de santé mentale au travail. Est-ce une mode ? ' +
      'Psychologue : Non, c’est plutôt un tabou qui tombe. ' +
      'Il y a vingt ans, un employé épuisé prenait un congé de maladie en parlant de son dos. Aujourd’hui, il ose dire la vérité. ' +
      'Animateur : Les entreprises ont-elles vraiment changé ? ' +
      'Psychologue : Certaines offrent un cours de yoga le midi, et elles pensent avoir réglé la question. ' +
      'Or, on ne soigne pas une surcharge de travail avec des étirements ! ' +
      'Ce qui protège les gens, c’est une charge raisonnable et un supérieur qui les écoute.',
    questions: [
      {
        prompt: 'Selon la psychologue, qu’est-ce qui a changé en vingt ans ?',
        choices: [
          'Les employés parlent plus ouvertement',
          'Les employés sont plus souvent malades',
          'Le travail est devenu plus facile',
          'Les congés sont plus longs',
        ],
        answer: 0,
        explanation: '« C’est plutôt un tabou qui tombe » : on ose maintenant dire la vérité, alors qu’avant on parlait de son dos.',
      },
      {
        prompt: 'Que pense-t-elle des cours de yoga offerts au travail ?',
        choices: [
          'Ils ne règlent pas la vraie cause',
          'Ils devraient être obligatoires',
          'Ils remplacent très bien un congé de maladie',
          'Ils soignent bien le dos',
        ],
        answer: 0,
        explanation: '« Or, on ne soigne pas une surcharge de travail avec des étirements ! » « Or » introduit ici une objection.',
      },
    ],
  },
  {
    id: 'l077',
    level: 'B2',
    title: 'Reconnaître une fausse nouvelle',
    text:
      'Animatrice : Vous formez des élèves à repérer une fausse nouvelle. Par où commencez-vous ? Formateur : Par leurs émotions. ' +
      'Un message qui met en colère se partage avant même d’être lu. Je leur apprends donc à attendre dix secondes. ' +
      'Animatrice : Ensuite, ils vérifient la source ? ' +
      'Formateur : Oui, mais attention : un site d’apparence sérieuse n’est pas forcément fiable. ' +
      'Il vaut mieux chercher si d’autres médias rapportent la même chose. Animatrice : Et les adultes ? ' +
      'Formateur : Ah, ce sont eux qui m’inquiètent ! ' +
      'Les jeunes se savent influençables ; leurs parents, eux, sont persuadés de ne jamais se tromper.',
    questions: [
      {
        prompt: 'Quel est le premier réflexe enseigné aux élèves ?',
        choices: [
          'Prendre le temps avant de réagir',
          'Vérifier la date du message',
          'Quitter les réseaux sociaux',
          'Demander à ses parents si la source est fiable',
        ],
        answer: 0,
        explanation: '« Je leur apprends donc à attendre dix secondes », parce que l’émotion pousse à partager trop vite.',
      },
      {
        prompt: 'Pourquoi les adultes l’inquiètent-ils davantage ?',
        choices: [
          'Ils se croient à l’abri de l’erreur',
          'Ils utilisent mal l’ordinateur',
          'Ils lisent moins les journaux',
          'Ils partagent plus de photos',
        ],
        answer: 0,
        explanation: '« Leurs parents, eux, sont persuadés de ne jamais se tromper. »',
      },
    ],
  },
  {
    id: 'l078',
    level: 'B2',
    title: 'Des emballages à la caisse',
    text:
      'Journaliste : Votre épicerie vend presque tout sans emballage. Est-ce rentable ? ' +
      'Épicière : Ça l’est devenu, mais la première année a été rude. ' +
      'Les clients oubliaient leurs contenants et repartaient les mains vides. Journaliste : Qu’avez-vous fait ? ' +
      'Épicière : Nous avons cessé de leur faire la morale. ' +
      'Au lieu de parler de la planète, on leur prête un bocal réutilisable contre deux dollars. ' +
      'Ils le rapportent, on leur rend l’argent. Journaliste : Et cela a suffi ? Épicière : Oui, parce que c’est simple. ' +
      'Les gens ne refusent pas de changer, ils refusent que ce soit compliqué.',
    questions: [
      {
        prompt: 'Pourquoi la première année a-t-elle été difficile ?',
        choices: [
          'Les clients venaient sans contenant',
          'Les produits étaient trop chers',
          'Les fournisseurs refusaient de livrer',
          'Le magasin était mal situé',
        ],
        answer: 0,
        explanation: '« Les clients oubliaient leurs contenants et repartaient les mains vides. »',
      },
      {
        prompt: 'Quelle leçon l’épicière tire-t-elle de son expérience ?',
        choices: [
          'Il faut rendre le changement facile',
          'Il faut culpabiliser les clients',
          'Il faut baisser les prix',
          'Il faut interdire le plastique',
        ],
        answer: 0,
        explanation: '« Les gens ne refusent pas de changer, ils refusent que ce soit compliqué. »',
      },
    ],
  },
  {
    id: 'l079',
    level: 'B2',
    title: 'Changer de métier à cinquante ans',
    text:
      'Animatrice : À cinquante ans, vous avez quitté une belle carrière dans les assurances pour devenir boulanger. ' +
      'Un coup de tête ? Boulanger : Pas du tout ! J’y pensais depuis dix ans. ' +
      'J’ai suivi des cours du soir pendant deux ans avant de démissionner. Animatrice : Vos proches vous ont encouragé ? ' +
      'Boulanger : Ma femme, oui. Mes collègues, eux, me trouvaient fou. Trois d’entre eux m’ont pourtant demandé conseil depuis. ' +
      'Animatrice : Regrettez-vous quelque chose ? Boulanger : Mon salaire, parfois, quand arrive une grosse facture. ' +
      'Mais je ne regarde plus l’heure en travaillant, et ça, ça n’a pas de prix.',
    questions: [
      {
        prompt: 'Comment a-t-il préparé son changement de métier ?',
        choices: [
          'Par une longue formation en parallèle de son emploi',
          'En économisant pendant dix ans avant de tout quitter',
          'En achetant une boulangerie',
          'Il a tout quitté du jour au lendemain',
        ],
        answer: 0,
        explanation: '« J’ai suivi des cours du soir pendant deux ans avant de démissionner. » Ce n’était donc pas « un coup de tête ».',
      },
      {
        prompt: 'Que laisse entendre le comportement de ses collègues ?',
        choices: ['Ils envient maintenant son choix', 'Ils se moquent toujours de lui', 'Ils ont tous démissionné', 'Ils ne lui parlent plus'],
        answer: 0,
        explanation: '« Trois d’entre eux m’ont pourtant demandé conseil depuis. » Ils le trouvaient fou, mais l’idée les attire.',
      },
    ],
  },
  {
    id: 'l080',
    level: 'B2',
    title: 'D’abord un toit',
    text:
      'Animateur : Votre organisme donne un logement aux personnes sans-abri avant même de leur demander d’arrêter de boire. ' +
      'Cela choque certains. Directrice : Je les comprends, mais l’ancienne méthode échouait. ' +
      'On exigeait des gens qu’ils règlent tous leurs problèmes dans la rue pour mériter un toit. Qui en serait capable ? ' +
      'Animateur : Et avec votre approche ? Directrice : Quatre personnes sur cinq sont toujours logées après deux ans. ' +
      'Une fois la porte fermée à clé, on dort, on mange, et on peut enfin penser à se soigner. Animateur : Cela coûte cher ? ' +
      'Directrice : Moins que des nuits répétées aux urgences.',
    questions: [
      {
        prompt: 'Que reproche-t-elle à l’ancienne méthode ?',
        choices: [
          'Elle posait des conditions impossibles à remplir',
          'Elle coûtait trop peu',
          'Elle aidait trop de personnes',
          'Elle forçait les gens à travailler pour payer leur loyer',
        ],
        answer: 0,
        explanation: '« On exigeait des gens qu’ils règlent tous leurs problèmes dans la rue pour mériter un toit. Qui en serait capable ? »',
      },
      {
        prompt: 'Que répond-elle à la question du coût ?',
        choices: ['Ne rien faire coûte plus cher', 'Le coût n’a pas d’importance', 'Les locataires remboursent tout', 'L’hôpital finance le projet'],
        answer: 0,
        explanation: '« Moins que des nuits répétées aux urgences. »',
      },
    ],
  },
  {
    id: 'l081',
    level: 'B2',
    title: 'Une piste cyclable qui divise',
    text:
      'Le conseil municipal a tranché hier soir : la piste cyclable de l’avenue du Parc sera maintenue toute l’année. ' +
      'La décision n’a pas fait l’unanimité. ' +
      'Plusieurs commerçants soutiennent que la perte de quarante stationnements fait fuir leur clientèle. ' +
      'Une étude commandée par la ville dit pourtant l’inverse : les cyclistes dépensent moins à chaque visite, mais ils viennent plus souvent. ' +
      'La mairesse a tout de même fait un pas vers les mécontents. ' +
      'Dix places réservées à la livraison seront ajoutées, et les effets sur les ventes feront l’objet d’un nouveau bilan dans un an.',
    questions: [
      {
        prompt: 'Que montre l’étude de la ville ?',
        choices: [
          'Les cyclistes sont des clients plus réguliers',
          'Les cyclistes dépensent davantage à chaque visite',
          'Les commerces ont perdu la moitié de leurs clients',
          'Les cyclistes dépensent davantage que les automobilistes',
        ],
        answer: 0,
        explanation: '« Les cyclistes dépensent moins à chaque visite, mais ils viennent plus souvent. »',
      },
      {
        prompt: 'Comment la mairesse a-t-elle réagi aux critiques ?',
        choices: ['Elle a fait une concession', 'Elle a annulé le projet', 'Elle les a ignorées', 'Elle a fermé la piste l’hiver'],
        answer: 0,
        explanation: '« La mairesse a tout de même fait un pas vers les mécontents. » Faire un pas vers quelqu’un = faire une concession.',
      },
    ],
  },
  {
    id: 'l082',
    level: 'B2',
    title: 'Vivre en français dans l’Ouest',
    text:
      'Animatrice : Vous dirigez une école francophone en Alberta. Qui sont vos élèves ? ' +
      'Directeur : Ils viennent de familles établies ici depuis un siècle, mais aussi du Cameroun, du Maroc ou d’Haïti. ' +
      'C’est cette rencontre qui nous fait vivre. Animatrice : Craignez-vous que le français disparaisse ? ' +
      'Directeur : À la récréation, l’anglais gagne, je ne vais pas vous mentir. ' +
      'Mais une langue ne survit pas parce qu’on l’impose. ' +
      'Elle survit quand on peut rire, tomber amoureux et se disputer dans cette langue. ' +
      'Voilà pourquoi nous misons autant sur le théâtre et le sport que sur la grammaire.',
    questions: [
      {
        prompt: 'Comment le directeur voit-il la diversité de ses élèves ?',
        choices: [
          'Comme une chance pour l’école',
          'Comme une source de conflits',
          'Comme un obstacle à l’apprentissage',
          'Comme un phénomène passager',
        ],
        answer: 0,
        explanation: '« C’est cette rencontre qui nous fait vivre. »',
      },
      {
        prompt: 'Selon lui, à quelle condition une langue survit-elle ?',
        choices: [
          'Si elle sert dans la vie de tous les jours',
          'Si la loi la rend obligatoire',
          'Si la grammaire est bien enseignée',
          'Si les élèves sont punis quand ils parlent anglais',
        ],
        answer: 0,
        explanation: '« Elle survit quand on peut rire, tomber amoureux et se disputer dans cette langue. »',
      },
    ],
  },
  {
    id: 'l083',
    level: 'B2',
    title: 'La ville sous la canicule',
    text:
      'Animateur : Pendant une canicule, tous les quartiers ne souffrent pas de la même façon ? Chercheuse : Loin de là. ' +
      'Nous avons mesuré jusqu’à dix degrés d’écart entre une rue bordée d’arbres et un quartier d’asphalte. ' +
      'Animateur : La solution, c’est la climatisation ? ' +
      'Chercheuse : À court terme, elle sauve des vies, surtout quand une personne âgée vit seule. ' +
      'Mais elle rejette de la chaleur dehors et aggrave donc le problème des voisins. Animateur : Alors, que faire ? ' +
      'Chercheuse : Planter, tout simplement, et commencer par les quartiers pauvres. ' +
      'Ce sont eux qui ont le moins d’arbres, ce n’est pas un hasard.',
    questions: [
      {
        prompt: 'Quel est le défaut de la climatisation, selon elle ?',
        choices: [
          'Elle réchauffe l’extérieur',
          'Elle est dangereuse pour une personne âgée vivant seule',
          'Elle fait trop de bruit',
          'Elle ne fonctionne pas la nuit',
        ],
        answer: 0,
        explanation: '« Mais elle rejette de la chaleur dehors et aggrave donc le problème des voisins. »',
      },
      {
        prompt: 'Que sous-entend la chercheuse dans sa dernière phrase ?',
        choices: [
          'Le manque d’arbres est lié aux inégalités',
          'Les quartiers pauvres refusent les arbres',
          'Les arbres poussent mal en ville',
          'La répartition des arbres est naturelle',
        ],
        answer: 0,
        explanation: '« Ce sont eux qui ont le moins d’arbres, ce n’est pas un hasard. »',
      },
    ],
  },
  {
    id: 'l084',
    level: 'B2',
    title: 'Raccrocher après avoir décroché',
    text:
      'Animatrice : Vous avez quitté l’école à seize ans, et vous y enseignez aujourd’hui. Que s’est-il passé ? ' +
      'Enseignant : On m’a cru paresseux. En réalité, je travaillais trente heures par semaine pour aider ma mère. ' +
      'Personne ne m’a posé la question. Animatrice : Qu’est-ce qui vous a fait revenir ? Enseignant : Une voisine retraitée. ' +
      'Elle ne m’a fait aucun discours. Elle m’a seulement dit qu’elle avait gardé une chaise libre à sa table, le mardi soir. ' +
      'Animatrice : Et avec vos élèves ? Enseignant : Quand un adolescent est absent, je ne demande pas où il était. ' +
      'Je demande si ça va.',
    questions: [
      {
        prompt: 'Pourquoi avait-il quitté l’école ?',
        choices: ['Pour des raisons familiales', 'Par manque d’intérêt', 'À cause d’une maladie', 'Parce qu’il avait échoué'],
        answer: 0,
        explanation: '« Je travaillais trente heures par semaine pour aider ma mère. »',
      },
      {
        prompt: 'Qu’a-t-il appris de son histoire ?',
        choices: [
          'L’écoute compte plus que les reproches',
          'Il faut toujours demander où était l’élève',
          'Les études sont trop longues',
          'Il ne faut pas travailler jeune',
        ],
        answer: 0,
        explanation: '« Quand un adolescent est absent, je ne demande pas où il était. Je demande si ça va. »',
      },
    ],
  },
  {
    id: 'l085',
    level: 'B2',
    title: 'Influenceuse et honnête ?',
    text:
      'Animateur : Vous êtes suivie par deux cent mille personnes. Peut-on être influenceuse et honnête ? ' +
      'Influenceuse : On peut, mais cela coûte. J’ai refusé une marque de thé qui promettait de faire maigrir en une semaine. ' +
      'C’était l’équivalent de trois mois de loyer. Animateur : Pourquoi avoir dit non ? ' +
      'Influenceuse : Parce qu’une abonnée de quinze ans m’avait écrit la veille au sujet de son poids. ' +
      'Animateur : La loi est-elle assez sévère ? Influenceuse : La loi existe : il faut signaler toute publicité. ' +
      'Le problème, c’est que presque personne ne contrôle, et que tout le monde le sait.',
    questions: [
      {
        prompt: 'Pourquoi a-t-elle refusé le contrat ?',
        choices: [
          'Elle pensait à l’effet sur les jeunes',
          'Il payait moins que trois mois de loyer',
          'La marque était inconnue',
          'Elle n’aimait pas le thé',
        ],
        answer: 0,
        explanation: '« Parce qu’une abonnée de quinze ans m’avait écrit la veille au sujet de son poids. » Le contrat était pourtant bien payé.',
      },
      {
        prompt: 'Que pense-t-elle de la loi ?',
        choices: ['Elle n’est pas vraiment appliquée', 'Elle est trop sévère', 'Elle n’existe pas encore', 'Elle ne concerne pas les influenceurs'],
        answer: 0,
        explanation: '« Le problème, c’est que presque personne ne contrôle, et que tout le monde le sait. »',
      },
    ],
  },
  {
    id: 'l086',
    level: 'B2',
    title: 'Travailleur autonome : la liberté ?',
    text:
      'Chronique économique. Devenir travailleur autonome fait rêver : pas de patron, pas d’horaire imposé. ' +
      'La réalité est plus nuancée. ' +
      'D’abord, le revenu varie énormément d’un mois à l’autre, ce qui complique la moindre demande de prêt. ' +
      'Ensuite, un congé n’est jamais payé, et l’assurance-emploi ne s’applique pas de la même manière. ' +
      'Pourtant, huit personnes sur dix disent qu’elles ne reviendraient pas en arrière. Faut-il s’en étonner ? Pas vraiment. ' +
      'Ce qu’elles défendent, ce n’est pas le confort, c’est le droit d’organiser leur propre vie. ' +
      'Encore faut-il avoir quelques économies avant de se lancer.',
    questions: [
      {
        prompt: 'Quel inconvénient la chronique mentionne-t-elle ?',
        choices: ['L’instabilité du revenu', 'La solitude', 'Le manque de clients', 'La longueur des trajets'],
        answer: 0,
        explanation: '« Le revenu varie énormément d’un mois à l’autre ».',
      },
      {
        prompt: 'Pourquoi ces travailleurs ne veulent-ils pas redevenir salariés ?',
        choices: ['Ils tiennent à leur autonomie', 'Ils gagnent davantage', 'Ils travaillent moins', 'Ils ne trouvent pas d’emploi'],
        answer: 0,
        explanation: '« C’est le droit d’organiser leur propre vie » qu’ils défendent, et non le confort.',
      },
    ],
  },
  {
    id: 'l087',
    level: 'B2',
    title: 'Cyberattaque à l’hôpital',
    text:
      'Animatrice : Votre hôpital a subi une cyberattaque en janvier. Que s’est-il passé ? ' +
      'Administrateur : Un lundi matin, tous les écrans sont devenus noirs. ' +
      'Pendant neuf jours, nous avons travaillé avec du papier et des crayons. ' +
      'Animatrice : Les données des patients ont-elles été volées ? ' +
      'Administrateur : Nous ne pouvons pas l’exclure, et je préfère le dire clairement. ' +
      'Animatrice : Comment le pirate est-il entré ? Administrateur : Par un simple courriel, ouvert par un employé débordé. ' +
      'Je refuse de le blâmer. ' +
      'Quand une seule erreur suffit à paralyser un hôpital, c’est le système qui est fragile, pas la personne.',
    questions: [
      {
        prompt: 'Que répond l’administrateur au sujet des données ?',
        choices: ['Un vol reste possible', 'Elles sont en sécurité', 'Elles ont été retrouvées', 'Il refuse d’en parler'],
        answer: 0,
        explanation: '« Nous ne pouvons pas l’exclure, et je préfère le dire clairement. »',
      },
      {
        prompt: 'À qui attribue-t-il la responsabilité ?',
        choices: [
          'À la faiblesse du système',
          'À l’employé qui a ouvert le courriel',
          'Au manque de papier et de crayons à l’hôpital',
          'À la police',
        ],
        answer: 0,
        explanation: '« C’est le système qui est fragile, pas la personne. »',
      },
    ],
  },
  {
    id: 'l088',
    level: 'B2',
    title: 'Rencontre avec une romancière',
    text:
      'Animateur : Votre premier roman a été refusé par douze maisons d’édition. Comment avez-vous tenu ? Romancière : Mal ! ' +
      'J’ai rangé le manuscrit dans un tiroir pendant trois ans. Puis ma fille l’a trouvé et l’a lu en une nuit. ' +
      'Animateur : Une critique bienveillante, donc. Romancière : Pas du tout. ' +
      'Elle m’a dit que la fin était ratée, et elle avait raison. J’ai tout réécrit à partir du chapitre dix. ' +
      'Animateur : Que diriez-vous à un jeune auteur ? Romancière : De se méfier des compliments. ' +
      'Un lecteur qui vous dit où il s’est ennuyé vous fait un cadeau.',
    questions: [
      {
        prompt: 'Quel rôle sa fille a-t-elle joué ?',
        choices: [
          'Elle a signalé un vrai défaut du texte',
          'Elle a trouvé un éditeur',
          'Elle a trouvé le livre parfait',
          'Elle a écrit la nouvelle fin',
        ],
        answer: 0,
        explanation: '« Elle m’a dit que la fin était ratée, et elle avait raison. »',
      },
      {
        prompt: 'Quel conseil la romancière donne-t-elle ?',
        choices: [
          'Rechercher les critiques franches',
          'Écrire toutes les nuits',
          'Ne jamais montrer son texte',
          'Accepter les refus sans rien changer',
        ],
        answer: 0,
        explanation: '« Un lecteur qui vous dit où il s’est ennuyé vous fait un cadeau. » Il faut, au contraire, « se méfier des compliments ».',
      },
    ],
  },
  {
    id: 'l089',
    level: 'B2',
    title: 'Des éoliennes au village',
    text:
      'Animatrice : Vous êtes maire d’un village de neuf cents habitants où l’on veut installer douze éoliennes. ' +
      'Êtes-vous favorable au projet ? Maire : Je suis favorable à l’énergie éolienne, ce qui n’est pas la même chose. ' +
      'Animatrice : Expliquez-nous. ' +
      'Maire : L’entreprise nous offre une somme intéressante, mais elle refuse de dire ce que deviendront les machines dans trente ans. ' +
      'Qui paiera pour les démonter ? Animatrice : Et les habitants ? ' +
      'Maire : Certains pensent au paysage, d’autres à la patinoire qu’on pourrait enfin réparer. ' +
      'Je ne signerai rien avant une consultation publique. Un village divisé, cela dure plus longtemps qu’une éolienne.',
    questions: [
      {
        prompt: 'Quelle est la position du maire ?',
        choices: [
          'Il est pour cette énergie, mais prudent sur ce projet',
          'Il est opposé aux éoliennes à cause de leur effet sur le paysage',
          'Il a déjà signé l’entente',
          'Il n’a pas d’opinion',
        ],
        answer: 0,
        explanation: '« Je suis favorable à l’énergie éolienne, ce qui n’est pas la même chose » qu’être favorable au projet.',
      },
      {
        prompt: 'Que craint-il surtout, d’après sa dernière phrase ?',
        choices: [
          'Un conflit durable entre les habitants',
          'Le bruit des machines',
          'La perte de l’argent offert par l’entreprise',
          'Une panne des éoliennes',
        ],
        answer: 0,
        explanation: '« Un village divisé, cela dure plus longtemps qu’une éolienne. »',
      },
    ],
  },
  {
    id: 'l090',
    level: 'B2',
    title: 'Une école sans notes',
    text:
      'Animateur : Dans votre école, il n’y a plus aucune note avant douze ans. N’est-ce pas cacher la vérité aux élèves ? ' +
      'Directrice : C’est l’inverse. Un six sur dix ne dit rien. ' +
      'Nous écrivons ce que l’enfant maîtrise et ce qu’il doit encore travailler. Animateur : Les parents ont accepté facilement ? ' +
      'Directrice : Non ! À la première réunion, on m’a demandé comment comparer les enfants entre eux. ' +
      'J’ai répondu que c’était justement ce que nous voulions éviter. Animateur : Et les résultats ? ' +
      'Directrice : Ils sont comparables à ceux des autres écoles. Ce qui a changé, c’est que les élèves osent poser des questions.',
    questions: [
      {
        prompt: 'Quel est, pour la directrice, le défaut d’une note ?',
        choices: [
          'Elle n’explique pas ce qu’il faut améliorer',
          'Elle est trop sévère',
          'Elle demande trop de travail aux enseignants',
          'Elle plaît trop aux parents',
        ],
        answer: 0,
        explanation: '« Un six sur dix ne dit rien. » L’école préfère décrire ce que l’enfant sait et ce qu’il doit travailler.',
      },
      {
        prompt: 'Quel est l’effet principal observé ?',
        choices: [
          'Les élèves participent plus librement',
          'Les résultats ont nettement monté',
          'Les parents viennent plus souvent',
          'Les élèves travaillent moins',
        ],
        answer: 0,
        explanation: '« Ce qui a changé, c’est que les élèves osent poser des questions. » Les résultats, eux, sont comparables.',
      },
    ],
  },
  {
    id: 'l091',
    level: 'B2',
    title: 'L’inflation dans le panier d’épicerie',
    text:
      'Chronique consommation. Vous avez l’impression que votre panier d’épicerie coûte plus cher ? ' +
      'Vous avez raison, mais regardez aussi la taille des boîtes. ' +
      'Plusieurs fabricants gardent le même prix et réduisent discrètement la quantité. ' +
      'C’est légal, puisque le poids est indiqué, mais le procédé reste sournois. Comment se défendre ? ' +
      'Comparez le prix au kilo, écrit en petit sur l’étiquette. ' +
      'Essayez aussi la marque maison : dans bien des cas, elle sort de la même usine. ' +
      'Enfin, méfiez-vous des promotions par lot de trois. On épargne sur le papier, et on jette la moitié à la fin de la semaine.',
    questions: [
      {
        prompt: 'Quelle pratique la chroniqueuse dénonce-t-elle ?',
        choices: [
          'Vendre moins de produit au même prix',
          'Cacher le poids du produit',
          'Augmenter les prix la fin de semaine',
          'Copier la marque maison',
        ],
        answer: 0,
        explanation: '« Plusieurs fabricants gardent le même prix et réduisent discrètement la quantité. » Le poids, lui, est bien indiqué.',
      },
      {
        prompt: 'Pourquoi se méfier des lots de trois ?',
        choices: [
          'On finit souvent par gaspiller',
          'Les produits sont de mauvaise qualité',
          'Ils coûtent plus cher au kilo',
          'Ils viennent d’une autre usine',
        ],
        answer: 0,
        explanation: '« On épargne sur le papier, et on jette la moitié à la fin de la semaine. »',
      },
    ],
  },
  {
    id: 'l092',
    level: 'B2',
    title: 'Donner autrement',
    text:
      'Animatrice : Vous critiquez les collectes de vêtements après une catastrophe naturelle. ' +
      'C’est surprenant, pour un humanitaire ! Humanitaire : Je ne critique pas la solidarité, je critique la méthode. ' +
      'Après une inondation, nous avons reçu quarante tonnes de vêtements, dont des manteaux d’hiver, en plein été. ' +
      'Il a fallu payer des gens pour trier, puis pour jeter. Animatrice : Que faut-il donner, alors ? ' +
      'Humanitaire : De l’argent, même peu. On achète sur place exactement ce qu’il faut, et on fait vivre les commerces du coin. ' +
      'Animatrice : Les donateurs hésitent, ils ont peur des abus. Humanitaire : C’est légitime. ' +
      'Exigez des comptes, vous en avez le droit.',
    questions: [
      {
        prompt: 'Quel problème les dons de vêtements ont-ils causé ?',
        choices: [
          'Ils ont demandé du travail et de l’argent',
          'Ils sont arrivés trop tard',
          'Ils étaient trop légers pour la saison froide',
          'Ils ont été volés',
        ],
        answer: 0,
        explanation: '« Il a fallu payer des gens pour trier, puis pour jeter. »',
      },
      {
        prompt: 'Que répond-il à la méfiance des donateurs ?',
        choices: [
          'Elle est justifiée : il faut demander des preuves',
          'Elle est ridicule',
          'Elle disparaîtra quand les gens donneront plus d’argent',
          'Il vaut mieux ne rien donner',
        ],
        answer: 0,
        explanation: '« C’est légitime. Exigez des comptes, vous en avez le droit. »',
      },
    ],
  },
  {
    id: 'l093',
    level: 'B2',
    title: 'Le sport chez les jeunes',
    text:
      'Animateur : Sept enfants sur dix abandonnent leur sport avant treize ans. Pourquoi ? ' +
      'Entraîneuse : Parce qu’on a transformé un jeu en travail. ' +
      'À neuf ans, certains s’entraînent cinq fois par semaine dans une seule discipline. ' +
      'Animateur : N’est-ce pas ainsi qu’on forme des champions ? Entraîneuse : C’est un mythe. ' +
      'La plupart des grands athlètes ont pratiqué plusieurs sports jusqu’à l’adolescence. ' +
      'Se spécialiser trop tôt, c’est surtout risquer une blessure. Animateur : Et le rôle des parents ? ' +
      'Entraîneuse : Je leur demande une seule chose dans la voiture, après un match : ne pas parler du résultat. ' +
      'Demandez plutôt à votre enfant s’il s’est amusé.',
    questions: [
      {
        prompt: 'Que pense-t-elle de la spécialisation précoce ?',
        choices: ['Elle est inutile et risquée', 'Elle est nécessaire pour réussir', 'Elle plaît aux enfants', 'Elle évite les blessures'],
        answer: 0,
        explanation: '« Se spécialiser trop tôt, c’est surtout risquer une blessure. » Et l’idée qu’elle forme des champions « est un mythe ».',
      },
      {
        prompt: 'Que demande-t-elle aux parents ?',
        choices: [
          'De parler du plaisir plutôt que du score',
          'D’assister à tous les matchs',
          'De ne pas venir en voiture',
          'De corriger les erreurs de l’enfant',
        ],
        answer: 0,
        explanation: '« Demandez plutôt à votre enfant s’il s’est amusé. »',
      },
    ],
  },
  {
    id: 'l094',
    level: 'B2',
    title: 'Une famille recomposée',
    text:
      'Animatrice : Vous vivez dans une famille recomposée : cinq enfants, deux maisons. Comment faites-vous ? ' +
      'Père : On a commis une erreur au début : on voulait que tout le monde s’aime tout de suite. ' +
      'Animatrice : Et ce n’est pas possible ? Père : L’amour ne se commande pas. Le respect, si. ' +
      'Le jour où ma belle-fille m’a dit que je n’étais pas son père, je lui ai répondu qu’elle avait raison, mais que le souper était à dix-huit heures. ' +
      'Animatrice : Et aujourd’hui ? Père : Hier, elle m’a demandé de lui apprendre à conduire. Pas à sa mère, à moi. ' +
      'Je n’ai rien dit, mais j’étais très ému.',
    questions: [
      {
        prompt: 'Quelle erreur ont-ils faite au début ?',
        choices: ['Attendre trop vite de l’affection', 'Imposer trop de règles aux cinq enfants', 'Vivre dans deux maisons', 'Séparer les enfants'],
        answer: 0,
        explanation: '« On voulait que tout le monde s’aime tout de suite. »',
      },
      {
        prompt: 'Pourquoi la demande de la jeune fille l’a-t-elle ému ?',
        choices: ['Elle montre qu’elle lui fait confiance', 'Elle veut quitter la maison', 'Elle refuse de parler à sa mère', 'Elle s’est excusée'],
        answer: 0,
        explanation: '« Hier, elle m’a demandé de lui apprendre à conduire. Pas à sa mère, à moi. »',
      },
    ],
  },
  {
    id: 'l095',
    level: 'B2',
    title: 'Le dernier journal de la région',
    text:
      'Animateur : Votre journal local a failli fermer l’an dernier. Qu’est-ce que la région aurait perdu ? ' +
      'Rédactrice : Quelqu’un dans la salle. ' +
      'Quand aucun journaliste n’assiste au conseil municipal, les décisions se prennent plus vite, et pas toujours mieux. ' +
      'Animateur : Les gens s’informent pourtant sur les réseaux sociaux. ' +
      'Rédactrice : Ils y trouvent des opinions sur les faits, encore faut-il que quelqu’un établisse les faits. ' +
      'Animateur : Comment avez-vous survécu ? Rédactrice : Les lecteurs ont racheté le journal, à cent dollars la part. ' +
      'Depuis, ils nous critiquent beaucoup plus, et c’est très bon signe.',
    questions: [
      {
        prompt: 'Selon elle, à quoi sert surtout un journal local ?',
        choices: ['À surveiller les élus', 'À divertir la région', 'À faire de la publicité', 'À remplacer les réseaux sociaux'],
        answer: 0,
        explanation: '« Quand aucun journaliste n’assiste au conseil municipal, les décisions se prennent plus vite, et pas toujours mieux. »',
      },
      {
        prompt: 'Comment interprète-t-elle les critiques des lecteurs ?',
        choices: [
          'Comme une preuve d’intérêt',
          'Comme une menace pour la survie du journal',
          'Comme un manque de respect',
          'Comme une raison de fermer',
        ],
        answer: 0,
        explanation: '« Ils nous critiquent beaucoup plus, et c’est très bon signe. »',
      },
    ],
  },
  {
    id: 'l096',
    level: 'B2',
    title: 'Des robots à l’usine',
    text:
      'Animatrice : Votre usine a installé trente robots. Combien d’emplois ont disparu ? Dirigeant : Aucun licenciement. ' +
      'Nous n’arrivions plus à embaucher pour les tâches de nuit. Animatrice : Le syndicat est moins enthousiaste que vous. ' +
      'Dirigeant : Il a raison d’être vigilant. Automatiser sans former les gens, c’est les pousser vers la sortie, poliment. ' +
      'Nous avons donc offert à chacun une formation payée. Animatrice : Tous l’ont acceptée ? ' +
      'Dirigeant : Non, et c’est ma plus grande déception. Les plus âgés ont pensé que ce n’était pas pour eux. ' +
      'J’aurais dû leur en parler en personne au lieu d’envoyer un courriel.',
    questions: [
      {
        prompt: 'Pourquoi l’entreprise a-t-elle acheté des robots ?',
        choices: [
          'Elle manquait de personnel la nuit',
          'Elle voulait licencier',
          'Le syndicat voulait supprimer le travail de nuit',
          'Les robots coûtaient peu',
        ],
        answer: 0,
        explanation: '« Nous n’arrivions plus à embaucher pour les tâches de nuit. »',
      },
      {
        prompt: 'Que regrette le dirigeant ?',
        choices: [
          'La façon dont il a annoncé la formation',
          'L’achat des robots',
          'Le prix de la formation offerte aux employés',
          'L’opposition du syndicat',
        ],
        answer: 0,
        explanation: '« J’aurais dû leur en parler en personne au lieu d’envoyer un courriel. » Le conditionnel passé exprime le regret.',
      },
    ],
  },
  {
    id: 'l097',
    level: 'B2',
    title: 'Démolir ou conserver ?',
    text:
      'Faut-il sauver l’ancienne gare ? Le débat divise la ville depuis des mois. ' +
      'D’un côté, les défenseurs du patrimoine rappellent que le bâtiment a plus de cent ans et qu’il raconte l’histoire du quartier. ' +
      'De l’autre, un promoteur propose d’y construire deux cents logements, dont soixante à loyer modéré. ' +
      'À première vue, il faudrait donc choisir entre le passé et les besoins urgents d’aujourd’hui. ' +
      'Une architecte vient pourtant de présenter une troisième voie : conserver la façade et bâtir derrière. ' +
      'Le projet compterait un peu moins de logements, mais il aurait l’avantage de réconcilier tout le monde, ou presque.',
    questions: [
      {
        prompt: 'Quel est l’argument du promoteur ?',
        choices: ['La ville a besoin de logements', 'Le bâtiment est dangereux', 'La gare n’a aucune valeur', 'Les travaux seront gratuits'],
        answer: 0,
        explanation: '« Un promoteur propose d’y construire deux cents logements, dont soixante à loyer modéré. »',
      },
      {
        prompt: 'Quel est le défaut de la solution de l’architecte ?',
        choices: ['Elle offre moins de logements', 'Elle détruit la façade', 'Elle ne plaît à personne', 'Elle prendra cent ans'],
        answer: 0,
        explanation: '« Le projet compterait un peu moins de logements ».',
      },
    ],
  },
  {
    id: 'l098',
    level: 'B2',
    title: 'Réapprendre sa langue',
    text:
      'Animateur : Vous avez quarante ans et vous apprenez l’innu, la langue de votre grand-mère. Pourquoi ne la parliez-vous pas ? ' +
      'Invitée : Ma mère avait honte. À l’école, on punissait les enfants qui parlaient leur langue maternelle. ' +
      'Elle a cru me protéger en se taisant. Animateur : Lui en voulez-vous ? Invitée : À elle, jamais. ' +
      'Animateur : Est-ce difficile ? Invitée : Le vocabulaire, oui. ' +
      'Mais le plus dur, c’est le temps : dans ma communauté, ceux qui parlent bien ont plus de soixante-dix ans. ' +
      'Chaque cours est une course. Mon fils, lui, apprend en jouant. C’est lui qui me corrige, et nous en rions beaucoup.',
    questions: [
      {
        prompt: 'Pourquoi sa mère ne lui a-t-elle pas transmis la langue ?',
        choices: ['Elle voulait lui éviter de souffrir', 'Elle l’avait oubliée', 'Elle la trouvait trop difficile', 'Elle préférait le français'],
        answer: 0,
        explanation: '« Elle a cru me protéger en se taisant. » On punissait les enfants qui parlaient cette langue.',
      },
      {
        prompt: 'Pourquoi dit-elle que « chaque cours est une course » ?',
        choices: [
          'Les personnes qui parlent bien la langue sont âgées',
          'Les cours sont trop courts pour apprendre le vocabulaire',
          'Son fils apprend plus vite qu’elle',
          'Elle a beaucoup de travail',
        ],
        answer: 0,
        explanation: '« Ceux qui parlent bien ont plus de soixante-dix ans » : il faut apprendre pendant qu’ils sont là.',
      },
    ],
  },
  {
    id: 'l099',
    level: 'B2',
    title: 'Pourquoi voter ?',
    text:
      'Animatrice : À la dernière élection municipale, à peine quatre électeurs sur dix ont voté. ' +
      'Les gens sont-ils devenus indifférents ? Politologue : Je ne crois pas. ' +
      'Les mêmes personnes signent des pétitions, manifestent, nettoient les parcs. ' +
      'Ce qu’elles ne voient plus, c’est le lien entre leur bulletin et leur rue. Animatrice : Faut-il rendre le vote obligatoire ? ' +
      'Politologue : On obtiendrait des chiffres flatteurs, mais pas forcément une démocratie plus vivante. ' +
      'Je préférerais qu’un élu vienne expliquer, une fois par an, ce qu’il a fait de ses promesses. ' +
      'Quand un citoyen constate que sa voix a compté, il revient.',
    questions: [
      {
        prompt: 'Comment explique-t-elle la faible participation ?',
        choices: [
          'Les gens ne voient pas l’effet de leur vote',
          'Les gens ne s’intéressent plus à rien',
          'Le vote est trop compliqué',
          'Il y a trop d’élections',
        ],
        answer: 0,
        explanation: '« Ce qu’elles ne voient plus, c’est le lien entre leur bulletin et leur rue. »',
      },
      {
        prompt: 'Que pense-t-elle du vote obligatoire ?',
        choices: [
          'Il ne réglerait pas le fond du problème',
          'Il est indispensable',
          'Il est contraire à la loi',
          'Il ferait baisser la participation',
        ],
        answer: 0,
        explanation: '« On obtiendrait des chiffres flatteurs, mais pas forcément une démocratie plus vivante. »',
      },
    ],
  },
  {
    id: 'l100',
    level: 'B2',
    title: 'Voyager sans avion',
    text:
      'Animateur : Vous avez décidé de ne plus prendre l’avion. Un sacrifice ? Voyageuse : Je le croyais ! ' +
      'J’ai traversé le pays en train, et j’ai découvert que le trajet faisait partie du voyage. ' +
      'Animateur : Tout le monde n’a pas quatre jours devant soi. Voyageuse : C’est vrai, et je me garde bien de donner des leçons. ' +
      'Quelqu’un dont la mère vit à l’autre bout du monde n’a pas le choix. Animateur : À qui vous adressez-vous, alors ? ' +
      'Voyageuse : À ceux qui partent trois jours à la plage, quatre fois par an, sans même se souvenir du nom de l’hôtel. ' +
      'Partir moins souvent, mais plus longtemps, cela change tout.',
    questions: [
      {
        prompt: 'Qu’a-t-elle découvert en prenant le train ?',
        choices: ['Le trajet lui-même peut être agréable', 'Le train coûte moins cher', 'Le train est plus rapide', 'Elle déteste les longs voyages'],
        answer: 0,
        explanation: '« J’ai découvert que le trajet faisait partie du voyage. »',
      },
      {
        prompt: 'Quelle attitude critique-t-elle ?',
        choices: ['Multiplier les courts séjours sans y penser', 'Rendre visite à sa famille en avion', 'Partir longtemps', 'Voyager seul'],
        answer: 0,
        explanation: 'Elle vise « ceux qui partent trois jours à la plage, quatre fois par an ». Elle comprend, par contre, ceux qui vont voir leur famille.',
      },
    ],
  },
];
