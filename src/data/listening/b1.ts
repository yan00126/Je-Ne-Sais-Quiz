import type { ComprehensionItem } from '../comprehension.ts';

// B1 listening: messages, announcements, short interviews and everyday conversations, 65 to 90 words.
// The answer needs a sentence understood, not a word spotted: the other choices use words you hear too.
export const LISTENING_B1: ComprehensionItem[] = [
  {
    id: 'l024',
    level: 'B1',
    title: 'Message d’une propriétaire',
    text:
      'Bonjour, ici madame Tremblay, la propriétaire. Je vous appelle au sujet de la fuite d’eau dans votre salle de bain. ' +
      'Le plombier devait passer demain matin, mais il a eu un empêchement. Il viendra plutôt vendredi, entre neuf heures et midi. ' +
      'Si vous ne pouvez pas être à la maison, laissez la clé chez le concierge. ' +
      'En attendant, essayez de fermer le robinet sous le lavabo. Merci de me confirmer que vous avez bien reçu ce message.',
    questions: [
      {
        prompt: 'Pourquoi le rendez-vous est-il changé ?',
        choices: ['Le plombier n’est pas disponible', 'La propriétaire est en voyage', 'La fuite est réparée', 'Le concierge est absent'],
        answer: 0,
        explanation: '« Il a eu un empêchement » : quelque chose l’empêche de venir. Il viendra donc vendredi.',
      },
      {
        prompt: 'Que doit faire le locataire s’il est absent vendredi ?',
        choices: ['Appeler le plombier', 'Confier la clé au concierge', 'Choisir une autre date', 'Laisser la porte ouverte'],
        answer: 1,
        explanation: '« Laissez la clé chez le concierge » : confier la clé = la laisser à quelqu’un.',
      },
    ],
  },
  {
    id: 'l025',
    level: 'B1',
    title: 'Un nouvel emploi',
    text:
      'Femme : Alors, ce nouveau poste, ça se passe bien ? ' +
      'Homme : Oui, l’équipe est très accueillante. Par contre, le trajet est plus long que je pensais : presque une heure et quart en autobus. ' +
      'Femme : Tu ne peux pas travailler de la maison ? ' +
      'Homme : Pas encore. Il faut attendre la fin de la période d’essai, dans trois mois. Après, j’aurai droit à deux jours de télétravail par semaine. ' +
      'Femme : Ça te changera la vie !',
    questions: [
      {
        prompt: 'Qu’est-ce que l’homme trouve difficile ?',
        choices: ['Ses collègues', 'Le temps de transport', 'Le salaire', 'Les tâches'],
        answer: 1,
        explanation: '« Le trajet est plus long que je pensais ». « Par contre » annonce le point négatif.',
      },
      {
        prompt: 'Quand pourra-t-il faire du télétravail ?',
        choices: ['Dès la semaine prochaine', 'Dans deux jours', 'Après trois mois', 'Jamais'],
        answer: 2,
        explanation: '« Il faut attendre la fin de la période d’essai, dans trois mois. » Les « deux jours » sont le nombre de jours par semaine.',
      },
    ],
  },
  {
    id: 'l026',
    level: 'B1',
    title: 'Annonce à la gare',
    text:
      'Mesdames et messieurs, votre attention, s’il vous plaît. En raison d’un problème de signalisation, ' +
      'le train de quatorze heures dix à destination de Québec partira avec environ quarante minutes de retard. ' +
      'Les voyageurs qui ont une correspondance à Drummondville sont priés de se présenter au comptoir d’information. ' +
      'Un café vous sera offert sur présentation de votre billet. Nous vous prions de nous excuser pour ce désagrément.',
    questions: [
      {
        prompt: 'Quelle est la cause du retard ?',
        choices: ['La neige', 'Un problème technique', 'Un voyageur malade', 'Une grève'],
        answer: 1,
        explanation: '« Un problème de signalisation » : un problème technique sur la voie.',
      },
      {
        prompt: 'Qui doit aller au comptoir d’information ?',
        choices: ['Tous les voyageurs', 'Les voyageurs sans billet', 'Les voyageurs qui changent de train', 'Les voyageurs qui veulent un café'],
        answer: 2,
        explanation: '« Les voyageurs qui ont une correspondance » = ceux qui doivent prendre un deuxième train.',
      },
    ],
  },
  {
    id: 'l027',
    level: 'B1',
    title: 'Bénévole le samedi',
    text:
      'Journaliste : Vous êtes bénévole dans une banque alimentaire. Comment avez-vous commencé ? ' +
      'Bénévole : Quand je suis arrivée à Ottawa, je ne connaissais personne. Une voisine m’a proposé de l’accompagner un samedi. ' +
      'Au début, j’y allais surtout pour rencontrer des gens et pratiquer mon français. ' +
      'Aujourd’hui, je continue parce que je me sens utile. On trie la nourriture, on prépare les paniers, et on discute beaucoup ! ' +
      'Journaliste : Et vous recommandez l’expérience ? ' +
      'Bénévole : Absolument, surtout aux nouveaux arrivants.',
    questions: [
      {
        prompt: 'Pourquoi a-t-elle commencé le bénévolat ?',
        choices: ['Pour gagner de l’argent', 'Pour recevoir de la nourriture', 'Pour faire des rencontres', 'Pour trouver un emploi'],
        answer: 2,
        explanation: '« Au début, j’y allais surtout pour rencontrer des gens et pratiquer mon français. »',
      },
      {
        prompt: 'Pourquoi continue-t-elle aujourd’hui ?',
        choices: ['Elle se sent utile', 'Sa voisine insiste', 'Elle veut améliorer son français', 'C’est obligatoire'],
        answer: 0,
        explanation: '« Aujourd’hui, je continue parce que je me sens utile. » La raison a changé depuis le début.',
      },
    ],
  },
  {
    id: 'l028',
    level: 'B1',
    title: 'À la pharmacie',
    text:
      'Pharmacienne : Bonjour, votre ordonnance est prête. Vous prendrez un comprimé matin et soir, pendant dix jours. ' +
      'Client : Est-ce que je peux arrêter si je me sens mieux ? ' +
      'Pharmacienne : Non, il faut terminer le traitement, sinon l’infection risque de revenir. ' +
      'Prenez-le toujours en mangeant, parce qu’il peut donner mal au ventre. ' +
      'Client : D’accord. Et si j’ai des boutons ou de la difficulté à respirer ? ' +
      'Pharmacienne : Là, vous arrêtez tout de suite et vous nous appelez.',
    questions: [
      {
        prompt: 'Que doit faire le client s’il se sent mieux après cinq jours ?',
        choices: ['Arrêter le médicament', 'Continuer jusqu’à la fin', 'Prendre un seul comprimé', 'Revoir son médecin'],
        answer: 1,
        explanation: '« Il faut terminer le traitement, sinon l’infection risque de revenir. »',
      },
      {
        prompt: 'Pourquoi faut-il prendre le médicament en mangeant ?',
        choices: ['Il a mauvais goût', 'Il agit plus vite', 'Il fait dormir', 'Il peut causer des douleurs au ventre'],
        answer: 3,
        explanation: '« Prenez-le toujours en mangeant, parce qu’il peut donner mal au ventre. »',
      },
    ],
  },
  {
    id: 'l029',
    level: 'B1',
    title: 'Inscription à un cours du soir',
    text:
      'Vous êtes bien au centre de formation Saint-Laurent. Les inscriptions aux cours du soir sont ouvertes jusqu’au quinze septembre. ' +
      'Vous pouvez vous inscrire en ligne ou sur place, du lundi au jeudi. ' +
      'Attention : pour les cours de comptabilité, un test de niveau est obligatoire avant l’inscription. ' +
      'Il dure trente minutes et il est gratuit. Les résidents du quartier bénéficient d’une réduction de vingt pour cent, ' +
      'à condition de présenter une preuve d’adresse.',
    questions: [
      {
        prompt: 'Qui doit passer un test ?',
        choices: ['Tous les étudiants', 'Les futurs étudiants en comptabilité', 'Les personnes inscrites en ligne', 'Les résidents du quartier'],
        answer: 1,
        explanation: '« Pour les cours de comptabilité, un test de niveau est obligatoire. »',
      },
      {
        prompt: 'Que faut-il pour obtenir la réduction ?',
        choices: ['Réussir le test', 'S’inscrire avant le 1er septembre', 'Payer en ligne', 'Prouver qu’on habite le quartier'],
        answer: 3,
        explanation: '« À condition de présenter une preuve d’adresse » : un document qui montre où vous habitez.',
      },
    ],
  },
  {
    id: 'l030',
    level: 'B1',
    title: 'Le vélo en hiver',
    text:
      'Homme : Tu viens encore travailler à vélo en janvier ? Tu n’as pas froid ? ' +
      'Femme : Seulement les cinq premières minutes. Le secret, c’est de porter plusieurs couches et de bons gants. ' +
      'Homme : Et la neige ? ' +
      'Femme : Les pistes principales sont déneigées avant sept heures. J’ai aussi acheté des pneus d’hiver, ça coûte environ cent dollars. ' +
      'Homme : Moi, j’aurais trop peur de tomber. ' +
      'Femme : Je comprends. Quand il y a de la glace, je prends le métro, je ne suis pas folle !',
    questions: [
      {
        prompt: 'Selon la femme, comment éviter d’avoir froid ?',
        choices: ['Rouler très vite', 'Mettre plusieurs vêtements', 'Partir plus tard', 'Prendre un café avant'],
        answer: 1,
        explanation: '« Porter plusieurs couches » = plusieurs vêtements l’un sur l’autre.',
      },
      {
        prompt: 'Que fait-elle quand il y a de la glace ?',
        choices: ['Elle reste chez elle', 'Elle change ses pneus', 'Elle prend les transports en commun', 'Elle marche'],
        answer: 2,
        explanation: '« Quand il y a de la glace, je prends le métro. »',
      },
    ],
  },
  {
    id: 'l031',
    level: 'B1',
    title: 'Une cliente mécontente',
    text:
      'Cliente : Bonjour, j’ai acheté cette bouilloire chez vous il y a deux semaines et elle ne chauffe plus. ' +
      'Vendeur : Je suis désolé. Vous avez votre facture ? ' +
      'Cliente : Oui, la voilà. J’aimerais être remboursée. ' +
      'Vendeur : Malheureusement, après dix jours, on ne rembourse plus. En revanche, je peux vous l’échanger, elle est encore sous garantie. ' +
      'Cliente : Le même modèle ? Je n’ai plus vraiment confiance. ' +
      'Vendeur : Choisissez-en une autre au même prix, si vous préférez. ' +
      'Cliente : Bon, d’accord.',
    questions: [
      {
        prompt: 'Pourquoi le vendeur refuse-t-il de rembourser ?',
        choices: ['La cliente n’a pas sa facture', 'La bouilloire fonctionne bien', 'Le délai est dépassé', 'La garantie est terminée'],
        answer: 2,
        explanation: '« Après dix jours, on ne rembourse plus » et l’achat date de deux semaines. La garantie, elle, est encore valable.',
      },
      {
        prompt: 'Quelle solution la cliente accepte-t-elle ?',
        choices: ['Une réparation', 'Un échange', 'Un bon de réduction', 'Un remboursement partiel'],
        answer: 1,
        explanation: 'Le vendeur propose d’en choisir une autre au même prix ; elle répond « Bon, d’accord ».',
      },
    ],
  },
  {
    id: 'l032',
    level: 'B1',
    title: 'Moins d’écrans à la maison',
    text:
      'Dans notre famille, on a essayé une chose simple : à partir de dix-neuf heures, tous les téléphones restent dans un panier, à l’entrée. ' +
      'Les premiers soirs, c’était difficile, surtout pour moi, je l’avoue ! Mes enfants, eux, se sont habitués très vite. ' +
      'Après un mois, on a remarqué deux changements : on dort mieux, et on discute davantage pendant le souper. ' +
      'Je ne dis pas que les écrans sont mauvais, mais avoir un moment sans eux nous fait du bien.',
    questions: [
      {
        prompt: 'Pour qui le changement a-t-il été le plus difficile ?',
        choices: ['Pour les enfants', 'Pour la personne qui parle', 'Pour toute la famille', 'Pour personne'],
        answer: 1,
        explanation: '« C’était difficile, surtout pour moi, je l’avoue ! » « Avouer » = reconnaître une chose un peu gênante.',
      },
      {
        prompt: 'Quel résultat est mentionné ?',
        choices: ['De meilleures notes à l’école', 'Moins de disputes', 'Un meilleur sommeil', 'Plus de sport'],
        answer: 2,
        explanation: '« On dort mieux, et on discute davantage. » Le sommeil est donc meilleur.',
      },
    ],
  },
  {
    id: 'l033',
    level: 'B1',
    title: 'La fête des voisins',
    text:
      'Salut, c’est Nadia du troisième étage. On organise la fête des voisins le samedi vingt juin, dans la cour. ' +
      'Chacun apporte un plat à partager. On a déjà assez de desserts, alors pense plutôt à une salade ou à quelque chose de salé. ' +
      'S’il pleut, on s’installera dans la salle commune, donc pas besoin d’annuler. ' +
      'Par contre, il nous manque des chaises. Si tu peux en prêter deux ou trois, ce serait super. Dis-moi avant mercredi. À bientôt !',
    questions: [
      {
        prompt: 'Que demande Nadia d’apporter ?',
        choices: ['Un dessert', 'Un plat salé', 'Des boissons', 'De l’argent'],
        answer: 1,
        explanation: '« On a déjà assez de desserts, alors pense plutôt à une salade ou à quelque chose de salé. »',
      },
      {
        prompt: 'Que se passera-t-il s’il pleut ?',
        choices: ['La fête sera annulée', 'La fête aura lieu à l’intérieur', 'La fête sera reportée au mercredi', 'La fête finira plus tôt'],
        answer: 1,
        explanation: '« On s’installera dans la salle commune, donc pas besoin d’annuler. »',
      },
    ],
  },
];
