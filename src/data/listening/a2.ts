import type { ComprehensionItem } from '../comprehension.ts';

// A2 listening: messages, announcements and short everyday conversations, 50 to 75 words.
export const LISTENING_A2: ComprehensionItem[] = [
  {
    id: 'l044',
    level: 'A2',
    title: 'Visite d’un appartement',
    text:
      'Propriétaire : Voici l’appartement. Il est au troisième étage, mais il y a un ascenseur. Locataire : La cuisine est petite. ' +
      'Propriétaire : Oui, mais il y a un grand balcon. Locataire : Est-ce que l’électricité est comprise dans le loyer ? ' +
      'Propriétaire : Non, seulement l’eau chaude. Locataire : D’accord. Je voudrais déménager en juillet.',
    questions: [
      {
        prompt: 'Qu’est-ce que la locataire trouve petit ?',
        choices: ['La cuisine', 'Le balcon', 'L’ascenseur', 'La chambre'],
        answer: 0,
        explanation: '« La cuisine est petite. » Le balcon, lui, est grand.',
      },
      {
        prompt: 'Qu’est-ce qui est compris dans le loyer ?',
        choices: ['L’eau chaude', 'L’électricité', 'Le téléphone', 'Les meubles'],
        answer: 0,
        explanation: '« Non, seulement l’eau chaude. » L’électricité se paie en plus.',
      },
    ],
  },
  {
    id: 'l045',
    level: 'A2',
    title: 'À la gare',
    text:
      'Voyageur : Bonjour, je voudrais un aller simple pour Ottawa, s’il vous plaît. Employée : Pour aujourd’hui ? ' +
      'Voyageur : Non, pour samedi matin. Employée : Il y a un train à huit heures et un autre à dix heures. ' +
      'Voyageur : Je préfère partir à dix heures. Employée : Cela fait cinquante dollars. Vous payez en espèces ? ' +
      'Voyageur : Non, avec ma carte de débit.',
    questions: [
      {
        prompt: 'Quel jour le voyageur part-il ?',
        choices: ['Samedi', 'Aujourd’hui', 'Demain', 'Dimanche'],
        answer: 0,
        explanation: '« Non, pour samedi matin. » Il ne part pas aujourd’hui.',
      },
      {
        prompt: 'Comment paie-t-il ?',
        choices: ['Avec sa carte de débit', 'En espèces', 'Avec son téléphone', 'Avec un chèque'],
        answer: 0,
        explanation: '« Non, avec ma carte de débit. » « En espèces » = avec des billets et des pièces.',
      },
    ],
  },
  {
    id: 'l046',
    level: 'A2',
    title: 'L’anniversaire de papa',
    text:
      'Bonjour Léa, c’est ton frère. L’anniversaire de papa est dimanche, et je prépare un repas à la maison. ' +
      'Maman apporte le gâteau, et moi, je fais la soupe. Est-ce que tu peux acheter des fleurs ? ' +
      'Mon oncle et ma tante arrivent à midi. Ne dis rien à papa, c’est une surprise ! Rappelle-moi ce soir.',
    questions: [
      {
        prompt: 'Que doit faire Léa ?',
        choices: ['Acheter des fleurs', 'Faire la soupe', 'Apporter le gâteau', 'Appeler son père'],
        answer: 0,
        explanation: '« Est-ce que tu peux acheter des fleurs ? » Le gâteau, c’est maman ; la soupe, c’est son frère.',
      },
      {
        prompt: 'Pourquoi Léa ne doit-elle rien dire à son père ?',
        choices: ['Parce que c’est une surprise', 'Parce qu’il est malade', 'Parce qu’il travaille dimanche', 'Parce qu’il n’aime pas les fêtes'],
        answer: 0,
        explanation: '« Ne dis rien à papa, c’est une surprise ! »',
      },
    ],
  },
  {
    id: 'l047',
    level: 'A2',
    title: 'Chez le dentiste',
    text:
      'Réceptionniste : Clinique dentaire, bonjour. Patient : Bonjour, j’ai mal à une dent depuis hier. ' +
      'Est-ce que le dentiste peut me voir aujourd’hui ? Réceptionniste : Attendez, je regarde. Il y a une place à seize heures. ' +
      'Patient : Je finis le travail à dix-sept heures. Réceptionniste : Alors, demain matin à neuf heures ? ' +
      'Patient : Parfait, je serai là.',
    questions: [
      {
        prompt: 'Pourquoi le patient téléphone-t-il ?',
        choices: ['Il a une douleur', 'Il veut annuler sa visite', 'Il cherche du travail', 'Il a perdu un papier'],
        answer: 0,
        explanation: '« J’ai mal à une dent depuis hier. » Avoir mal = avoir une douleur.',
      },
      {
        prompt: 'Quand est le rendez-vous ?',
        choices: ['Demain à neuf heures', 'Aujourd’hui à seize heures', 'Aujourd’hui à dix-sept heures', 'Demain à seize heures'],
        answer: 0,
        explanation: '« Alors, demain matin à neuf heures ? » Il répond : « Parfait, je serai là. »',
      },
    ],
  },
  {
    id: 'l048',
    level: 'A2',
    title: 'Au magasin de chaussures',
    text:
      'Vendeuse : Bonjour, je peux vous aider ? Client : Oui, je cherche des bottes pour l’hiver. ' +
      'Vendeuse : Ces bottes noires sont en solde cette semaine. Client : Elles sont trop petites. Avez-vous la taille au-dessus ? ' +
      'Vendeuse : Oui, mais seulement en brun. Client : Ce n’est pas grave, j’aime bien cette couleur. ' +
      'Où est la cabine d’essayage ? Vendeuse : Au fond, à droite.',
    questions: [
      {
        prompt: 'Quel est le problème avec les bottes noires ?',
        choices: ['La taille', 'Le prix', 'La couleur', 'La qualité'],
        answer: 0,
        explanation: '« Elles sont trop petites. » Il demande donc « la taille au-dessus ».',
      },
      {
        prompt: 'Que va faire le client ?',
        choices: ['Essayer les bottes brunes', 'Payer les bottes noires', 'Revenir la semaine prochaine', 'Aller dans un autre magasin'],
        answer: 0,
        explanation: 'Il aime cette couleur, puis il demande : « Où est la cabine d’essayage ? » C’est l’endroit où on essaie les vêtements.',
      },
    ],
  },
  {
    id: 'l049',
    level: 'A2',
    title: 'Annonce au centre commercial',
    text:
      'Chers clients, le centre commercial ferme dans trente minutes. ' +
      'Demain est un jour férié : tous les magasins seront fermés, sauf la pharmacie. ' +
      'Un petit garçon nommé Hugo attend ses parents au comptoir, près de la sortie. Il a un manteau vert et une tuque rouge. ' +
      'Merci de votre visite et bonne soirée.',
    questions: [
      {
        prompt: 'Quel magasin sera ouvert demain ?',
        choices: ['La pharmacie', 'La librairie', 'L’épicerie', 'Aucun magasin'],
        answer: 0,
        explanation: '« Tous les magasins seront fermés, sauf la pharmacie. » « Sauf » = excepté.',
      },
      {
        prompt: 'Qui est Hugo ?',
        choices: ['Un enfant qui a perdu ses parents', 'Un employé du magasin', 'Un client qui a oublié son manteau', 'Le directeur du centre'],
        answer: 0,
        explanation: '« Un petit garçon nommé Hugo attend ses parents au comptoir. »',
      },
    ],
  },
  {
    id: 'l050',
    level: 'A2',
    title: 'Mon nouveau cours',
    text:
      'Ami : Alors, ce cours de français ? Étudiante : J’adore ! Le professeur est gentil et drôle. Ami : Vous êtes combien ? ' +
      'Étudiante : Douze, et ils viennent de partout. Ami : C’est difficile ? Étudiante : La grammaire, ça va. ' +
      'Mais la prononciation, c’est dur pour moi. Ami : Tu as des devoirs ? Étudiante : Oui, je dois écrire un texte pour jeudi. ' +
      'Je le fais avec une amie.',
    questions: [
      {
        prompt: 'Qu’est-ce qui est difficile pour l’étudiante ?',
        choices: ['La prononciation', 'La grammaire', 'Les devoirs', 'Le professeur'],
        answer: 0,
        explanation: '« Mais la prononciation, c’est dur pour moi. » Pour la grammaire, « ça va ».',
      },
      {
        prompt: 'Que doit-elle faire pour jeudi ?',
        choices: ['Écrire un texte', 'Lire un livre', 'Passer un examen', 'Téléphoner au professeur'],
        answer: 0,
        explanation: '« Oui, je dois écrire un texte pour jeudi. »',
      },
    ],
  },
];
