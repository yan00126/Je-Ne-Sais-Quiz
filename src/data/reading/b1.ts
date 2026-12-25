import type { ComprehensionItem } from '../comprehension.ts';

// B1 reading: short articles, letters and practical guides where the answer needs a sentence understood, not a word spotted.
export const READING_B1: ComprehensionItem[] = [
  {
    id: 'r021',
    level: 'B1',
    title: 'Les jardins communautaires',
    text:
      'De plus en plus de citadins cultivent leurs propres légumes dans des jardins communautaires. ' +
      'Pour une vingtaine de dollars par saison, la ville loue une petite parcelle de terre aux résidents. ' +
      'Les jardiniers apprécient surtout le contact avec la nature et les rencontres avec leurs voisins. ' +
      'Le problème, c’est la demande : dans certains quartiers, il faut attendre plus de trois ans avant d’obtenir une place. ' +
      'La ville promet d’ouvrir cinq nouveaux jardins d’ici deux ans.',
    questions: [
      {
        prompt: 'Selon le texte, qu’est-ce que les jardiniers aiment le plus ?',
        choices: ['Économiser de l’argent', 'Vendre leurs légumes', 'La nature et les relations avec les voisins', 'Faire du sport'],
        answer: 2,
        explanation: '« Les jardiniers apprécient surtout le contact avec la nature et les rencontres avec leurs voisins. »',
      },
      {
        prompt: 'Quel est le principal problème ?',
        choices: ['Le prix trop élevé', 'Il n’y a pas assez de places', 'Le mauvais climat', 'Le manque d’eau'],
        answer: 1,
        explanation: 'Il faut parfois « attendre plus de trois ans » : la demande est plus forte que le nombre de places.',
      },
      {
        prompt: 'Que va faire la ville ?',
        choices: ['Augmenter le prix', 'Fermer certains jardins', 'Créer de nouveaux jardins', 'Vendre les terrains'],
        answer: 2,
        explanation: '« La ville promet d’ouvrir cinq nouveaux jardins d’ici deux ans. »',
      },
    ],
  },
  {
    id: 'r022',
    level: 'B1',
    title: 'Lettre de plainte',
    text:
      'Madame, Monsieur,\n\nLe 2 mars, j’ai commandé un manteau d’hiver sur votre site. ' +
      'J’ai reçu le colis avec dix jours de retard, et le manteau était de la mauvaise taille. ' +
      'J’ai appelé votre service à la clientèle trois fois, sans obtenir de réponse. ' +
      'Je vous demande donc de me rembourser la totalité de mon achat, y compris les frais de livraison. ' +
      'Sans réponse de votre part d’ici quinze jours, je m’adresserai à l’Office de la protection du consommateur.\n\nSophie Gagnon',
    questions: [
      {
        prompt: 'Quels problèmes Sophie a-t-elle eus ?',
        choices: [
          'Le manteau était abîmé et trop cher',
          'Le colis est arrivé en retard et la taille était mauvaise',
          'Le colis n’est jamais arrivé',
          'Elle a reçu deux manteaux',
        ],
        answer: 1,
        explanation: '« Avec dix jours de retard » et « de la mauvaise taille ».',
      },
      {
        prompt: 'Que demande Sophie ?',
        choices: ['Un échange', 'Un bon d’achat', 'Un remboursement complet', 'Des excuses seulement'],
        answer: 2,
        explanation: '« Me rembourser la totalité de mon achat, y compris les frais de livraison. » La totalité = tout.',
      },
      {
        prompt: 'Que fera-t-elle si l’entreprise ne répond pas ?',
        choices: ['Elle écrira un avis en ligne', 'Elle commandera un autre manteau', 'Elle ira au magasin', 'Elle contactera un organisme de protection du consommateur'],
        answer: 3,
        explanation: '« Je m’adresserai à l’Office de la protection du consommateur. » S’adresser à = contacter.',
      },
    ],
  },
  {
    id: 'r023',
    level: 'B1',
    title: 'Bien dormir',
    text:
      'Un adulte a besoin de sept à neuf heures de sommeil par nuit. Pourtant, un Canadien sur trois dort moins que ça. ' +
      'Les spécialistes conseillent d’éviter les écrans une heure avant le coucher, car leur lumière retarde l’endormissement. ' +
      'Il vaut mieux aussi se coucher et se lever à la même heure, même la fin de semaine. ' +
      'Contrairement à une idée reçue, l’alcool n’aide pas à bien dormir : il fait s’endormir plus vite, mais le sommeil est moins profond.',
    questions: [
      {
        prompt: 'Pourquoi faut-il éviter les écrans le soir ?',
        choices: ['Ils fatiguent les yeux', 'Leur lumière empêche de s’endormir rapidement', 'Ils donnent mal à la tête', 'Ils coûtent cher en électricité'],
        answer: 1,
        explanation: '« Leur lumière retarde l’endormissement » : on met plus de temps à s’endormir.',
      },
      {
        prompt: 'Que dit le texte sur l’alcool ?',
        choices: [
          'Il aide à mieux dormir',
          'Il empêche de s’endormir',
          'Il fait s’endormir vite, mais le sommeil est de moins bonne qualité',
          'Il n’a aucun effet',
        ],
        answer: 2,
        explanation: '« Contrairement à une idée reçue » annonce que l’opinion courante est fausse : le sommeil est « moins profond ».',
      },
      {
        prompt: 'Que conseillent les spécialistes pour la fin de semaine ?',
        choices: ['Dormir plus longtemps pour récupérer', 'Garder les mêmes heures de coucher et de lever', 'Faire une sieste', 'Se coucher plus tard'],
        answer: 1,
        explanation: '« Se coucher et se lever à la même heure, même la fin de semaine. »',
      },
    ],
  },
  {
    id: 'r024',
    level: 'B1',
    title: 'Le covoiturage',
    text:
      'Pour aller au travail, Karim partage sa voiture avec trois collègues depuis un an. ' +
      'Chacun paie sa part de l’essence et du stationnement, ce qui lui fait économiser près de 200 $ par mois. ' +
      '« Au début, je craignais de perdre ma liberté », raconte-t-il. « Mais on s’organise bien, et le trajet passe plus vite quand on discute. » ' +
      'Seul inconvénient : quand un collègue est en retard, tout le monde attend.',
    questions: [
      {
        prompt: 'Quel avantage Karim cite-t-il en premier ?',
        choices: ['Il pollue moins', 'Il économise de l’argent', 'Il arrive plus tôt', 'Il n’a plus besoin de voiture'],
        answer: 1,
        explanation: '« Ce qui lui fait économiser près de 200 $ par mois. »',
      },
      {
        prompt: 'Que pensait Karim avant de commencer ?',
        choices: ['Que ce serait moins libre', 'Que ce serait plus cher', 'Que ses collègues seraient désagréables', 'Que ce serait dangereux'],
        answer: 0,
        explanation: '« Je craignais de perdre ma liberté. » Craindre = avoir peur.',
      },
      {
        prompt: 'Quel est l’inconvénient du covoiturage pour lui ?',
        choices: ['Le prix de l’essence', 'Les discussions', 'Attendre les collègues en retard', 'Le manque de stationnement'],
        answer: 2,
        explanation: '« Quand un collègue est en retard, tout le monde attend. »',
      },
    ],
  },
  {
    id: 'r025',
    level: 'B1',
    title: 'Guide : ouvrir un compte bancaire',
    text:
      'Les nouveaux arrivants peuvent ouvrir un compte bancaire au Canada même sans emploi ni historique de crédit. ' +
      'Il suffit de présenter deux pièces d’identité, par exemple un passeport et une carte de résident permanent. ' +
      'Plusieurs banques offrent des forfaits sans frais pendant la première année. ' +
      'Attention : comparez bien les offres, car après cette période, les frais mensuels peuvent dépasser 15 $.',
    questions: [
      {
        prompt: 'Que faut-il pour ouvrir un compte ?',
        choices: ['Un emploi', 'Deux pièces d’identité', 'Un historique de crédit', 'Une adresse depuis un an'],
        answer: 1,
        explanation: '« Il suffit de présenter deux pièces d’identité. » « Même sans emploi ni historique de crédit. »',
      },
      {
        prompt: 'Pourquoi le texte conseille-t-il de comparer les offres ?',
        choices: [
          'Certaines banques refusent les nouveaux arrivants',
          'Les frais peuvent devenir élevés après la première année',
          'Les taux d’intérêt changent chaque mois',
          'Certaines banques ferment',
        ],
        answer: 1,
        explanation: '« Après cette période, les frais mensuels peuvent dépasser 15 $. » « Cette période » = la première année.',
      },
      {
        prompt: 'Que proposent plusieurs banques aux nouveaux arrivants ?',
        choices: ['Une carte de crédit sans limite', 'Un prêt pour acheter une maison', 'Un forfait sans frais la première année', 'Un conseiller qui parle leur langue'],
        answer: 2,
        explanation: '« Plusieurs banques offrent des forfaits sans frais pendant la première année. »',
      },
    ],
  },
  {
    id: 'r026',
    level: 'B1',
    title: 'Un festival qui change de date',
    text:
      'Le festival de musique de la Baie, qui avait lieu chaque année en août, se déroulera désormais à la fin de juin. ' +
      'Les organisateurs expliquent ce choix par les fortes chaleurs des derniers étés, qui ont causé plusieurs malaises chez les spectateurs. ' +
      'Certains commerçants s’inquiètent : fin juin, les touristes sont moins nombreux. ' +
      'La municipalité, elle, se dit favorable au changement et promet une campagne de publicité plus importante.',
    questions: [
      {
        prompt: 'Pourquoi le festival change-t-il de date ?',
        choices: ['À cause du manque de touristes', 'À cause de la chaleur en août', 'Pour économiser de l’argent', 'À la demande des commerçants'],
        answer: 1,
        explanation: '« Les fortes chaleurs des derniers étés, qui ont causé plusieurs malaises. »',
      },
      {
        prompt: 'Quelle est la position des commerçants ?',
        choices: ['Ils sont inquiets', 'Ils sont ravis', 'Ils sont indifférents', 'Ils veulent annuler le festival'],
        answer: 0,
        explanation: '« Certains commerçants s’inquiètent » : ils craignent d’avoir moins de clients.',
      },
      {
        prompt: 'Que va faire la municipalité ?',
        choices: ['Réduire le budget du festival', 'Remettre le festival en août', 'Faire plus de publicité', 'Ouvrir de nouveaux commerces'],
        answer: 2,
        explanation: '« Elle promet une campagne de publicité plus importante. »',
      },
    ],
  },
  {
    id: 'r027',
    level: 'B1',
    title: 'Règlement de l’immeuble',
    text:
      'Rappel du règlement de l’immeuble\n\n' +
      '– Le bruit est interdit entre 22 h et 7 h, y compris la musique et les travaux.\n' +
      '– Les vélos doivent être rangés au sous-sol, et non dans les couloirs.\n' +
      '– Le recyclage est ramassé le mercredi ; les bacs doivent être sortis la veille au soir, pas avant.\n' +
      '– Tout animal doit être déclaré au gestionnaire.\n\nEn cas de non-respect, un avertissement écrit sera envoyé.',
    questions: [
      {
        prompt: 'Quand faut-il sortir le bac de recyclage ?',
        choices: ['Le lundi soir', 'Le mardi soir', 'Le mercredi soir', 'N’importe quand'],
        answer: 1,
        explanation: 'Le ramassage est le mercredi et il faut sortir les bacs « la veille au soir » : le mardi soir.',
      },
      {
        prompt: 'Où doit-on laisser son vélo ?',
        choices: ['Dans le couloir', 'Devant l’immeuble', 'Dans son appartement', 'Au sous-sol'],
        answer: 3,
        explanation: '« Les vélos doivent être rangés au sous-sol, et non dans les couloirs. »',
      },
      {
        prompt: 'Que se passe-t-il si un résident ne respecte pas le règlement ?',
        choices: ['Il doit payer une amende', 'Il reçoit un avertissement écrit', 'Il doit quitter l’immeuble', 'Le gestionnaire appelle la police'],
        answer: 1,
        explanation: '« Un avertissement écrit sera envoyé. »',
      },
    ],
  },
  {
    id: 'r028',
    level: 'B1',
    title: 'Le bénévolat',
    text:
      'Faire du bénévolat est une excellente façon de s’intégrer quand on arrive dans un nouveau pays. ' +
      'Amina, arrivée de Tunisie il y a deux ans, aide chaque samedi à la banque alimentaire de son quartier. ' +
      '« J’ai amélioré mon français, j’ai rencontré des gens et j’ai même trouvé un emploi grâce à une autre bénévole », dit-elle. ' +
      'Selon un organisme d’aide, l’expérience bénévole est appréciée par les employeurs canadiens, surtout quand on n’a pas encore d’expérience locale.',
    questions: [
      {
        prompt: 'Comment Amina a-t-elle trouvé son emploi ?',
        choices: ['Par une annonce', 'Grâce à une personne rencontrée en faisant du bénévolat', 'Par la banque alimentaire', 'Par un organisme d’aide'],
        answer: 1,
        explanation: '« J’ai même trouvé un emploi grâce à une autre bénévole. »',
      },
      {
        prompt: 'Pourquoi le bénévolat aide-t-il à trouver un emploi, selon l’organisme ?',
        choices: [
          'Il remplace un diplôme',
          'Il est payé',
          'Les employeurs l’apprécient quand on n’a pas d’expérience au Canada',
          'Il est obligatoire pour les nouveaux arrivants',
        ],
        answer: 2,
        explanation: '« L’expérience bénévole est appréciée par les employeurs canadiens, surtout quand on n’a pas encore d’expérience locale. »',
      },
      {
        prompt: 'Quel est le but principal de ce texte ?',
        choices: ['Présenter le bénévolat comme un moyen de s’intégrer', 'Critiquer les banques alimentaires', 'Expliquer comment immigrer au Canada', 'Recruter des employés'],
        answer: 0,
        explanation: 'La première phrase donne l’idée principale ; l’exemple d’Amina et l’avis de l’organisme la soutiennent.',
      },
    ],
  },
  {
    id: 'r029',
    level: 'B1',
    title: 'Fermeture d’une piscine',
    text:
      'La piscine municipale du parc Lafontaine fermera ses portes pendant tout l’été pour des travaux de rénovation. ' +
      'Le toit et le système de filtration, vieux de quarante ans, doivent être remplacés. ' +
      'Les cours de natation seront déplacés au centre sportif Saint-Denis, à quinze minutes en autobus. ' +
      'Les personnes déjà inscrites n’ont rien à faire : leur inscription sera transférée automatiquement. Réouverture prévue en septembre.',
    questions: [
      {
        prompt: 'Pourquoi la piscine ferme-t-elle ?',
        choices: ['Par manque de personnel', 'Pour des rénovations', 'Parce qu’elle n’est pas assez utilisée', 'À cause d’un accident'],
        answer: 1,
        explanation: '« Pour des travaux de rénovation » : le toit et la filtration sont trop vieux.',
      },
      {
        prompt: 'Que doivent faire les personnes déjà inscrites aux cours ?',
        choices: ['Se réinscrire au centre Saint-Denis', 'Demander un remboursement', 'Attendre septembre', 'Rien, l’inscription est transférée'],
        answer: 3,
        explanation: '« Les personnes déjà inscrites n’ont rien à faire : leur inscription sera transférée automatiquement. »',
      },
      {
        prompt: 'Où auront lieu les cours de natation cet été ?',
        choices: ['Au parc Lafontaine', 'Dans une piscine extérieure', 'Au centre sportif Saint-Denis', 'Ils sont annulés'],
        answer: 2,
        explanation: '« Les cours de natation seront déplacés au centre sportif Saint-Denis. »',
      },
    ],
  },
  {
    id: 'r051',
    level: 'B1',
    title: 'Lettre de candidature',
    text:
      'Madame, Monsieur,\n\nJe souhaite postuler pour l’emploi de réceptionniste à temps plein annoncé sur votre site web. ' +
      'J’ai travaillé quatre ans dans un hôtel, où j’accueillais les clients en français et en espagnol. ' +
      'J’ai appris à rester calme, même quand un client était en colère.\n\n' +
      'Arrivée au Canada en mars, je termine un cours de francisation. ' +
      'Je suis disponible à partir du 1er juin et je peux travailler la fin de semaine. ' +
      'Vous trouverez ci-joint mon curriculum vitae.\n\n' +
      'Dans l’attente de votre réponse, je vous prie de recevoir mes salutations distinguées.\n\nAna Morales',
    questions: [
      {
        prompt: 'Quelle expérience Ana a-t-elle ?',
        choices: ['Elle a travaillé dans un hôtel', 'Elle a enseigné l’espagnol', 'Elle a travaillé dans une école', 'Elle n’a jamais travaillé'],
        answer: 0,
        explanation: '« J’ai travaillé quatre ans dans un hôtel, où j’accueillais les clients en français et en espagnol. »',
      },
      {
        prompt: 'Quelle qualité met-elle en avant ?',
        choices: ['Son calme', 'Sa rapidité', 'Son sens de l’humour', 'Sa force physique'],
        answer: 0,
        explanation: '« J’ai appris à rester calme, même quand un client était en colère. »',
      },
      {
        prompt: 'Pourquoi ne peut-elle pas commencer tout de suite ?',
        choices: ['Elle suit encore un cours', 'Elle est en vacances', 'Elle attend son permis', 'Elle travaille ailleurs'],
        answer: 0,
        explanation: '« Je termine un cours de francisation. » Elle est donc libre « à partir du 1er juin ».',
      },
    ],
  },
  {
    id: 'r052',
    level: 'B1',
    title: 'Réussir son déménagement',
    text:
      'Un déménagement se prépare deux mois à l’avance. ' +
      'Commencez par faire le tri : ce que vous n’avez pas utilisé depuis un an peut être donné ou vendu. ' +
      'Vous paierez moins cher, car le prix dépend souvent du volume.\n\n' +
      'Ensuite, écrivez sur chaque carton son contenu et la pièce où il doit aller. ' +
      'Gardez avec vous les clés, les papiers importants et les médicaments.\n\n' +
      'Enfin, n’oubliez pas de signaler votre nouvelle adresse à la poste, à la banque et à votre employeur. ' +
      'Et si des amis vous aident, prévoyez une pizza : c’est la tradition !',
    questions: [
      {
        prompt: 'Pourquoi faut-il trier ses affaires avant de partir ?',
        choices: ['Pour réduire le prix', 'Pour aider ses amis', 'Pour partir plus vite', 'Pour décorer son nouveau logement'],
        answer: 0,
        explanation: '« Vous paierez moins cher, car le prix dépend souvent du volume. »',
      },
      {
        prompt: 'Que faut-il transporter soi-même ?',
        choices: ['Les documents importants', 'Les meubles les plus lourds', 'Les livres', 'La vaisselle'],
        answer: 0,
        explanation: '« Gardez avec vous les clés, les papiers importants et les médicaments. »',
      },
      {
        prompt: 'Qui faut-il prévenir du changement d’adresse ?',
        choices: ['Son employeur, entre autres', 'Ses anciens voisins', 'Le vendeur de cartons', 'Les nouveaux locataires'],
        answer: 0,
        explanation: '« N’oubliez pas de signaler votre nouvelle adresse à la poste, à la banque et à votre employeur. »',
      },
    ],
  },
  {
    id: 'r053',
    level: 'B1',
    title: 'Les premières démarches à l’arrivée',
    text:
      'Vous venez d’arriver au Canada ? Voici par où commencer. ' +
      'La première semaine, demandez votre numéro d’assurance sociale : sans lui, un employeur ne peut pas vous payer. ' +
      'La demande est gratuite. Méfiez-vous des sites qui veulent vous la facturer.\n\n' +
      'Faites ensuite la demande de votre carte d’assurance maladie. ' +
      'Selon la province, il peut y avoir un délai avant d’être couvert ; une assurance privée est alors utile.\n\n' +
      'Enfin, un organisme communautaire peut vous accompagner gratuitement dans chaque démarche. ' +
      'Les intervenants parlent souvent plusieurs langues.',
    questions: [
      {
        prompt: 'Pourquoi le numéro d’assurance sociale est-il urgent ?',
        choices: [
          'Il est nécessaire pour recevoir un salaire',
          'Il coûte plus cher plus tard',
          'Il remplace le passeport',
          'Il permet de voir un médecin gratuitement',
        ],
        answer: 0,
        explanation: '« Sans lui, un employeur ne peut pas vous payer. »',
      },
      {
        prompt: 'Contre quoi le texte met-il en garde ?',
        choices: [
          'Des sites qui font payer un service gratuit',
          'Des employeurs malhonnêtes',
          'Des assurances privées',
          'Des délais trop longs pour la carte d’assurance maladie',
        ],
        answer: 0,
        explanation: '« Méfiez-vous des sites qui veulent vous la facturer. » La demande est gratuite.',
      },
      {
        prompt: 'À quoi sert l’assurance privée ?',
        choices: ['À être couvert en attendant la carte', 'À obtenir un emploi', 'À aller plus vite', 'À payer moins d’impôt la première année'],
        answer: 0,
        explanation: '« Il peut y avoir un délai avant d’être couvert ; une assurance privée est alors utile. »',
      },
    ],
  },
  {
    id: 'r054',
    level: 'B1',
    title: 'Visiter un parc national',
    text:
      'Le parc national est ouvert toute l’année. ' +
      'Pour protéger la faune et la flore, nous demandons aux visiteurs de respecter quelques règles.\n\n' +
      'Restez sur le sentier : en marchant à côté, vous abîmez des plantes qui mettent des années à repousser. ' +
      'Ne nourrissez jamais un animal, même petit. ' +
      'Un renard habitué à l’homme perd sa peur, s’approche des routes et finit souvent écrasé. ' +
      'La personne qui le nourrit risque aussi une amende.\n\nEn été, la réservation est obligatoire. ' +
      'Faites-la en ligne au moins deux semaines avant votre visite.',
    questions: [
      {
        prompt: 'Pourquoi faut-il rester sur le sentier ?',
        choices: ['Pour ne pas détruire les plantes', 'Pour ne pas se perdre', 'Pour ne pas croiser d’animaux', 'Pour marcher plus vite'],
        answer: 0,
        explanation: '« En marchant à côté, vous abîmez des plantes qui mettent des années à repousser. »',
      },
      {
        prompt: 'Pourquoi est-il dangereux de nourrir un renard ?',
        choices: [
          'Il n’a plus peur et va près des routes',
          'Il devient malade et abîme la flore du parc',
          'Il attaque les visiteurs',
          'Il mange les plantes',
        ],
        answer: 0,
        explanation: '« Un renard habitué à l’homme perd sa peur, s’approche des routes et finit souvent écrasé. »',
      },
      {
        prompt: 'Que faut-il faire avant une visite en été ?',
        choices: ['Réserver sur Internet', 'Téléphoner au parc', 'Acheter un guide', 'Arriver très tôt'],
        answer: 0,
        explanation: '« En été, la réservation est obligatoire. Faites-la en ligne ».',
      },
    ],
  },
  {
    id: 'r055',
    level: 'B1',
    title: 'Coincés dans un bouchon',
    text:
      'Chaque matin, Samir passait une heure et demie dans un embouteillage. L’autoroute était bloquée dès 7 h. ' +
      '« J’arrivais au bureau déjà fatigué », raconte-t-il.\n\nUn collègue lui a proposé une solution simple : décaler son horaire. ' +
      'Son patron a accepté qu’il commence à 10 h. ' +
      'Résultat : le trajet dure maintenant trente-cinq minutes, et Samir dépose lui-même son fils à l’école.\n\n' +
      'Il y a tout de même un prix à payer. « Je rentre plus tard, et je ne peux plus jouer au soccer le mardi. ' +
      'Mais je ne reviendrais pas en arrière. »',
    questions: [
      {
        prompt: 'Quel était le problème de Samir ?',
        choices: [
          'Il perdait beaucoup de temps sur la route',
          'Il n’avait pas le droit d’arriver après 7 h',
          'Il se levait trop tard',
          'Il n’avait pas de voiture',
        ],
        answer: 0,
        explanation: '« Chaque matin, Samir passait une heure et demie dans un embouteillage. »',
      },
      {
        prompt: 'Comment a-t-il réglé ce problème ?',
        choices: ['Il commence à travailler plus tard', 'Il prend le train', 'Il travaille de la maison le mardi', 'Il a changé d’emploi'],
        answer: 0,
        explanation: '« Son patron a accepté qu’il commence à 10 h. » Décaler son horaire = le déplacer.',
      },
      {
        prompt: 'Qu’est-ce qu’il a perdu ?',
        choices: ['Une activité sportive', 'Du temps avec son fils', 'Une partie de son salaire', 'L’aide de son collègue'],
        answer: 0,
        explanation: '« Je ne peux plus jouer au soccer le mardi. »',
      },
    ],
  },
  {
    id: 'r056',
    level: 'B1',
    title: 'Apprendre avec un balado',
    text:
      'Vous n’avez pas le temps d’étudier ? Essayez un balado. ' +
      'On peut le télécharger gratuitement et l’écouter partout : dans l’autobus, en cuisinant, en faisant le ménage.\n\n' +
      'Pour progresser, il faut toutefois une méthode. ' +
      'Choisissez une émission dont vous comprenez déjà l’essentiel ; si tout est nouveau, vous allez vous décourager. ' +
      'Écoutez une première fois sans arrêter. À la deuxième écoute, notez trois expressions, pas plus. ' +
      'Le lendemain, essayez de les utiliser dans une phrase.\n\nDix minutes chaque jour valent mieux que deux heures le dimanche.',
    questions: [
      {
        prompt: 'Comment choisir une émission ?',
        choices: [
          'Il faut en comprendre la plus grande partie',
          'Il faut prendre la plus difficile',
          'Il faut prendre une émission où tout est nouveau',
          'Il faut aimer la musique',
        ],
        answer: 0,
        explanation: '« Choisissez une émission dont vous comprenez déjà l’essentiel ». L’essentiel = la partie principale.',
      },
      {
        prompt: 'Que faut-il faire à la deuxième écoute ?',
        choices: ['Noter quelques expressions', 'Écrire tout le texte', 'Répéter chaque phrase', 'Lire la traduction'],
        answer: 0,
        explanation: '« À la deuxième écoute, notez trois expressions, pas plus. »',
      },
      {
        prompt: 'Quel est le conseil principal sur le temps ?',
        choices: ['Étudier un peu tous les jours', 'Étudier longtemps le dimanche', 'Étudier seulement le soir', 'Étudier dans le calme'],
        answer: 0,
        explanation: '« Dix minutes chaque jour valent mieux que deux heures le dimanche. »',
      },
    ],
  },
  {
    id: 'r057',
    level: 'B1',
    title: 'Le temps des sucres',
    text:
      'En mars, quand les nuits sont encore froides et que les journées se réchauffent, l’eau d’érable commence à couler. ' +
      'Il en faut environ quarante litres pour obtenir un litre de sirop d’érable. On la fait bouillir pendant des heures.\n\n' +
      'C’est aussi le moment d’aller à la cabane à sucre. ' +
      'On y mange des œufs, du jambon, des crêpes, puis de la tire : du sirop chaud versé sur la neige. ' +
      'Cette coutume vient en partie des Autochtones, qui connaissaient l’eau d’érable bien avant l’arrivée des Européens.',
    questions: [
      {
        prompt: 'À quelle condition l’eau d’érable coule-t-elle ?',
        choices: [
          'S’il fait froid la nuit et plus doux le jour',
          'S’il neige beaucoup et qu’il fait froid le jour',
          'S’il fait chaud jour et nuit',
          'S’il pleut en mars',
        ],
        answer: 0,
        explanation: '« Quand les nuits sont encore froides et que les journées se réchauffent, l’eau d’érable commence à couler. »',
      },
      {
        prompt: 'Pourquoi le sirop est-il long à produire ?',
        choices: [
          'Il faut faire bouillir beaucoup d’eau d’érable',
          'Il faut attendre que la neige ait complètement fondu',
          'Les arbres sont rares',
          'Il doit geler plusieurs jours',
        ],
        answer: 0,
        explanation: '« Il en faut environ quarante litres pour obtenir un litre de sirop d’érable. On la fait bouillir pendant des heures. »',
      },
      {
        prompt: 'Que dit le texte de l’origine de cette tradition ?',
        choices: [
          'Elle doit beaucoup aux peuples autochtones',
          'Elle vient d’Europe',
          'Elle est arrivée au Canada avec les Européens',
          'Personne ne la connaît',
        ],
        answer: 0,
        explanation: '« Cette coutume vient en partie des Autochtones, qui connaissaient l’eau d’érable bien avant l’arrivée des Européens. »',
      },
    ],
  },
  {
    id: 'r058',
    level: 'B1',
    title: 'Faut-il une assurance habitation ?',
    text:
      'Beaucoup de locataires pensent que l’assurance du propriétaire les protège. ' +
      'C’est faux : elle couvre l’immeuble, pas vos affaires. En cas d’incendie ou de vol, vous perdez tout.\n\n' +
      'Une assurance habitation coûte en général entre vingt et trente dollars par mois. ' +
      'Elle paie aussi les dégâts que vous causez aux autres, par exemple si votre bain déborde chez le voisin d’en dessous.\n\n' +
      'Un conseil : prenez en photo vos objets de valeur et gardez les factures dans un courriel. ' +
      'Si un problème survient, le remboursement sera beaucoup plus rapide.',
    questions: [
      {
        prompt: 'Quelle erreur font beaucoup de locataires ?',
        choices: [
          'Ils se croient protégés par l’assurance du propriétaire',
          'Ils paient une assurance pour l’immeuble et une autre pour eux',
          'Ils oublient de payer le loyer',
          'Ils assurent l’immeuble',
        ],
        answer: 0,
        explanation: '« Beaucoup de locataires pensent que l’assurance du propriétaire les protège. C’est faux ».',
      },
      {
        prompt: 'Que couvre aussi cette assurance ?',
        choices: ['Les dommages causés à un voisin', 'Le loyer en cas de chômage', 'Les travaux de rénovation', 'La facture d’électricité'],
        answer: 0,
        explanation: '« Elle paie aussi les dégâts que vous causez aux autres ».',
      },
      {
        prompt: 'Pourquoi prendre des photos ?',
        choices: ['Pour être remboursé plus vite', 'Pour vendre ses objets', 'Pour payer moins cher', 'Pour les montrer au propriétaire'],
        answer: 0,
        explanation: '« Si un problème survient, le remboursement sera beaucoup plus rapide. »',
      },
    ],
  },
  {
    id: 'r059',
    level: 'B1',
    title: 'Mal au dos au bureau',
    text:
      'Rester assis huit heures par jour n’est pas naturel. Le dos, le cou et parfois un genou finissent par protester. ' +
      'Faut-il acheter une chaise très chère ? ' +
      'Pas forcément, répond une physiothérapeute : « La meilleure position, c’est la prochaine. » ' +
      'Autrement dit, il faut surtout bouger.\n\nElle conseille une pause de deux minutes toutes les demi-heures. ' +
      'Levez-vous pour téléphoner, allez voir un collègue au lieu de lui écrire. Placez aussi l’écran à la hauteur des yeux.\n\n' +
      'Si la douleur dure plus de six semaines, consultez un spécialiste.',
    questions: [
      {
        prompt: 'Que veut dire « La meilleure position, c’est la prochaine » ?',
        choices: [
          'Il faut changer souvent de position',
          'Il faut attendre avant de s’asseoir',
          'Il faut une nouvelle chaise',
          'Il faut rester droit',
        ],
        answer: 0,
        explanation: '« Autrement dit, il faut surtout bouger. »',
      },
      {
        prompt: 'Quel exemple de mouvement donne-t-elle ?',
        choices: ['Aller parler à un collègue', 'Faire du sport le midi', 'Porter des dossiers', 'Travailler debout toute la journée'],
        answer: 0,
        explanation: '« Allez voir un collègue au lieu de lui écrire. »',
      },
      {
        prompt: 'Quand faut-il consulter ?',
        choices: ['Quand le mal continue longtemps', 'Dès la première douleur', 'Une fois par an', 'Quand on change de chaise'],
        answer: 0,
        explanation: '« Si la douleur dure plus de six semaines, consultez un spécialiste. »',
      },
    ],
  },
  {
    id: 'r060',
    level: 'B1',
    title: 'Première déclaration de revenus',
    text:
      'Au Canada, la plupart des gens remplissent leur déclaration de revenus avant le 30 avril. ' +
      'Même si vous avez gagné très peu, faites-la : c’est elle qui permet de recevoir certaines prestations, comme l’allocation pour les enfants.\n\n' +
      'Vous n’avez pas besoin d’être un expert. Des bénévoles offrent une aide gratuite dans les bibliothèques en mars et en avril. ' +
      'Il suffit d’apporter vos feuillets et une pièce d’identité.\n\n' +
      'Si trop d’impôt a été prélevé sur votre paie, vous recevrez un remboursement, souvent en moins de deux semaines quand la déclaration est faite en ligne.',
    questions: [
      {
        prompt: 'Pourquoi faire une déclaration même avec un petit revenu ?',
        choices: [
          'Pour avoir droit à certaines aides',
          'Pour récupérer l’argent donné aux bénévoles',
          'Pour obtenir un emploi',
          'Pour éviter les bibliothèques',
        ],
        answer: 0,
        explanation: '« C’est elle qui permet de recevoir certaines prestations, comme l’allocation pour les enfants. »',
      },
      {
        prompt: 'Où peut-on se faire aider ?',
        choices: ['Dans une bibliothèque', 'À la banque', 'Chez son employeur', 'À l’école des enfants'],
        answer: 0,
        explanation: '« Des bénévoles offrent une aide gratuite dans les bibliothèques en mars et en avril. »',
      },
      {
        prompt: 'Quand le remboursement arrive-t-il plus vite ?',
        choices: ['Quand on déclare par Internet', 'Quand on envoie une lettre', 'Quand on attend le 30 avril', 'Quand on paie un expert'],
        answer: 0,
        explanation: '« Souvent en moins de deux semaines quand la déclaration est faite en ligne. »',
      },
    ],
  },
  {
    id: 'r061',
    level: 'B1',
    title: 'Devenir tuteur',
    text:
      'L’école secondaire du quartier cherche des étudiants pour aider des élèves de 12 à 14 ans, deux soirs par semaine. ' +
      'Chaque tuteur accompagne trois jeunes dans une matière qu’il connaît bien.\n\n' +
      '« Au début, je croyais que je devais tout savoir, raconte Inès, 20 ans. En fait, on me demande surtout d’écouter. ' +
      'Une élève m’a dit qu’elle n’osait jamais poser de questions en classe. Après deux mois, elle levait la main. ' +
      'Ce n’est pas la grammaire qui lui manquait, c’est la confiance en soi. »\n\nLe poste est payé 19 $ l’heure. ' +
      'Aucune expérience exigée.',
    questions: [
      {
        prompt: 'Qui peut devenir tuteur ?',
        choices: ['Un étudiant sans expérience', 'Un professeur à la retraite', 'Un élève de 13 ans', 'Un parent d’élève'],
        answer: 0,
        explanation: '« L’école secondaire du quartier cherche des étudiants » ; « Aucune expérience exigée. »',
      },
      {
        prompt: 'Qu’a découvert Inès ?',
        choices: [
          'Écouter est plus important que tout savoir',
          'Il faut connaître parfaitement toutes les matières',
          'La grammaire est trop difficile',
          'Le travail est mal payé',
        ],
        answer: 0,
        explanation: '« En fait, on me demande surtout d’écouter. » « En fait » corrige une première idée.',
      },
      {
        prompt: 'Quel progrès l’élève a-t-elle fait ?',
        choices: ['Elle participe en classe', 'Elle a de meilleures notes en grammaire', 'Elle aide les autres élèves', 'Elle est devenue tutrice'],
        answer: 0,
        explanation: '« Après deux mois, elle levait la main. » Avant, elle n’osait pas poser de questions.',
      },
    ],
  },
  {
    id: 'r062',
    level: 'B1',
    title: 'Aimer l’hiver',
    text:
      '« Il n’y a pas de mauvais temps, seulement de mauvais vêtements », dit un proverbe nordique. ' +
      'Pour les nouveaux arrivants, le premier hiver est pourtant un choc.\n\nLe meilleur remède est de sortir. ' +
      'Le patinage est l’activité la plus accessible : beaucoup de patinoires extérieures sont gratuites, et on peut louer l’équipement. ' +
      'La raquette ne demande aucune technique ; si vous savez marcher, vous savez faire de la raquette. ' +
      'Le ski de fond est plus exigeant, mais il réchauffe tout le corps.\n\n' +
      'Commencez par de petites sorties d’une demi-heure, et gardez toujours une paire de mitaines sèches dans votre sac.',
    questions: [
      {
        prompt: 'Que signifie le proverbe ?',
        choices: [
          'On supporte le froid si on est bien habillé',
          'Il ne fait jamais froid dans le Nord',
          'Il faut rester chez soi quand il fait mauvais temps',
          'Les vêtements coûtent trop cher',
        ],
        answer: 0,
        explanation: '« Il n’y a pas de mauvais temps, seulement de mauvais vêtements ».',
      },
      {
        prompt: 'Quelle activité convient à ceux qui n’ont jamais fait de sport d’hiver ?',
        choices: ['La raquette', 'Le ski de fond', 'Le hockey', 'La planche à neige'],
        answer: 0,
        explanation: '« La raquette ne demande aucune technique ; si vous savez marcher, vous savez faire de la raquette. »',
      },
      {
        prompt: 'Que conseille le texte aux débutants ?',
        choices: ['De sortir peu de temps au début', 'D’acheter tout l’équipement', 'De prendre un cours', 'D’attendre le printemps'],
        answer: 0,
        explanation: '« Commencez par de petites sorties d’une demi-heure ».',
      },
    ],
  },
  {
    id: 'r063',
    level: 'B1',
    title: 'Un appartement trop froid',
    text:
      'Monsieur Gagnon,\n\nJe vous écris au sujet de mon appartement, au 15, rue des Pins. ' +
      'Depuis novembre, il fait à peine 16 degrés dans la chambre, même avec le chauffage au maximum. ' +
      'L’isolation des fenêtres est en mauvais état et je sens le vent passer.\n\n' +
      'Je vous en ai parlé deux fois par téléphone, sans résultat. ' +
      'Je vous demande donc de faire réparer les fenêtres avant le 15 janvier. ' +
      'Passé cette date, je serai obligée de déposer une plainte.\n\nJ’espère que nous trouverons une solution ensemble. ' +
      'Je suis chez moi tous les soirs après 18 h.\n\nClaire Dubois',
    questions: [
      {
        prompt: 'Quel est le problème ?',
        choices: [
          'L’air froid passe par les fenêtres',
          'Le chauffage est en panne depuis novembre',
          'Le loyer a augmenté',
          'Le voisin fait du bruit',
        ],
        answer: 0,
        explanation: '« L’isolation des fenêtres est en mauvais état et je sens le vent passer. » Le chauffage, lui, fonctionne.',
      },
      {
        prompt: 'Pourquoi Claire écrit-elle une lettre ?',
        choices: ['Ses appels n’ont rien donné', 'Elle veut déménager', 'Elle n’a pas le numéro du propriétaire', 'C’est sa première demande'],
        answer: 0,
        explanation: '« Je vous en ai parlé deux fois par téléphone, sans résultat. »',
      },
      {
        prompt: 'Que fera-t-elle si rien ne change ?',
        choices: ['Elle portera plainte', 'Elle arrêtera de payer', 'Elle réparera elle-même', 'Elle quittera l’appartement'],
        answer: 0,
        explanation: '« Passé cette date, je serai obligée de déposer une plainte. »',
      },
    ],
  },
  {
    id: 'r064',
    level: 'B1',
    title: 'Bien manger sans se priver',
    text:
      'Les régimes promettent souvent de faire maigrir en deux semaines. ' +
      'Le problème, expliquent les nutritionnistes, c’est ce qui se passe après : beaucoup de gens reprennent le poids perdu en quelques années, parfois davantage.\n\n' +
      'Une alimentation équilibrée est moins spectaculaire, mais elle dure. ' +
      'L’idée est simple : la moitié de l’assiette pour les légumes, un quart pour les protéines, un quart pour les céréales. ' +
      'Aucun aliment n’est interdit. Le chocolat n’est pas un ennemi ; c’est la quantité qui compte.\n\n' +
      'Dernier conseil : mangez lentement et sans écran. ' +
      'Le cerveau a besoin de vingt minutes pour comprendre que vous n’avez plus faim.',
    questions: [
      {
        prompt: 'Quel est le défaut des régimes ?',
        choices: ['Leur effet ne dure pas', 'Ils coûtent cher', 'Ils sont interdits aux enfants', 'Ils prennent trop de temps'],
        answer: 0,
        explanation: '« Beaucoup de gens reprennent le poids perdu en quelques années, parfois davantage. »',
      },
      {
        prompt: 'Que dit le texte au sujet du chocolat ?',
        choices: ['On peut en manger raisonnablement', 'Il faut l’éviter pendant un régime', 'Il fait maigrir', 'Il remplace un repas'],
        answer: 0,
        explanation: '« Le chocolat n’est pas un ennemi ; c’est la quantité qui compte. »',
      },
      {
        prompt: 'Pourquoi faut-il manger lentement ?',
        choices: [
          'La sensation de faim disparaît avec un délai',
          'La nourriture est meilleure',
          'On passe plus de temps en famille',
          'Les légumes sont difficiles à digérer',
        ],
        answer: 0,
        explanation: '« Le cerveau a besoin de vingt minutes pour comprendre que vous n’avez plus faim. »',
      },
    ],
  },
  {
    id: 'r065',
    level: 'B1',
    title: 'Préparer la rentrée à petit prix',
    text:
      'Chaque année, la rentrée pèse lourd dans un budget familial : cahiers, vêtements, frais scolaires. ' +
      'Voici comment limiter les dégâts.\n\nAvant d’acheter, faites l’inventaire. ' +
      'Un cahier à moitié vide, des ciseaux ou un sac encore solide peuvent servir une deuxième année. ' +
      'Comparez ensuite les prix : les soldes commencent souvent à la fin de juillet, et non à la fin d’août.\n\n' +
      'Pensez aussi aux échanges entre parents. ' +
      'Dans plusieurs écoles, une association organise une journée où chacun apporte les vêtements devenus trop petits et repart avec d’autres. ' +
      'C’est gratuit, et les enfants s’amusent à choisir.',
    questions: [
      {
        prompt: 'Que faut-il faire en premier ?',
        choices: ['Vérifier ce qu’on a déjà', 'Aller dans les magasins', 'Attendre la fin d’août', 'Demander de l’argent à l’école'],
        answer: 0,
        explanation: '« Avant d’acheter, faites l’inventaire. » Faire l’inventaire = regarder et compter ce qu’on a.',
      },
      {
        prompt: 'Quand trouve-t-on les meilleurs prix ?',
        choices: ['À la fin de juillet', 'À la fin d’août', 'En septembre', 'Le jour de la rentrée'],
        answer: 0,
        explanation: '« Les soldes commencent souvent à la fin de juillet, et non à la fin d’août. »',
      },
      {
        prompt: 'En quoi consiste la journée d’échange ?',
        choices: [
          'À donner des vêtements et à en prendre d’autres',
          'À vendre des cahiers usagés',
          'À acheter ensemble des vêtements moins chers en solde',
          'À réparer des sacs',
        ],
        answer: 0,
        explanation: '« Chacun apporte les vêtements devenus trop petits et repart avec d’autres. »',
      },
    ],
  },
  {
    id: 'r066',
    level: 'B1',
    title: 'Apprentie électricienne',
    text:
      'Mélissa a 23 ans et elle est apprentie électricienne. Sur le chantier, elle est la seule femme parmi quinze hommes. ' +
      '« Le premier jour, on m’a demandé si je venais livrer le café », se souvient-elle en riant.\n\n' +
      'Elle a abandonné l’université après un an : elle s’ennuyait devant un ordinateur. ' +
      'Aujourd’hui, elle apprend un métier où il manque du monde, et elle est payée pendant sa formation. ' +
      '« J’aime voir le résultat le soir : la lumière s’allume, et c’est grâce à moi. »\n\n' +
      'Son conseil aux jeunes femmes : « Posez toutes vos questions. Le savoir-faire, personne ne naît avec. »',
    questions: [
      {
        prompt: 'Que montre l’anecdote du café ?',
        choices: [
          'On ne la prenait pas pour une électricienne',
          'Ses collègues l’ont bien accueillie dès le début',
          'Elle travaillait dans un café',
          'Elle est arrivée en retard',
        ],
        answer: 0,
        explanation: '« On m’a demandé si je venais livrer le café » : on n’imaginait pas une femme électricienne.',
      },
      {
        prompt: 'Pourquoi a-t-elle quitté l’université ?',
        choices: ['Elle s’ennuyait', 'Elle avait échoué', 'C’était trop cher', 'Elle était malade'],
        answer: 0,
        explanation: '« Elle a abandonné l’université après un an : elle s’ennuyait devant un ordinateur. »',
      },
      {
        prompt: 'Que veut-elle dire par sa dernière phrase ?',
        choices: ['Tout le monde doit apprendre', 'Certains ont un talent naturel', 'Il faut commencer très jeune', 'Les questions dérangent'],
        answer: 0,
        explanation: '« Le savoir-faire, personne ne naît avec. »',
      },
    ],
  },
  {
    id: 'r067',
    level: 'B1',
    title: 'Une place en garderie',
    text:
      'Trouver une place en garderie demande de la patience. Dans certaines villes, la liste d’attente dépasse un an. ' +
      'C’est pourquoi on conseille de s’inscrire dès la grossesse.\n\nL’inscription se fait en ligne et elle est gratuite. ' +
      'Chaque garderie fixe ses critères : certaines donnent la priorité aux frères et sœurs, d’autres aux familles du quartier. ' +
      'Mettez votre dossier à jour tous les six mois ; sinon, il peut être supprimé.\n\n' +
      'En attendant, renseignez-vous sur les garderies en milieu familial : une personne accueille chez elle un petit groupe d’enfants. ' +
      'Les places s’y libèrent plus souvent.',
    questions: [
      {
        prompt: 'Quand faut-il s’inscrire ?',
        choices: ['Avant la naissance de l’enfant', 'Quand l’enfant a un an', 'Six mois avant de travailler', 'À la rentrée'],
        answer: 0,
        explanation: '« On conseille de s’inscrire dès la grossesse. »',
      },
      {
        prompt: 'Que risque-t-on si on oublie son dossier ?',
        choices: ['Il peut être effacé', 'Il devient payant', 'Il est envoyé à une autre ville', 'Rien du tout'],
        answer: 0,
        explanation: '« Mettez votre dossier à jour tous les six mois ; sinon, il peut être supprimé. »',
      },
      {
        prompt: 'Quel est l’avantage des garderies en milieu familial ?',
        choices: [
          'On y trouve plus facilement une place',
          'Elles donnent la priorité aux frères et sœurs',
          'Elles acceptent tous les âges',
          'Elles sont ouvertes la nuit',
        ],
        answer: 0,
        explanation: '« Les places s’y libèrent plus souvent. »',
      },
    ],
  },
  {
    id: 'r068',
    level: 'B1',
    title: 'Le café qui répare tout',
    text:
      'Un grille-pain en panne ? Ne le jetez pas ! ' +
      'Le premier samedi du mois, des bénévoles s’installent au centre communautaire pour réparer votre appareil avec vous. ' +
      'Vous payez seulement les pièces et, si vous voulez, un café.\n\nAttention, personne ne travaille à votre place. ' +
      '« Le but est d’apprendre, précise Louis, un ancien mécanicien. Les gens arrivent persuadés qu’ils sont nuls en bricolage. ' +
      'Deux heures plus tard, ils repartent avec un tournevis et un grand sourire. »\n\n' +
      'L’an dernier, 340 objets ont évité la poubelle. Seul un sur cinq n’a pas pu être sauvé.',
    questions: [
      {
        prompt: 'Que doit faire la personne qui apporte un objet ?',
        choices: ['Participer à la réparation', 'Payer le bénévole', 'Laisser l’objet une semaine', 'Acheter un appareil neuf'],
        answer: 0,
        explanation: '« Attention, personne ne travaille à votre place. » On répare « avec vous ».',
      },
      {
        prompt: 'Quel est l’objectif principal, selon Louis ?',
        choices: ['Transmettre des connaissances', 'Vendre du café', 'Trouver des clients', 'Vendre moins cher des appareils réparés'],
        answer: 0,
        explanation: '« Le but est d’apprendre ».',
      },
      {
        prompt: 'Quel est le résultat de l’année ?',
        choices: ['La plupart des objets ont été réparés', 'La moitié des objets a été jetée', 'Peu de gens sont venus', 'Aucun objet n’a été sauvé'],
        answer: 0,
        explanation: '« Seul un sur cinq n’a pas pu être sauvé » : quatre sur cinq ont donc été réparés.',
      },
    ],
  },
  {
    id: 'r069',
    level: 'B1',
    title: 'Le retour des jeux de société',
    text:
      'On les croyait oubliés dans une armoire. ' +
      'Pourtant, les ventes augmentent, et on trouve maintenant des cafés où, pour quelques dollars, on peut essayer un jeu de société parmi des centaines.\n\n' +
      '« Mes enfants passent leur journée devant un écran, et moi aussi, avoue Hélène. ' +
      'Le vendredi, on range les téléphones dans un panier et on joue. » Au début, son fils de 15 ans refusait. ' +
      'Il est maintenant le premier à sortir la boîte.\n\nUn psychologue y voit un avantage inattendu : on apprend à perdre. ' +
      'Dans un jeu vidéo, on recommence tout de suite ; autour d’une table, il faut supporter sa défaite devant les autres.',
    questions: [
      {
        prompt: 'Que fait la famille d’Hélène le vendredi ?',
        choices: ['Elle joue sans téléphone', 'Elle va au café', 'Elle regarde un film', 'Elle joue en ligne'],
        answer: 0,
        explanation: '« Le vendredi, on range les téléphones dans un panier et on joue. »',
      },
      {
        prompt: 'Comment le fils a-t-il évolué ?',
        choices: ['Il aime maintenant ces soirées', 'Il refuse toujours de jouer', 'Il préfère les jeux vidéo', 'Il joue seul'],
        answer: 0,
        explanation: '« Il est maintenant le premier à sortir la boîte. » Au début, il refusait.',
      },
      {
        prompt: 'Quel avantage le psychologue voit-il ?',
        choices: ['On apprend à accepter l’échec', 'On devient plus rapide', 'On apprend à gagner', 'On améliore sa vue'],
        answer: 0,
        explanation: '« On apprend à perdre » : « il faut supporter sa défaite devant les autres ».',
      },
    ],
  },
  {
    id: 'r070',
    level: 'B1',
    title: 'Réviser avant un examen',
    text:
      'Relire ses notes dix fois donne l’impression de bien les connaître. ' +
      'C’est un piège : reconnaître une page n’est pas la même chose que s’en souvenir.\n\n' +
      'La méthode la plus efficace est de se tester. Fermez le livre et essayez de tout redire de mémoire. ' +
      'C’est plus fatigant, et c’est justement pour cela que ça marche. ' +
      'Il vaut mieux aussi réviser un peu plusieurs jours de suite que tout mémoriser la veille.\n\nEnfin, dormez. ' +
      'Pendant le sommeil, le cerveau classe ce qu’il a appris. ' +
      'Une nuit blanche avant un examen fait souvent perdre plus de points qu’elle n’en fait gagner.',
    questions: [
      {
        prompt: 'Pourquoi relire est-il un piège ?',
        choices: [
          'On croit savoir, mais on reconnaît seulement',
          'On oublie de vérifier si ses notes contiennent des erreurs',
          'Les notes contiennent des erreurs',
          'On s’endort',
        ],
        answer: 0,
        explanation: '« Reconnaître une page n’est pas la même chose que s’en souvenir. »',
      },
      {
        prompt: 'Que faut-il faire à la place ?',
        choices: ['Essayer de répondre sans regarder', 'Copier ses notes', 'Lire à voix haute', 'Étudier avec de la musique'],
        answer: 0,
        explanation: '« Fermez le livre et essayez de tout redire de mémoire. »',
      },
      {
        prompt: 'Que pense l’auteur d’une nuit sans sommeil ?',
        choices: ['Elle fait plus de mal que de bien', 'Elle est parfois nécessaire', 'Elle aide à mémoriser', 'Elle n’a aucun effet'],
        answer: 0,
        explanation: '« Une nuit blanche avant un examen fait souvent perdre plus de points qu’elle n’en fait gagner. »',
      },
    ],
  },
  {
    id: 'r071',
    level: 'B1',
    title: 'Voyager en train : conditions',
    text:
      'Votre billet est valable pour le train indiqué seulement. ' +
      'Vous pouvez l’échanger sans frais jusqu’à 24 heures avant le départ ; après, il faut payer 30 $. ' +
      'Le tarif « Évasion », moins cher, ne peut être ni échangé ni remboursé.\n\n' +
      'Un aller-retour acheté en une seule fois donne droit à un rabais de 10 %.\n\n' +
      'Chaque voyageur peut emporter une valise et un petit sac. ' +
      'Pour une valise supplémentaire, présentez-vous au comptoir une heure avant le départ. ' +
      'Les vélos sont acceptés de mai à octobre, sur réservation.',
    questions: [
      {
        prompt: 'Que peut-on faire avec un billet « Évasion » ?',
        choices: ['Prendre uniquement le train prévu', 'Changer de date gratuitement', 'Demander un remboursement', 'Emporter deux valises'],
        answer: 0,
        explanation: 'Ce tarif « ne peut être ni échangé ni remboursé » : on ne peut donc rien changer.',
      },
      {
        prompt: 'Comment obtenir un rabais ?',
        choices: [
          'En achetant l’aller et le retour ensemble',
          'En réservant son billet au comptoir une heure avant',
          'En voyageant en octobre',
          'En partant sans valise',
        ],
        answer: 0,
        explanation: '« Un aller-retour acheté en une seule fois donne droit à un rabais de 10 %. »',
      },
      {
        prompt: 'Que doit faire une personne qui a deux valises ?',
        choices: ['Arriver une heure avant le départ', 'Payer 30 $ et envoyer la valise la veille', 'Voyager en été', 'Réserver un vélo'],
        answer: 0,
        explanation: '« Pour une valise supplémentaire, présentez-vous au comptoir une heure avant le départ. »',
      },
    ],
  },
  {
    id: 'r072',
    level: 'B1',
    title: 'Se faire des amis après trente ans',
    text:
      'À l’école, l’amitié vient toute seule. À l’âge adulte, entre le travail et les enfants, c’est une autre histoire. ' +
      'Quand on change de pays, la solitude peut devenir pesante.\n\n' +
      'Une chercheuse a compté : il faut environ cinquante heures passées ensemble pour qu’une connaissance devienne un ami. ' +
      'Un café une fois par mois ne suffit donc pas. ' +
      'Mieux vaut une activité régulière avec les mêmes personnes : une chorale, une équipe sportive, un cours de cuisine.\n\n' +
      'Et si on est timide ? Arrivez dix minutes en avance. Il est plus facile de parler à deux personnes qu’à un groupe déjà formé.',
    questions: [
      {
        prompt: 'Pourquoi un café par mois ne suffit-il pas ?',
        choices: [
          'L’amitié demande beaucoup de temps partagé',
          'Le café coûte trop cher',
          'Les gens sont trop occupés par le travail et les enfants',
          'Il faut être nombreux',
        ],
        answer: 0,
        explanation: '« Il faut environ cinquante heures passées ensemble pour qu’une connaissance devienne un ami. »',
      },
      {
        prompt: 'Quel type d’activité le texte recommande-t-il ?',
        choices: [
          'Une activité fréquente avec le même groupe',
          'Un café avec une personne différente chaque semaine',
          'Un voyage seul',
          'Des rencontres en ligne',
        ],
        answer: 0,
        explanation: '« Mieux vaut une activité régulière avec les mêmes personnes ».',
      },
      {
        prompt: 'Pourquoi une personne timide devrait-elle arriver tôt ?',
        choices: ['Il y a moins de monde', 'Elle peut choisir sa place', 'Elle peut repartir plus tôt', 'Elle aide à préparer la salle'],
        answer: 0,
        explanation: '« Il est plus facile de parler à deux personnes qu’à un groupe déjà formé. »',
      },
    ],
  },
  {
    id: 'r073',
    level: 'B1',
    title: 'Étudier au Canada',
    text:
      'Pour étudier plus de six mois au Canada, il faut en général un permis d’études. ' +
      'Avant de le demander, vous devez être accepté par un établissement reconnu. ' +
      'Le gouvernement veut aussi la preuve que vous pouvez payer les frais de scolarité et votre logement.\n\n' +
      'Commencez tôt : selon le pays, le traitement peut prendre plusieurs mois. ' +
      'Une demande incomplète est souvent refusée ; vérifiez donc chaque document.\n\n' +
      'Un étudiant peut travailler un certain nombre d’heures par semaine pendant la session. ' +
      'Cette limite change parfois : consultez le site officiel plutôt que les forums.',
    questions: [
      {
        prompt: 'Quelle est la première étape ?',
        choices: ['Être admis dans une école', 'Demander le permis', 'Trouver un logement', 'Chercher un emploi'],
        answer: 0,
        explanation: '« Avant de le demander, vous devez être accepté par un établissement reconnu. »',
      },
      {
        prompt: 'Pourquoi certaines demandes sont-elles refusées ?',
        choices: ['Il manque un document', 'Elles arrivent trop tôt', 'L’étudiant a travaillé pendant la session', 'L’école est trop chère'],
        answer: 0,
        explanation: '« Une demande incomplète est souvent refusée ».',
      },
      {
        prompt: 'Où faut-il vérifier les règles sur le travail ?',
        choices: ['Sur le site du gouvernement', 'Sur les forums', 'Auprès d’un employeur', 'Auprès d’autres étudiants'],
        answer: 0,
        explanation: '« Consultez le site officiel plutôt que les forums. »',
      },
    ],
  },
  {
    id: 'r074',
    level: 'B1',
    title: 'Un été à la ferme',
    text:
      'Ferme familiale cherche dix personnes pour la récolte des fraises, du 10 juin au 5 août. ' +
      'Cet emploi saisonnier convient aux étudiants comme aux retraités en forme.\n\n' +
      'Le travail commence à 6 h et se termine à 14 h, pour éviter la chaleur. Il est physique : on reste souvent à genoux. ' +
      'Le salaire est de 18 $ l’heure, avec des heures supplémentaires payées davantage le samedi.\n\n' +
      'Nous logeons gratuitement ceux qui habitent à plus de 50 km. ' +
      'Aucune expérience n’est nécessaire, mais il faut être ponctuel : la récolte n’attend pas.',
    questions: [
      {
        prompt: 'Pourquoi commence-t-on si tôt ?',
        choices: [
          'Parce qu’il fait trop chaud l’après-midi',
          'Parce que les clients arrivent tôt',
          'Parce que les fraises poussent la nuit',
          'Pour laisser les employés étudier l’après-midi',
        ],
        answer: 0,
        explanation: '« Le travail commence à 6 h et se termine à 14 h, pour éviter la chaleur. »',
      },
      {
        prompt: 'Qui peut être logé à la ferme ?',
        choices: ['Une personne qui habite à 80 km', 'Tous les employés', 'Les étudiants seulement', 'Une personne du village'],
        answer: 0,
        explanation: '« Nous logeons gratuitement ceux qui habitent à plus de 50 km. »',
      },
      {
        prompt: 'Quelle qualité est indispensable ?',
        choices: ['Arriver à l’heure', 'Avoir de l’expérience', 'Parler deux langues', 'Savoir conduire'],
        answer: 0,
        explanation: '« Aucune expérience n’est nécessaire, mais il faut être ponctuel ». Ponctuel = qui arrive à l’heure.',
      },
    ],
  },
  {
    id: 'r075',
    level: 'B1',
    title: 'Votre commande est en retard',
    text:
      'Bonjour,\n\nNous vous écrivons au sujet de votre commande du 3 novembre. ' +
      'Un article, la lampe bleue, est en rupture de stock chez notre fournisseur. ' +
      'Le nouveau délai de livraison est de trois semaines.\n\n' +
      'Vous avez trois possibilités : attendre la lampe, choisir une autre couleur, livrée dès demain, ou annuler et être remboursé. ' +
      'Répondez à ce courriel avant vendredi. Sans réponse de votre part, nous garderons la commande telle quelle.\n\n' +
      'Les autres articles partent aujourd’hui, sans frais supplémentaires. ' +
      'Pour nous faire pardonner, voici un rabais de 15 % sur votre prochain achat.\n\nLe service à la clientèle',
    questions: [
      {
        prompt: 'Quel est le problème ?',
        choices: ['Un produit n’est plus disponible', 'Le paiement a été refusé', 'L’adresse est fausse', 'Le colis est perdu'],
        answer: 0,
        explanation: '« La lampe bleue, est en rupture de stock chez notre fournisseur. » En rupture de stock = il n’y en a plus.',
      },
      {
        prompt: 'Que se passera-t-il si le client ne répond pas ?',
        choices: [
          'Il recevra la lampe bleue plus tard',
          'Il sera remboursé',
          'Il recevra la même lampe dans une autre couleur',
          'La commande sera annulée',
        ],
        answer: 0,
        explanation: '« Sans réponse de votre part, nous garderons la commande telle quelle. » Telle quelle = sans rien changer.',
      },
      {
        prompt: 'Quand le reste de la commande sera-t-il envoyé ?',
        choices: ['Le jour même', 'Dans trois semaines', 'Vendredi', 'Avec la lampe'],
        answer: 0,
        explanation: '« Les autres articles partent aujourd’hui, sans frais supplémentaires. »',
      },
    ],
  },
];
