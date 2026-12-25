import type { ComprehensionItem } from '../comprehension.ts';

// B1 listening: messages, announcements, short interviews and everyday conversations, 65 to 115 words.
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
  {
    id: 'l051',
    level: 'B1',
    title: 'Après l’entretien d’embauche',
    text:
      'Amie : Alors, cet entretien d’embauche ? Candidat : Je crois que ça s’est bien passé. ' +
      'Le recruteur avait lu mon curriculum vitae en détail. Amie : Il t’a posé des questions difficiles ? ' +
      'Candidat : Oui, une seule. Il voulait savoir pourquoi j’ai quitté mon dernier poste. ' +
      'J’ai hésité un peu, puis j’ai répondu honnêtement que je voulais apprendre autre chose. Amie : Et ensuite ? ' +
      'Candidat : Il a souri. Il m’a dit que l’honnêteté était une compétence rare ! J’aurai une réponse avant vendredi.',
    questions: [
      {
        prompt: 'Quelle question a mis le candidat mal à l’aise ?',
        choices: ['La raison de son départ', 'Le salaire qu’il demande', 'Le choix de ses études', 'Ses défauts'],
        answer: 0,
        explanation: '« Il voulait savoir pourquoi j’ai quitté mon dernier poste. » Il ajoute : « J’ai hésité un peu ».',
      },
      {
        prompt: 'Comment le recruteur a-t-il réagi à sa réponse ?',
        choices: ['Il l’a appréciée', 'Il ne l’a pas crue', 'Il a changé de sujet', 'Il l’a trouvée trop longue'],
        answer: 0,
        explanation: '« Il m’a dit que l’honnêteté était une compétence rare ! » C’est un compliment.',
      },
    ],
  },
  {
    id: 'l052',
    level: 'B1',
    title: 'Renouveler son permis de conduire',
    text:
      'Employé : Au suivant, s’il vous plaît. Cliente : Bonjour, mon permis de conduire va expirer le mois prochain. ' +
      'Employé : Vous avez bien fait de venir à l’avance. Il faut remplir un formulaire et payer les frais. ' +
      'Cliente : J’ai aussi une nouvelle adresse. ' +
      'Employé : Dans ce cas, il me faut un justificatif, par exemple une facture récente. Cliente : J’en ai une sur mon téléphone. ' +
      'Employé : Malheureusement, nous avons besoin d’une version papier. Il y a une bibliothèque en face où vous pouvez l’imprimer.',
    questions: [
      {
        prompt: 'Pourquoi la cliente doit-elle montrer une facture ?',
        choices: ['Pour prouver sa nouvelle adresse', 'Pour payer moins cher', 'Pour prouver son identité', 'Pour renouveler son permis plus tôt'],
        answer: 0,
        explanation: '« Dans ce cas, il me faut un justificatif » : ce cas, c’est « J’ai aussi une nouvelle adresse. » Un justificatif = un document qui prouve.',
      },
      {
        prompt: 'Que va-t-elle probablement faire maintenant ?',
        choices: ['Imprimer sa facture', 'Revenir le mois prochain', 'Montrer son téléphone', 'Appeler l’employé'],
        answer: 0,
        explanation: '« Nous avons besoin d’une version papier. » Elle peut l’imprimer « en face », à la bibliothèque.',
      },
    ],
  },
  {
    id: 'l053',
    level: 'B1',
    title: 'Trouver un bon colocataire',
    text:
      'Journaliste : Vous partagez un appartement depuis six ans. Quel est votre secret ? ' +
      'Colocataire : Il faut tout dire dès le début. Moi, j’ai besoin de calme pour étudier, et je l’ai annoncé le premier jour. ' +
      'Journaliste : Vous n’avez jamais eu de dispute ? Colocataire : Si, une fois, à cause de la vaisselle ! ' +
      'Depuis, chacun lave ce qu’il utilise. Journaliste : Et pour l’argent ? ' +
      'Colocataire : On met la même somme dans un compte commun chaque mois. Comme ça, personne ne doit rien à personne.',
    questions: [
      {
        prompt: 'Quel conseil donne le colocataire ?',
        choices: [
          'Parler franchement dès le départ',
          'Choisir quelqu’un qui étudie comme lui',
          'Changer de colocataire souvent',
          'Vivre avec des étudiants',
        ],
        answer: 0,
        explanation: '« Il faut tout dire dès le début. »',
      },
      {
        prompt: 'Comment ont-ils réglé leur dispute ?',
        choices: [
          'Chacun lave sa propre vaisselle',
          'Ils ont acheté un appareil',
          'Ils ne mangent plus ensemble',
          'Ils paient quelqu’un pour le ménage',
        ],
        answer: 0,
        explanation: '« Depuis, chacun lave ce qu’il utilise. »',
      },
    ],
  },
  {
    id: 'l054',
    level: 'B1',
    title: 'Rhume ou grippe ?',
    text:
      'Animatrice : Docteur, comment savoir si on a un rhume ou la grippe ? ' +
      'Médecin : La grippe arrive d’un seul coup : forte fièvre, grande fatigue, mal partout. ' +
      'Avec un rhume, on continue souvent à travailler. Animatrice : Et la toux ? ' +
      'Médecin : Elle existe dans les deux cas, donc elle ne permet pas de décider. Animatrice : Que faut-il faire ? ' +
      'Médecin : Se reposer, boire beaucoup et rester chez soi. Si la fièvre dure plus de trois jours, il faut consulter. ' +
      'Et chaque automne, pensez à vous faire vacciner.',
    questions: [
      {
        prompt: 'Quel signe fait penser à la grippe ?',
        choices: ['Une fatigue soudaine et forte', 'La toux', 'Une toux qui dure plusieurs jours', 'Une fièvre légère'],
        answer: 0,
        explanation: '« La grippe arrive d’un seul coup : forte fièvre, grande fatigue, mal partout. » La toux existe dans les deux cas.',
      },
      {
        prompt: 'Quand faut-il voir un médecin ?',
        choices: [
          'Si la fièvre continue après trois jours',
          'Dès le premier jour',
          'Si la toux empêche de dormir pendant une nuit',
          'Seulement à l’automne',
        ],
        answer: 0,
        explanation: '« Si la fièvre dure plus de trois jours, il faut consulter. »',
      },
    ],
  },
  {
    id: 'l055',
    level: 'B1',
    title: 'Un vol annulé',
    text:
      'Bonjour, ce message s’adresse aux passagers du vol pour Vancouver. En raison du verglas, votre départ est annulé. ' +
      'Une place vous est réservée sur le premier avion de demain matin. ' +
      'Une navette vous conduira gratuitement à un hôtel près de l’aéroport. ' +
      'Gardez vos reçus : le repas de ce soir vous sera remboursé jusqu’à trente dollars. ' +
      'Si vous préférez renoncer à votre voyage, vous pouvez demander un remboursement complet sur notre site. ' +
      'Nous sommes désolés pour cette annulation.',
    questions: [
      {
        prompt: 'Pourquoi l’avion ne part-il pas ?',
        choices: ['À cause de la météo', 'À cause d’un problème technique', 'À cause d’une grève', 'Parce qu’il est complet'],
        answer: 0,
        explanation: '« En raison du verglas, votre départ est annulé. » Le verglas = une couche de glace.',
      },
      {
        prompt: 'Pourquoi faut-il garder ses reçus ?',
        choices: ['Pour se faire rembourser le repas', 'Pour payer la navette', 'Pour entrer à l’hôtel', 'Pour prendre l’avion de demain matin'],
        answer: 0,
        explanation: '« Gardez vos reçus : le repas de ce soir vous sera remboursé jusqu’à trente dollars. » La navette, elle, est gratuite.',
      },
    ],
  },
  {
    id: 'l056',
    level: 'B1',
    title: 'Conduire en hiver',
    text:
      'Animateur : Vous êtes moniteur de conduite. Quelle erreur voyez-vous le plus souvent l’hiver ? ' +
      'Moniteur : Les gens pensent qu’un bon pneu d’hiver suffit. ' +
      'C’est indispensable, mais si vous gardez la même vitesse qu’en été, vous risquez l’accident. ' +
      'Animateur : Et si la voiture glisse ? Moniteur : Surtout, ne freinez pas brusquement. ' +
      'Regardez là où vous voulez aller et tournez doucement. Animateur : Autre chose ? ' +
      'Moniteur : Oui, enlevez toute la neige avant de partir, même sur le toit. Sinon, vous pouvez recevoir une contravention.',
    questions: [
      {
        prompt: 'Quelle est l’erreur la plus fréquente ?',
        choices: ['Rouler aussi vite qu’en été', 'Oublier de changer ses pneus', 'Freiner trop doucement', 'Partir trop tard'],
        answer: 0,
        explanation: '« Si vous gardez la même vitesse qu’en été, vous risquez l’accident. »',
      },
      {
        prompt: 'Que risque-t-on si on laisse de la neige sur le toit ?',
        choices: ['Une amende', 'Une panne', 'Un accident grave', 'Un toit abîmé'],
        answer: 0,
        explanation: '« Sinon, vous pouvez recevoir une contravention. » Une contravention = une amende.',
      },
    ],
  },
  {
    id: 'l057',
    level: 'B1',
    title: 'Mettre de l’argent de côté',
    text:
      'Conseillère : Vous voulez épargner pour un voyage, c’est bien ça ? ' +
      'Client : Oui, mais à la fin du mois, il ne me reste jamais rien. Conseillère : C’est normal, vous attendez trop. ' +
      'Faites un virement automatique le jour de la paie, même vingt dollars. Client : Sur mon compte habituel ? ' +
      'Conseillère : Non, ouvrez un compte d’épargne séparé. Quand on ne voit pas l’argent, on ne le dépense pas. ' +
      'Client : Et ma carte de crédit ? ' +
      'Conseillère : Remboursez-la d’abord : ses intérêts coûtent plus cher que ce que l’épargne rapporte.',
    questions: [
      {
        prompt: 'Quel est le conseil principal ?',
        choices: ['Épargner dès qu’on reçoit sa paie', 'Attendre la fin du mois', 'Dépenser moins en voyage', 'Trouver un deuxième emploi'],
        answer: 0,
        explanation: '« Faites un virement automatique le jour de la paie, même vingt dollars. »',
      },
      {
        prompt: 'Que faut-il faire avec la carte de crédit ?',
        choices: ['La rembourser en priorité', 'L’utiliser pour le voyage', 'La fermer tout de suite', 'La garder pour les urgences'],
        answer: 0,
        explanation: '« Remboursez-la d’abord » : d’abord = en premier, en priorité.',
      },
    ],
  },
  {
    id: 'l058',
    level: 'B1',
    title: 'Louer une voiture',
    text:
      'Agent : Bonjour, vous avez une réservation ? Cliente : Oui, au nom de Diallo, pour trois jours. Agent : Voilà. ' +
      'Souhaitez-vous ajouter une assurance ? Cliente : Ma carte de crédit la couvre déjà. Agent : Très bien. ' +
      'Serez-vous la seule à conduire ? Cliente : Non, mon mari aussi. Agent : Alors il doit venir avec son permis. ' +
      'Un deuxième conducteur coûte dix dollars par jour. Cliente : Finalement, je conduirai seule, ce sera plus simple. ' +
      'Agent : Pas de problème. Rapportez la voiture avec le réservoir plein, s’il vous plaît.',
    questions: [
      {
        prompt: 'Pourquoi la cliente refuse-t-elle l’assurance ?',
        choices: [
          'Elle est déjà assurée par sa carte',
          'Elle trouve que dix dollars par jour, c’est trop',
          'Son mari en a une',
          'Le trajet est court',
        ],
        answer: 0,
        explanation: '« Ma carte de crédit la couvre déjà. »',
      },
      {
        prompt: 'Qui conduira la voiture ?',
        choices: ['La cliente seulement', 'La cliente et son mari', 'Son mari seulement', 'Un employé de l’agence'],
        answer: 0,
        explanation: '« Finalement, je conduirai seule, ce sera plus simple. » « Finalement » annonce qu’elle change d’avis.',
      },
    ],
  },
  {
    id: 'l059',
    level: 'B1',
    title: 'Le chat de la voisine',
    text:
      'Voisin : Vous avez retrouvé votre chat ? Voisine : Oui, enfin ! ' +
      'Il était dans le garage de l’immeuble d’à côté, à moins de cent mètres. Voisin : Comment l’avez-vous su ? ' +
      'Voisine : J’avais collé une annonce dans tout le quartier. Un étudiant l’a entendu miauler et m’a appelée. ' +
      'Voisin : Vous lui avez donné une récompense ? Voisine : Il a refusé ! Alors, je l’ai invité à souper. ' +
      'Finalement, un animal de compagnie, ça aide à connaître son voisinage. Voisin : Et maintenant ? ' +
      'Voisine : Je ferme la fenêtre du balcon !',
    questions: [
      {
        prompt: 'Comment la voisine a-t-elle retrouvé son chat ?',
        choices: ['Quelqu’un a répondu à son annonce', 'Le chat est revenu seul par la fenêtre', 'Elle a fouillé le garage', 'Le concierge l’a vu'],
        answer: 0,
        explanation: '« Un étudiant l’a entendu miauler et m’a appelée. » Il avait vu l’annonce.',
      },
      {
        prompt: 'Comment a-t-elle remercié l’étudiant ?',
        choices: ['Par un repas', 'Avec de l’argent', 'Avec un cadeau', 'Par une lettre'],
        answer: 0,
        explanation: '« Alors, je l’ai invité à souper. » Au Canada, le souper est le repas du soir. Il a refusé la récompense.',
      },
    ],
  },
  {
    id: 'l060',
    level: 'B1',
    title: 'Première randonnée',
    text:
      'Merci à tous de vous être inscrits à la randonnée de dimanche. ' +
      'Le sentier fait huit kilomètres et il y a un peu de neige au sommet : des bottes sont donc obligatoires. ' +
      'Apportez de l’eau et un repas froid, car il n’y a pas de restaurant sur place. ' +
      'Nous partirons à huit heures précises du stationnement de l’église. Le club prête des bâtons à ceux qui n’en ont pas. ' +
      'S’il pleut fort, nous irons plutôt le dimanche suivant. Dans ce cas, vous recevrez un message samedi soir.',
    questions: [
      {
        prompt: 'Qu’est-ce que chaque participant doit apporter ?',
        choices: ['Son repas', 'Des bâtons', 'Un permis', 'De l’argent'],
        answer: 0,
        explanation: '« Apportez de l’eau et un repas froid ». Les bâtons, eux, sont prêtés par le club.',
      },
      {
        prompt: 'Que se passera-t-il en cas de forte pluie ?',
        choices: [
          'La sortie sera reportée d’une semaine',
          'La sortie sera annulée définitivement',
          'Le groupe partira plus tard',
          'Le trajet sera plus court',
        ],
        answer: 0,
        explanation: '« S’il pleut fort, nous irons plutôt le dimanche suivant. » Reporter = remettre à plus tard.',
      },
    ],
  },
  {
    id: 'l061',
    level: 'B1',
    title: 'Un premier stage',
    text:
      'Père : Alors, ton stage au laboratoire ? Fille : Au début, j’étais déçue. On me faisait seulement ranger des boîtes. ' +
      'Père : Et maintenant ? Fille : J’ai demandé une tâche plus intéressante à ma patronne. Elle a accepté tout de suite. ' +
      'Elle croyait que j’étais trop timide pour parler aux clients ! Père : Tu vois, il fallait oser. Fille : Oui. ' +
      'Maintenant, je présente nos produits deux fois par semaine. J’ai le trac chaque fois, mais j’apprends énormément. ' +
      'Père : Ils vont peut-être t’embaucher !',
    questions: [
      {
        prompt: 'Pourquoi la fille était-elle déçue au début ?',
        choices: [
          'Son travail n’était pas intéressant',
          'Sa patronne la trouvait trop timide pour ce stage',
          'Elle travaillait trop',
          'Elle n’était pas payée',
        ],
        answer: 0,
        explanation: '« On me faisait seulement ranger des boîtes. »',
      },
      {
        prompt: 'Qu’est-ce qui a changé la situation ?',
        choices: ['Elle a osé demander', 'Son père a téléphoné', 'Un collègue est parti', 'Les clients se sont plaints'],
        answer: 0,
        explanation: '« J’ai demandé une tâche plus intéressante à ma patronne. »',
      },
    ],
  },
  {
    id: 'l062',
    level: 'B1',
    title: 'Panne de wifi',
    text:
      'Technicien : Service technique, bonjour. Cliente : Bonjour, mon wifi ne fonctionne plus depuis ce matin. ' +
      'Technicien : Avez-vous redémarré l’appareil ? Cliente : Oui, deux fois, sans résultat. ' +
      'Technicien : La lumière est verte ou rouge ? Cliente : Rouge. Technicien : Alors, le problème vient de notre côté. ' +
      'Une panne touche votre rue. La connexion devrait revenir vers quinze heures. ' +
      'Cliente : Mais j’ai une réunion à quatorze heures ! Technicien : Vous pouvez utiliser les données de votre téléphone. ' +
      'Nous vous offrirons une réduction sur votre prochaine facture.',
    questions: [
      {
        prompt: 'D’où vient la panne ?',
        choices: ['Du réseau de la compagnie', 'De l’appareil de la cliente', 'De l’ordinateur qu’elle utilise au travail', 'De son téléphone'],
        answer: 0,
        explanation: '« Alors, le problème vient de notre côté. »',
      },
      {
        prompt: 'Quelle solution propose le technicien pour la réunion ?',
        choices: ['Se connecter avec le téléphone', 'Déplacer la réunion', 'Acheter un nouvel appareil', 'Attendre un technicien'],
        answer: 0,
        explanation: '« Vous pouvez utiliser les données de votre téléphone. »',
      },
    ],
  },
  {
    id: 'l063',
    level: 'B1',
    title: 'Devenir citoyenne',
    text:
      'Journaliste : Vous venez de prêter serment. Que ressentez-vous ? Citoyenne : Beaucoup de fierté ! ' +
      'J’attendais la citoyenneté depuis cinq ans. Journaliste : L’examen était difficile ? ' +
      'Citoyenne : Je l’ai trouvé moins dur que prévu, parce que j’avais bien révisé. ' +
      'Mes enfants me posaient des questions tous les soirs, à table. Journaliste : Et la cérémonie ? Citoyenne : Très émouvante. ' +
      'Il y avait des gens de vingt pays différents. Journaliste : Qu’est-ce qui va changer pour vous ? ' +
      'Citoyenne : Je vais enfin pouvoir voter !',
    questions: [
      {
        prompt: 'Comment s’est-elle préparée à l’examen ?',
        choices: ['Avec l’aide de ses enfants', 'En suivant un cours', 'Seule, pendant cinq ans', 'Avec des gens d’autres pays'],
        answer: 0,
        explanation: '« Mes enfants me posaient des questions tous les soirs, à table. »',
      },
      {
        prompt: 'Qu’est-ce qu’elle a hâte de faire ?',
        choices: ['Participer aux élections', 'Voyager', 'Changer d’emploi', 'Retourner dans son pays'],
        answer: 0,
        explanation: '« Je vais enfin pouvoir voter ! »',
      },
    ],
  },
  {
    id: 'l064',
    level: 'B1',
    title: 'Rencontre avec le professeur',
    text:
      'Professeur : Merci d’être venue. Je voulais vous parler de Karim. Mère : Il a de mauvaises notes ? ' +
      'Professeur : Non, au contraire, il réussit très bien, surtout en mathématiques. Mais il ne parle presque pas en classe. ' +
      'Mère : À la maison, il parle sans arrêt ! Professeur : Je crois qu’il a peur de faire une erreur en français. ' +
      'Mère : Que peut-on faire ? Professeur : Il y a un club de théâtre le mercredi. ' +
      'Ce serait une bonne façon de prendre confiance. Mère : Je vais lui en parler ce soir.',
    questions: [
      {
        prompt: 'Qu’est-ce qui inquiète le professeur ?',
        choices: ['Karim ne participe pas à l’oral', 'Karim a de mauvaises notes', 'Karim parle trop en classe', 'Karim est souvent absent'],
        answer: 0,
        explanation: '« Mais il ne parle presque pas en classe. » Ses notes, au contraire, sont très bonnes.',
      },
      {
        prompt: 'Pourquoi propose-t-il le théâtre ?',
        choices: [
          'Pour que Karim soit plus à l’aise',
          'Pour améliorer ses mathématiques',
          'Pour occuper ses soirées',
          'Pour qu’il ait de meilleures notes',
        ],
        answer: 0,
        explanation: '« Ce serait une bonne façon de prendre confiance. »',
      },
    ],
  },
  {
    id: 'l065',
    level: 'B1',
    title: 'Progresser en français',
    text:
      'Conseillère : Vous suivez la francisation depuis six mois. Comment ça va ? ' +
      'Étudiant : Je comprends presque tout, mais quand je parle, je cherche mes mots. ' +
      'Conseillère : Avez-vous l’occasion de parler en dehors du cours ? Étudiant : Pas vraiment. ' +
      'Au travail, tout le monde parle anglais. ' +
      'Conseillère : Alors, essayez le jumelage : on vous met en contact avec un francophone, une heure par semaine. ' +
      'Étudiant : C’est payant ? Conseillère : Non, c’est gratuit, et c’est en dehors des heures de travail. ' +
      'Vous allez progresser vite. Étudiant : Inscrivez-moi !',
    questions: [
      {
        prompt: 'Quelle est la difficulté de l’étudiant ?',
        choices: ['S’exprimer à l’oral', 'Comprendre les autres', 'Écrire sans faute', 'Suivre le rythme du cours'],
        answer: 0,
        explanation: '« Quand je parle, je cherche mes mots. »',
      },
      {
        prompt: 'En quoi consiste le jumelage ?',
        choices: [
          'À discuter avec un francophone chaque semaine',
          'À suivre un cours plus avancé après le travail',
          'À travailler en français',
          'À étudier l’anglais',
        ],
        answer: 0,
        explanation: '« On vous met en contact avec un francophone, une heure par semaine. »',
      },
    ],
  },
  {
    id: 'l066',
    level: 'B1',
    title: 'Rénover la cuisine',
    text:
      'Femme : J’ai reçu le prix pour la cuisine : douze mille dollars ! Homme : C’est beaucoup plus que prévu. ' +
      'Femme : Le plus cher, ce sont les armoires. Si on les garde et qu’on les repeint nous-mêmes, on économise la moitié. ' +
      'Homme : Et le plancher ? Femme : Lui, il faut absolument le changer, il est abîmé par l’eau. ' +
      'Homme : D’accord pour le plancher, mais je ne sais pas peindre. Femme : Mon cousin est peintre. ' +
      'Il peut nous montrer comment faire samedi. Homme : Alors, on commence samedi !',
    questions: [
      {
        prompt: 'Comment vont-ils réduire le coût ?',
        choices: ['En repeignant les armoires', 'En gardant le plancher', 'En changeant d’entreprise', 'En faisant les travaux plus tard'],
        answer: 0,
        explanation: '« Si on les garde et qu’on les repeint nous-mêmes, on économise la moitié. »',
      },
      {
        prompt: 'Quel est le rôle du cousin ?',
        choices: ['Leur apprendre à peindre', 'Payer une partie des travaux', 'Changer le plancher', 'Vendre des armoires'],
        answer: 0,
        explanation: '« Il peut nous montrer comment faire samedi. » Montrer comment faire = apprendre.',
      },
    ],
  },
  {
    id: 'l067',
    level: 'B1',
    title: 'Demander un remboursement',
    text:
      'Client : Bonjour, je voudrais un remboursement pour ce grille-pain. Il ne chauffe que d’un côté. ' +
      'Vendeuse : Vous avez le reçu ? Client : Oui, le voici. Vendeuse : Vous l’avez acheté il y a six semaines. ' +
      'Nous remboursons seulement pendant trente jours. Client : Mais il est défectueux ! Vendeuse : Je comprends. ' +
      'L’appareil est garanti un an, donc je peux vous en donner un neuf. Client : Et si le nouveau tombe en panne aussi ? ' +
      'Vendeuse : La garantie reste valable. Client : Bon, d’accord pour l’échange.',
    questions: [
      {
        prompt: 'Pourquoi la vendeuse refuse-t-elle le remboursement ?',
        choices: ['Le délai est dépassé', 'Le client a perdu le reçu', 'L’appareil fonctionne', 'Le produit était en solde'],
        answer: 0,
        explanation: '« Nous remboursons seulement pendant trente jours. » Il l’a acheté il y a six semaines.',
      },
      {
        prompt: 'Que reçoit finalement le client ?',
        choices: ['Un appareil neuf', 'De l’argent', 'Un bon d’achat', 'Une réparation'],
        answer: 0,
        explanation: '« L’appareil est garanti un an, donc je peux vous en donner un neuf. »',
      },
    ],
  },
  {
    id: 'l068',
    level: 'B1',
    title: 'Attention à la fraude',
    text:
      'La police met en garde la population contre une arnaque par téléphone. ' +
      'Une personne se présente comme un employé de votre banque et affirme qu’il y a un problème avec votre compte. ' +
      'Elle vous demande ensuite votre mot de passe ou votre numéro d’assurance sociale. ' +
      'Aucune banque ne pose ces questions au téléphone. ' +
      'Si vous recevez un tel appel, raccrochez, puis appelez vous-même votre banque au numéro inscrit derrière votre carte. ' +
      'Si vous avez déjà donné ces renseignements, avertissez la police sans attendre.',
    questions: [
      {
        prompt: 'Comment l’arnaque fonctionne-t-elle ?',
        choices: [
          'Quelqu’un prétend travailler pour la banque',
          'Quelqu’un vole la carte dans la rue',
          'Un faux site copie celui de la banque',
          'La police demande de l’argent',
        ],
        answer: 0,
        explanation: '« Une personne se présente comme un employé de votre banque ».',
      },
      {
        prompt: 'Que faut-il faire si on reçoit cet appel ?',
        choices: ['Raccrocher et téléphoner à sa banque', 'Répondre poliment aux questions', 'Donner un faux numéro', 'Changer de banque'],
        answer: 0,
        explanation: '« Si vous recevez un tel appel, raccrochez, puis appelez vous-même votre banque ».',
      },
    ],
  },
  {
    id: 'l069',
    level: 'B1',
    title: 'Travailler la nuit',
    text:
      'Journaliste : Vous êtes infirmière et vous faites un quart de travail de nuit. Comment tenez-vous ? ' +
      'Infirmière : Le secret, c’est la régularité. Je me couche à neuf heures du matin, tous les jours, même en congé. ' +
      'Journaliste : Et votre famille ? Infirmière : C’est le plus compliqué. Je vois mes enfants au souper, puis je pars. ' +
      'Journaliste : Pourquoi continuez-vous ? Infirmière : La nuit, l’hôpital est plus calme. ' +
      'J’ai le temps de parler avec un patient qui a peur, par exemple. Le jour, on court tout le temps.',
    questions: [
      {
        prompt: 'Qu’est-ce qui est le plus difficile pour elle ?',
        choices: ['La vie de famille', 'Le sommeil', 'Le bruit de l’hôpital', 'Les patients'],
        answer: 0,
        explanation: '« Et votre famille ? » « C’est le plus compliqué. »',
      },
      {
        prompt: 'Pourquoi aime-t-elle travailler la nuit ?',
        choices: ['Elle a plus de temps pour les patients', 'Elle gagne davantage', 'Elle travaille moins d’heures', 'Elle est seule'],
        answer: 0,
        explanation: '« J’ai le temps de parler avec un patient qui a peur ». Le jour, au contraire, « on court tout le temps ».',
      },
    ],
  },
  {
    id: 'l070',
    level: 'B1',
    title: 'Un chantier dans la rue',
    text:
      'Voici un message de la ville. À partir de lundi, un chantier commencera sur la rue Principale. ' +
      'Pendant trois semaines, la rue sera fermée aux voitures entre l’école et le pont. Suivez la déviation par la rue du Lac. ' +
      'Les piétons pourront toujours utiliser le trottoir du côté nord. ' +
      'L’arrêt d’autobus sera déplacé de deux cents mètres, devant la pharmacie. Les commerces restent ouverts. ' +
      'Les travaux auront lieu de sept heures à dix-huit heures, jamais la fin de semaine. Merci de votre patience.',
    questions: [
      {
        prompt: 'Qui peut encore passer sur la rue Principale ?',
        choices: ['Les gens à pied', 'Les autobus', 'Les voitures des commerçants', 'Personne'],
        answer: 0,
        explanation: '« Les piétons pourront toujours utiliser le trottoir du côté nord. » Un piéton = une personne à pied.',
      },
      {
        prompt: 'Où faut-il prendre l’autobus ?',
        choices: ['Devant la pharmacie', 'Devant l’école', 'Près du pont', 'Sur la rue du Lac'],
        answer: 0,
        explanation: '« L’arrêt d’autobus sera déplacé de deux cents mètres, devant la pharmacie. »',
      },
    ],
  },
  {
    id: 'l071',
    level: 'B1',
    title: 'Acheter d’occasion',
    text:
      'Animateur : Vous n’achetez plus aucun vêtement neuf. Pourquoi ? Invitée : Au départ, c’était pour économiser. ' +
      'Puis j’ai pris goût à la chasse au trésor ! Dans une friperie, on ne sait jamais ce qu’on va trouver. ' +
      'Animateur : Et la qualité ? Invitée : Elle est souvent meilleure. ' +
      'Un manteau de vingt ans encore en bon état, c’est qu’il était bien fait. Animateur : Il y a quand même des inconvénients ? ' +
      'Invitée : Oui, il faut du temps. Si vous êtes pressé, allez au magasin. Et n’oubliez pas de vérifier les fermetures !',
    questions: [
      {
        prompt: 'Pourquoi a-t-elle commencé à acheter d’occasion ?',
        choices: ['Pour dépenser moins', 'Pour protéger la planète', 'Pour suivre la mode', 'Pour ouvrir un magasin'],
        answer: 0,
        explanation: '« Au départ, c’était pour économiser. »',
      },
      {
        prompt: 'Quel inconvénient cite-t-elle ?',
        choices: ['Cela prend du temps', 'Les vêtements sont usés', 'Les prix ont augmenté', 'Il y a peu de choix'],
        answer: 0,
        explanation: '« Oui, il faut du temps. »',
      },
    ],
  },
  {
    id: 'l072',
    level: 'B1',
    title: 'La musicienne du métro',
    text:
      'Journaliste : Vous jouez dans le métro depuis dix ans. Vous préférez cela à une salle de concert ? ' +
      'Musicienne : Ce n’est pas pareil. Dans une salle, le public a payé, il écoute poliment. ' +
      'Ici, si quelqu’un s’arrête, c’est que la chanson l’a vraiment touché. Journaliste : Vous gagnez votre vie ainsi ? ' +
      'Musicienne : En partie. Je donne aussi des cours de violon. Journaliste : Un beau souvenir ? ' +
      'Musicienne : Un homme pressé a raté trois trains pour m’écouter. À la fin, il pleurait. ' +
      'Il m’a dit que sa mère jouait le même air.',
    questions: [
      {
        prompt: 'Pourquoi aime-t-elle jouer dans le métro ?',
        choices: [
          'La réaction des gens est sincère',
          'Elle gagne plus d’argent que dans une salle',
          'Le public est plus poli',
          'Elle y joue moins longtemps',
        ],
        answer: 0,
        explanation: '« Si quelqu’un s’arrête, c’est que la chanson l’a vraiment touché. »',
      },
      {
        prompt: 'Pourquoi l’homme pleurait-il ?',
        choices: ['La musique lui rappelait sa mère', 'Il avait raté son train', 'Il avait perdu son emploi', 'Il voulait apprendre le violon'],
        answer: 0,
        explanation: '« Il m’a dit que sa mère jouait le même air. »',
      },
    ],
  },
  {
    id: 'l073',
    level: 'B1',
    title: 'Le compost en appartement',
    text:
      'Animatrice : Est-ce qu’on peut composter quand on vit en appartement ? Spécialiste : Bien sûr ! ' +
      'Il suffit d’un petit bac dans la cuisine. On y met les restes de légumes, le marc de café, les coquilles d’œufs. ' +
      'Animatrice : Et l’odeur ? Spécialiste : Il n’y en a pas si on évite la viande et le fromage. ' +
      'Animatrice : Que fait-on du compost ensuite ? ' +
      'Spécialiste : On le donne à ses plantes, ou bien au jardin communautaire du quartier. ' +
      'En trois mois, vos ordures diminuent de moitié. C’est très encourageant !',
    questions: [
      {
        prompt: 'Comment éviter les mauvaises odeurs ?',
        choices: ['Ne pas mettre de viande', 'Sortir le bac chaque jour', 'Garder la fenêtre ouverte', 'Ajouter du café'],
        answer: 0,
        explanation: '« Il n’y en a pas si on évite la viande et le fromage. »',
      },
      {
        prompt: 'Quel résultat la spécialiste trouve-t-elle encourageant ?',
        choices: ['La forte baisse des déchets', 'La beauté des plantes', 'Le prix peu élevé du petit bac', 'L’aide des voisins'],
        answer: 0,
        explanation: '« En trois mois, vos ordures diminuent de moitié. » Les ordures = les déchets.',
      },
    ],
  },
  {
    id: 'l074',
    level: 'B1',
    title: 'Un congé parental partagé',
    text:
      'Collègue : J’ai appris que ta femme est enceinte, félicitations ! Thomas : Merci ! Elle va accoucher en mars. ' +
      'Collègue : Tu vas prendre un congé parental ? Thomas : Oui, trois mois, après elle. ' +
      'Comme ça, notre fille aura un parent à la maison plus longtemps. Collègue : Et le patron, qu’est-ce qu’il en pense ? ' +
      'Thomas : Il a été surpris, mais il soutient mon choix. Je vais former quelqu’un avant de partir. ' +
      'Collègue : Tu n’as pas peur de t’ennuyer ? Thomas : Avec un bébé ? Je pense que je manquerai surtout de sommeil !',
    questions: [
      {
        prompt: 'Pourquoi prend-il son congé après celui de sa femme ?',
        choices: [
          'Pour que l’enfant soit gardée plus longtemps à la maison',
          'Parce que le patron l’a exigé',
          'Pour avoir le temps de finir un projet important au bureau',
          'Parce que sa femme préfère travailler',
        ],
        answer: 0,
        explanation: '« Comme ça, notre fille aura un parent à la maison plus longtemps. »',
      },
      {
        prompt: 'Que fera-t-il avant son départ ?',
        choices: ['Il préparera un remplaçant', 'Il changera de poste', 'Il prendra des vacances', 'Il travaillera la nuit'],
        answer: 0,
        explanation: '« Je vais former quelqu’un avant de partir. »',
      },
    ],
  },
  {
    id: 'l075',
    level: 'B1',
    title: 'Arrêter de fumer',
    text:
      'Pharmacien : Vous voulez arrêter de fumer ? ' +
      'Cliente : Oui, j’ai déjà essayé deux fois, mais j’ai recommencé à cause du stress. Pharmacien : C’est très courant. ' +
      'En moyenne, il faut plusieurs essais. À quel moment avez-vous le plus envie de fumer ? ' +
      'Cliente : Après les repas, avec mon café. ' +
      'Pharmacien : Alors, changez cette routine : buvez un thé, sortez marcher dix minutes. ' +
      'Je peux aussi vous proposer des timbres. Cliente : Ça coûte cher ? Pharmacien : Souvent, l’assurance les rembourse. ' +
      'Et je vous appellerai dans une semaine pour savoir comment vous allez.',
    questions: [
      {
        prompt: 'Pourquoi a-t-elle recommencé à fumer ?',
        choices: ['Elle était stressée', 'Elle avait grossi', 'Ses amis fument', 'Les timbres coûtaient trop cher'],
        answer: 0,
        explanation: '« J’ai recommencé à cause du stress. »',
      },
      {
        prompt: 'Que lui conseille le pharmacien après les repas ?',
        choices: ['De changer ses habitudes', 'De boire plus de café', 'De dormir un peu', 'De téléphoner à un ami'],
        answer: 0,
        explanation: '« Alors, changez cette routine : buvez un thé, sortez marcher dix minutes. »',
      },
    ],
  },
];
