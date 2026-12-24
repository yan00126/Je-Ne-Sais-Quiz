import type { ComprehensionItem } from '../comprehension.ts';

// A2 reading: short everyday documents (notices, ads, messages, schedules), like the first TCF questions.
export const READING_A2: ComprehensionItem[] = [
  {
    id: 'r013',
    level: 'A2',
    title: 'Message de la garderie',
    text:
      'Bonjour aux parents,\n\nLa garderie sera fermée le lundi 9 octobre pour l’Action de grâce. ' +
      'Le vendredi 6, nous organisons une petite fête avec les enfants : chaque enfant peut apporter un fruit à partager. ' +
      'Merci de ne pas envoyer de bonbons ni d’arachides, à cause des allergies.\n\nL’équipe de la garderie Les Petits Pas',
    questions: [
      {
        prompt: 'Pourquoi la garderie est-elle fermée le 9 octobre ?',
        choices: ['Pour des travaux', 'Pour un jour férié', 'Pour une fête avec les enfants', 'À cause d’une tempête'],
        answer: 1,
        explanation: 'L’Action de grâce est un jour férié au Canada. La fête avec les enfants a lieu le vendredi 6, pas le 9.',
      },
      {
        prompt: 'Qu’est-ce que les enfants peuvent apporter le vendredi ?',
        choices: ['Des bonbons', 'Un jouet', 'Un fruit', 'Des arachides'],
        answer: 2,
        explanation: '« Chaque enfant peut apporter un fruit à partager. » Les bonbons et les arachides sont interdits.',
      },
      {
        prompt: 'Qui a écrit ce message ?',
        choices: ['Un parent', 'L’équipe de la garderie', 'La ville', 'Un enfant'],
        answer: 1,
        explanation: 'Le message est signé « L’équipe de la garderie Les Petits Pas » et commence par « Bonjour aux parents ».',
      },
    ],
  },
  {
    id: 'r014',
    level: 'A2',
    title: 'Horaire de la bibliothèque',
    text:
      'Bibliothèque municipale – Horaire d’hiver\n\nLundi : fermé\nMardi au vendredi : 10 h à 20 h\nSamedi et dimanche : 10 h à 17 h\n\n' +
      'Le prêt de livres est gratuit pour les résidents de la ville. Il faut présenter une preuve d’adresse pour obtenir une carte. ' +
      'Vous pouvez emprunter dix documents pour trois semaines.',
    questions: [
      {
        prompt: 'Quel jour la bibliothèque est-elle fermée ?',
        choices: ['Le lundi', 'Le mardi', 'Le samedi', 'Le dimanche'],
        answer: 0,
        explanation: '« Lundi : fermé. »',
      },
      {
        prompt: 'Que faut-il pour obtenir une carte de bibliothèque ?',
        choices: ['Payer dix dollars', 'Une preuve d’adresse', 'Un passeport', 'Une photo'],
        answer: 1,
        explanation: '« Il faut présenter une preuve d’adresse pour obtenir une carte. » Le prêt est gratuit.',
      },
      {
        prompt: 'Combien de temps peut-on garder un livre ?',
        choices: ['Une semaine', 'Dix jours', 'Deux semaines', 'Trois semaines'],
        answer: 3,
        explanation: '« Dix documents pour trois semaines » : dix est le nombre de documents, pas la durée.',
      },
    ],
  },
  {
    id: 'r015',
    level: 'A2',
    title: 'Texto d’une amie',
    text:
      'Salut Léa ! Je suis désolée, je ne pourrai pas venir au cinéma ce soir. Mon fils a de la fièvre et je reste avec lui. ' +
      'Est-ce qu’on peut y aller samedi après-midi à la place ? Je t’invite au café après le film pour me faire pardonner. Bisous, Nadia',
    questions: [
      {
        prompt: 'Pourquoi Nadia annule-t-elle ?',
        choices: ['Elle doit travailler', 'Son fils est malade', 'Elle n’aime pas le film', 'Elle est fatiguée'],
        answer: 1,
        explanation: '« Mon fils a de la fièvre et je reste avec lui. » Avoir de la fièvre = être malade.',
      },
      {
        prompt: 'Que propose Nadia ?',
        choices: ['D’aller au cinéma samedi', 'De regarder un film chez elle', 'D’aller au restaurant ce soir', 'D’annuler le café'],
        answer: 0,
        explanation: '« Est-ce qu’on peut y aller samedi après-midi à la place ? » « Y » = au cinéma.',
      },
      {
        prompt: 'Que fera Nadia pour s’excuser ?',
        choices: ['Elle paiera le billet de cinéma', 'Elle invitera Léa au café', 'Elle préparera un souper', 'Elle offrira un cadeau'],
        answer: 1,
        explanation: '« Je t’invite au café après le film pour me faire pardonner. » Se faire pardonner = s’excuser.',
      },
    ],
  },
  {
    id: 'r016',
    level: 'A2',
    title: 'Avis de la ville : déneigement',
    text:
      'Opération de déneigement cette nuit\n\nLe déneigement de votre rue aura lieu cette nuit entre 19 h et 7 h. ' +
      'Il est interdit de stationner dans la rue pendant ces heures. Les voitures mal garées seront remorquées aux frais du propriétaire. ' +
      'Des places sont disponibles gratuitement dans le stationnement de l’aréna.',
    questions: [
      {
        prompt: 'Qu’est-ce qui est interdit cette nuit ?',
        choices: ['Marcher sur le trottoir', 'Stationner dans la rue', 'Sortir après 19 h', 'Utiliser l’aréna'],
        answer: 1,
        explanation: '« Il est interdit de stationner dans la rue pendant ces heures. »',
      },
      {
        prompt: 'Que se passe-t-il si une voiture reste dans la rue ?',
        choices: ['Elle sera déneigée', 'Le conducteur recevra un avertissement', 'Elle sera remorquée', 'Rien'],
        answer: 2,
        explanation: '« Remorquer » = emmener une voiture avec une dépanneuse. « Aux frais du propriétaire » : c’est lui qui paie.',
      },
      {
        prompt: 'Où peut-on laisser sa voiture ?',
        choices: ['Dans le stationnement de l’aréna', 'Devant sa maison', 'Dans une autre rue', 'Au garage municipal, en payant'],
        answer: 0,
        explanation: '« Des places sont disponibles gratuitement dans le stationnement de l’aréna. »',
      },
    ],
  },
  {
    id: 'r017',
    level: 'A2',
    title: 'Offre d’emploi : épicerie',
    text:
      'L’épicerie Chez Martin cherche un caissier ou une caissière à temps partiel. ' +
      'Horaire : jeudi et vendredi soir, et samedi toute la journée. Salaire : 17,50 $ de l’heure. ' +
      'Aucune expérience nécessaire, formation sur place. Vous devez parler français et un peu anglais. ' +
      'Déposez votre CV à la caisse ou envoyez-le à emplois@chezmartin.ca.',
    questions: [
      {
        prompt: 'Quel type de poste est offert ?',
        choices: ['Un poste à temps plein', 'Un poste de gérant', 'Un poste à temps partiel', 'Un stage non payé'],
        answer: 2,
        explanation: '« À temps partiel » : seulement quelques jours par semaine.',
      },
      {
        prompt: 'Qu’est-ce qui est demandé aux candidats ?',
        choices: ['De l’expérience en caisse', 'Un diplôme', 'Une voiture', 'De parler français'],
        answer: 3,
        explanation: '« Aucune expérience nécessaire », mais « vous devez parler français et un peu anglais ».',
      },
      {
        prompt: 'Comment peut-on postuler ?',
        choices: ['Par téléphone', 'En remettant son CV au magasin ou par courriel', 'En remplissant un formulaire en ligne', 'En se présentant à une entrevue samedi'],
        answer: 1,
        explanation: '« Déposez votre CV à la caisse ou envoyez-le à emplois@chezmartin.ca. » Postuler = poser sa candidature.',
      },
    ],
  },
  {
    id: 'r018',
    level: 'A2',
    title: 'Rappel de rendez-vous',
    text:
      'Clinique dentaire Sourire\n\nRappel : vous avez un rendez-vous le mercredi 15 novembre à 14 h 30 avec la Dre Tremblay. ' +
      'Merci d’arriver dix minutes à l’avance et d’apporter votre carte d’assurance. ' +
      'Pour annuler, appelez-nous au moins 24 heures avant, sinon des frais de 50 $ s’appliquent.',
    questions: [
      {
        prompt: 'À quelle heure faut-il arriver ?',
        choices: ['À 14 h', 'À 14 h 20', 'À 14 h 30', 'À 14 h 40'],
        answer: 1,
        explanation: 'Le rendez-vous est à 14 h 30 et il faut « arriver dix minutes à l’avance » : 14 h 20.',
      },
      {
        prompt: 'Que se passe-t-il si on annule le matin même ?',
        choices: ['On doit payer 50 $', 'On perd sa carte d’assurance', 'Le rendez-vous est déplacé', 'Rien, c’est gratuit'],
        answer: 0,
        explanation: 'Il faut annuler « au moins 24 heures avant, sinon des frais de 50 $ s’appliquent ».',
      },
      {
        prompt: 'Que faut-il apporter au rendez-vous ?',
        choices: ['Sa carte d’assurance', '50 $', 'Une pièce d’identité avec photo', 'Une ordonnance'],
        answer: 0,
        explanation: '« Merci […] d’apporter votre carte d’assurance. » Les 50 $ sont des frais d’annulation.',
      },
    ],
  },
  {
    id: 'r019',
    level: 'A2',
    title: 'Cours de français gratuits',
    text:
      'Le centre communautaire du quartier offre des cours de français gratuits pour les nouveaux arrivants. ' +
      'Les cours ont lieu le lundi et le mercredi, de 18 h 30 à 20 h 30. Un service de garde est offert pour les enfants de 3 à 10 ans. ' +
      'Inscription obligatoire avant le 30 août, en personne, avec une pièce d’identité.',
    questions: [
      {
        prompt: 'À qui s’adressent ces cours ?',
        choices: ['Aux enfants', 'Aux nouveaux arrivants', 'Aux enseignants', 'Aux touristes'],
        answer: 1,
        explanation: '« Des cours de français gratuits pour les nouveaux arrivants. »',
      },
      {
        prompt: 'Qu’est-ce qui est proposé aux parents ?',
        choices: ['Un repas', 'Un transport', 'Un service de garde', 'Un dictionnaire'],
        answer: 2,
        explanation: '« Un service de garde est offert pour les enfants » : quelqu’un s’occupe des enfants pendant le cours.',
      },
      {
        prompt: 'Comment s’inscrire ?',
        choices: ['En ligne', 'Par téléphone', 'Le premier jour du cours', 'Sur place, avec une pièce d’identité'],
        answer: 3,
        explanation: '« Inscription obligatoire avant le 30 août, en personne, avec une pièce d’identité. » En personne = sur place.',
      },
    ],
  },
  {
    id: 'r020',
    level: 'A2',
    title: 'Courriel d’un voisin',
    text:
      'Bonjour Madame Chen,\n\nJe pars en vacances au Mexique du 3 au 17 février. ' +
      'Pourriez-vous ramasser mon courrier et arroser mes plantes deux fois par semaine ? ' +
      'Je vous laisse ma clé dans votre boîte aux lettres. Je vous rapporterai un petit souvenir !\n\nMerci beaucoup,\nPaul, appartement 4',
    questions: [
      {
        prompt: 'Combien de temps Paul part-il ?',
        choices: ['Trois jours', 'Une semaine', 'Deux semaines', 'Un mois'],
        answer: 2,
        explanation: 'Du 3 au 17 février : quatorze jours, donc deux semaines.',
      },
      {
        prompt: 'Que demande Paul à Madame Chen ?',
        choices: ['De garder son chat', 'De s’occuper de son courrier et de ses plantes', 'De nettoyer son appartement', 'De l’amener à l’aéroport'],
        answer: 1,
        explanation: '« Ramasser mon courrier et arroser mes plantes. »',
      },
      {
        prompt: 'Comment Madame Chen pourra-t-elle entrer chez Paul ?',
        choices: ['Le concierge ouvrira la porte', 'Paul laissera la porte ouverte', 'La clé sera dans sa boîte aux lettres', 'Elle a déjà une clé'],
        answer: 2,
        explanation: '« Je vous laisse ma clé dans votre boîte aux lettres. » « Votre » = celle de Madame Chen.',
      },
    ],
  },
  {
    id: 'r041',
    level: 'A2',
    title: 'Invitation',
    text:
      'Chers voisins, chères voisines,\n\n' +
      'Le samedi 12 juin, nous fêtons l’anniversaire de notre fille dans le jardin, de 14 h à 19 h. ' +
      'Il y aura de la musique : excusez-nous pour le bruit ! Vous êtes tous les bienvenus pour manger un morceau de gâteau. ' +
      'S’il pleut, la fête aura lieu dans la salle de l’immeuble.\n\nN’achetez pas de cadeau, votre présence suffit.\n\n' +
      'La famille Nguyen, appartement 4',
    questions: [
      {
        prompt: 'Pourquoi la famille s’excuse-t-elle ?',
        choices: ['À cause du bruit', 'À cause de la pluie', 'Parce qu’elle déménage', 'Parce que la salle est petite'],
        answer: 0,
        explanation: '« Il y aura de la musique : excusez-nous pour le bruit ! »',
      },
      {
        prompt: 'Où sera la fête s’il pleut ?',
        choices: ['Dans une salle de l’immeuble', 'Dans l’appartement 4', 'Dans le jardin, comme prévu, sous une tente', 'Elle sera annulée'],
        answer: 0,
        explanation: '« S’il pleut, la fête aura lieu dans la salle de l’immeuble. »',
      },
      {
        prompt: 'Que doivent apporter les voisins ?',
        choices: ['Rien', 'Un cadeau', 'Un gâteau', 'De la musique'],
        answer: 0,
        explanation: '« N’achetez pas de cadeau, votre présence suffit. »',
      },
    ],
  },
  {
    id: 'r042',
    level: 'A2',
    title: 'Chambre à louer',
    text:
      'Grande chambre meublée à louer dans une maison calme, à dix minutes à pied de l’université. Lit, bureau et étagère fournis. ' +
      'Cuisine et salle de bain partagées avec deux étudiantes. Internet et électricité compris. Prix : 650 $ par mois.\n\n' +
      'Nous cherchons une personne propre et non-fumeuse. Les animaux ne sont pas acceptés.\n\nLibre le 1er septembre. ' +
      'Pour visiter, envoyez un texto à Sophie : 555-0142.',
    questions: [
      {
        prompt: 'Qu’est-ce qu’il faut partager ?',
        choices: ['La cuisine', 'La chambre', 'Le bureau', 'L’étagère'],
        answer: 0,
        explanation: '« Cuisine et salle de bain partagées avec deux étudiantes. »',
      },
      {
        prompt: 'Qui ne peut pas louer cette chambre ?',
        choices: ['Une personne qui a un chat', 'Une étudiante', 'Une personne qui n’a pas de meubles', 'Une personne qui travaille'],
        answer: 0,
        explanation: '« Les animaux ne sont pas acceptés. »',
      },
      {
        prompt: 'Comment faut-il contacter Sophie ?',
        choices: ['Par message sur son téléphone', 'Par courriel', 'En allant directement à la maison', 'À l’université'],
        answer: 0,
        explanation: '« Pour visiter, envoyez un texto à Sophie ». Un texto = un message écrit sur le téléphone.',
      },
    ],
  },
  {
    id: 'r043',
    level: 'A2',
    title: 'Navette de l’aéroport',
    text:
      'Navette centre-ville – aéroport\n\nDépart toutes les 30 minutes, de 4 h à 23 h. Durée du trajet : environ 45 minutes. ' +
      'À l’heure de pointe, prévoyez 20 minutes de plus.\n\nAller simple : 11 $. Gratuit pour les enfants de moins de 5 ans. ' +
      'Payez par carte de crédit ou de débit : le chauffeur n’accepte pas l’argent en espèces.\n\nDeux bagages maximum par voyageur.',
    questions: [
      {
        prompt: 'Combien de temps dure le trajet à l’heure de pointe ?',
        choices: ['Plus d’une heure', 'Environ 30 minutes', '45 minutes', '20 minutes'],
        answer: 0,
        explanation: '« À l’heure de pointe, prévoyez 20 minutes de plus. » 45 + 20 = 65 minutes.',
      },
      {
        prompt: 'Comment peut-on payer ?',
        choices: ['Par carte seulement', 'En espèces seulement', 'Par carte ou en espèces', 'Avec un chèque'],
        answer: 0,
        explanation: '« Le chauffeur n’accepte pas l’argent en espèces. »',
      },
      {
        prompt: 'Pour qui la navette est-elle gratuite ?',
        choices: ['Pour un enfant de 4 ans', 'Pour un étudiant', 'Pour une personne âgée', 'Pour un enfant de 6 ans'],
        answer: 0,
        explanation: '« Gratuit pour les enfants de moins de 5 ans. »',
      },
    ],
  },
  {
    id: 'r044',
    level: 'A2',
    title: 'Un courriel de remerciement',
    text:
      'Bonjour Madame Roy,\n\nJe veux vous remercier pour votre aide. ' +
      'Grâce à vous, j’ai trouvé un emploi dans un café près de chez moi ! Je commence lundi, à temps partiel. ' +
      'J’étais très stressé pendant la rencontre, mais la patronne est sympathique.\n\nEst-ce que je peux garder mon cours du soir ? ' +
      'Je travaille seulement le matin.\n\nÀ bientôt,\nAndrés',
    questions: [
      {
        prompt: 'Pourquoi Andrés écrit-il ?',
        choices: ['Pour dire merci', 'Pour demander un emploi', 'Pour s’excuser d’une absence', 'Pour quitter son cours'],
        answer: 0,
        explanation: '« Je veux vous remercier pour votre aide. »',
      },
      {
        prompt: 'Quand travaille-t-il ?',
        choices: ['Le matin', 'Le soir', 'Toute la journée', 'La fin de semaine'],
        answer: 0,
        explanation: '« Je travaille seulement le matin. »',
      },
      {
        prompt: 'Que veut-il continuer ?',
        choices: ['Son cours de français du soir', 'Sa recherche d’emploi', 'Son ancien travail', 'Ses rencontres avec la patronne'],
        answer: 0,
        explanation: '« Est-ce que je peux garder mon cours du soir ? »',
      },
    ],
  },
  {
    id: 'r045',
    level: 'A2',
    title: 'Recette : soupe aux légumes',
    text:
      'Une recette facile et pas chère, pour quatre personnes\n\nCoupez deux carottes, deux pommes de terre et un oignon. ' +
      'Faites cuire l’oignon cinq minutes dans un peu d’huile. Ajoutez les autres légumes et un litre d’eau. ' +
      'Laissez cuire 25 minutes, puis ajoutez du sel.\n\nConseil : cette soupe est encore meilleure le lendemain. ' +
      'Vous pouvez la garder trois jours au réfrigérateur ou la mettre au congélateur.',
    questions: [
      {
        prompt: 'Que faut-il faire cuire en premier ?',
        choices: ['L’oignon', 'Les carottes', 'Les pommes de terre', 'Tous les légumes ensemble'],
        answer: 0,
        explanation: '« Faites cuire l’oignon cinq minutes dans un peu d’huile. » On ajoute ensuite les autres légumes.',
      },
      {
        prompt: 'Quand faut-il mettre le sel ?',
        choices: ['À la fin', 'Avec l’eau', 'Avec l’oignon', 'Le lendemain'],
        answer: 0,
        explanation: '« Laissez cuire 25 minutes, puis ajoutez du sel. »',
      },
      {
        prompt: 'Quand la soupe est-elle la meilleure ?',
        choices: ['Le jour suivant', 'Tout de suite', 'Après trois jours', 'Quand elle est froide'],
        answer: 0,
        explanation: '« Cette soupe est encore meilleure le lendemain. » Le lendemain = le jour suivant.',
      },
    ],
  },
  {
    id: 'r046',
    level: 'A2',
    title: 'Spectacle de musique',
    text:
      'Concert gratuit au parc !\n\nLa ville vous invite à un spectacle de musique le vendredi 8 août, à 20 h. ' +
      'Une chanteuse et trois musiciens de la région joueront des chansons d’ici et d’ailleurs.\n\n' +
      'Apportez votre chaise ou une couverture. Un camion vendra des boissons et de la crème glacée. ' +
      'Le stationnement est limité : venez à vélo ou en autobus.\n\nEn cas d’orage, le concert aura lieu à l’aréna.',
    questions: [
      {
        prompt: 'Combien coûte le billet ?',
        choices: ['Rien', 'Huit dollars', 'Vingt dollars', 'Le prix d’une boisson'],
        answer: 0,
        explanation: '« Concert gratuit au parc ! »',
      },
      {
        prompt: 'Que faut-il apporter ?',
        choices: ['De quoi s’asseoir', 'Son repas', 'Un instrument', 'Un billet'],
        answer: 0,
        explanation: '« Apportez votre chaise ou une couverture. »',
      },
      {
        prompt: 'Pourquoi conseille-t-on de venir en autobus ?',
        choices: [
          'Il y a peu de places pour les voitures',
          'L’autobus est gratuit',
          'Le parc est loin',
          'La rue du parc est fermée aux voitures le vendredi',
        ],
        answer: 0,
        explanation: '« Le stationnement est limité : venez à vélo ou en autobus. »',
      },
    ],
  },
  {
    id: 'r047',
    level: 'A2',
    title: 'Règles du camping',
    text:
      'Bienvenue au camping du Lac !\n\n– Arrivée après 15 h, départ avant 11 h.\n– Pas de bruit entre 22 h et 7 h.\n' +
      '– Les feux sont permis seulement aux endroits prévus.\n' +
      '– Ne laissez pas de nourriture dehors : il y a des ours dans la région.\n– Gardez votre chien en laisse.\n\n' +
      'Les douches sont près de l’accueil. Une urgence la nuit ? Appelez le 555-0199.',
    questions: [
      {
        prompt: 'À quelle heure faut-il partir ?',
        choices: ['Au plus tard à 11 h', 'Après 15 h', 'Le matin, avant 7 h', 'À 22 h'],
        answer: 0,
        explanation: '« Arrivée après 15 h, départ avant 11 h. »',
      },
      {
        prompt: 'Pourquoi ne faut-il pas laisser de nourriture dehors ?',
        choices: ['À cause des animaux sauvages', 'À cause de la pluie pendant la nuit', 'À cause des feux', 'À cause des chiens'],
        answer: 0,
        explanation: '« Ne laissez pas de nourriture dehors : il y a des ours dans la région. »',
      },
      {
        prompt: 'Qu’est-ce qui est permis ?',
        choices: ['Venir avec son chien', 'Faire un feu partout', 'Écouter de la musique à minuit', 'Arriver le matin'],
        answer: 0,
        explanation: '« Gardez votre chien en laisse » : les chiens sont donc acceptés.',
      },
    ],
  },
  {
    id: 'r048',
    level: 'A2',
    title: 'Comment prendre ce médicament',
    text:
      'Sirop contre la toux – Adultes et enfants de plus de 6 ans\n\nAdultes : deux cuillères, trois fois par jour. ' +
      'Enfants : une cuillère, trois fois par jour. Ne prenez pas ce médicament plus de cinq jours. ' +
      'Si la toux continue, consultez un médecin.\n\nAttention : ce sirop peut donner envie de dormir. ' +
      'Ne conduisez pas après une dose. Gardez-le loin des enfants.',
    questions: [
      {
        prompt: 'Combien de cuillères un enfant de 8 ans peut-il prendre par jour ?',
        choices: ['Trois', 'Une', 'Deux', 'Six'],
        answer: 0,
        explanation: 'Pour les enfants : « une cuillère, trois fois par jour ». Cela fait trois par jour.',
      },
      {
        prompt: 'Que faut-il faire si on tousse encore après cinq jours ?',
        choices: ['Voir un médecin', 'Doubler la dose', 'Continuer le sirop', 'Attendre une semaine'],
        answer: 0,
        explanation: '« Si la toux continue, consultez un médecin. »',
      },
      {
        prompt: 'Pourquoi ne faut-il pas conduire ?',
        choices: ['Le sirop peut endormir', 'Le sirop donne mal à la tête', 'Le sirop fait tousser', 'Le sirop contient de l’alcool'],
        answer: 0,
        explanation: '« Ce sirop peut donner envie de dormir. »',
      },
    ],
  },
  {
    id: 'r049',
    level: 'A2',
    title: 'Avis sur un restaurant',
    text:
      'Note : 4 sur 5 – Bonne adresse !\n\nNous sommes allés dans ce restaurant samedi avec un couple d’amis. ' +
      'Les plats étaient délicieux et l’équipe était très gentille avec notre bébé. ' +
      'Par contre, nous avons attendu 40 minutes, même avec une réservation. ' +
      'L’addition était raisonnable : 95 $ pour quatre adultes.\n\n' +
      'Nous allons y retourner, mais plutôt en semaine, quand c’est plus calme.\n\nMarc et Julie',
    questions: [
      {
        prompt: 'Qu’est-ce que les clients n’ont pas aimé ?',
        choices: ['L’attente', 'Les plats', 'Le prix', 'L’équipe'],
        answer: 0,
        explanation: '« Par contre, nous avons attendu 40 minutes, même avec une réservation. »',
      },
      {
        prompt: 'Que pensent-ils du prix ?',
        choices: ['Il est correct', 'Il est trop élevé', 'Il a augmenté', 'Ils n’en parlent pas'],
        answer: 0,
        explanation: '« L’addition était raisonnable ». Raisonnable = correct, pas trop cher.',
      },
      {
        prompt: 'Quand vont-ils revenir ?',
        choices: ['Un jour de semaine', 'Samedi prochain', 'Jamais', 'Le dimanche midi'],
        answer: 0,
        explanation: '« Nous allons y retourner, mais plutôt en semaine ».',
      },
    ],
  },
  {
    id: 'r050',
    level: 'A2',
    title: 'Ascenseur en panne',
    text:
      'À tous les locataires\n\nL’ascenseur ne fonctionne plus depuis hier soir. ' +
      'Le technicien attend une pièce : la réparation est prévue jeudi. En attendant, utilisez l’escalier.\n\n' +
      'Vous avez besoin d’aide pour monter vos sacs ou pour sortir ? Le concierge est disponible de 8 h à 17 h. ' +
      'Sonnez à la porte 101.\n\nNous sommes désolés et nous vous remercions de votre patience.',
    questions: [
      {
        prompt: 'Quand l’ascenseur fonctionnera-t-il ?',
        choices: ['Jeudi, en principe', 'Ce soir', 'Demain matin', 'On ne sait pas du tout'],
        answer: 0,
        explanation: '« La réparation est prévue jeudi. »',
      },
      {
        prompt: 'Pourquoi la réparation prend-elle du temps ?',
        choices: ['Il manque une pièce', 'Le technicien est malade', 'Le concierge est absent', 'Cela coûte trop cher'],
        answer: 0,
        explanation: '« Le technicien attend une pièce ».',
      },
      {
        prompt: 'Qui peut aider à porter les sacs ?',
        choices: ['Le concierge', 'Le technicien', 'Les voisins', 'Le propriétaire'],
        answer: 0,
        explanation: '« Le concierge est disponible de 8 h à 17 h. »',
      },
    ],
  },
];
