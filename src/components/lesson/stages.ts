import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import type { Skill } from '../../lib/db';
import type { Stage } from '../../lib/lesson';

export type IconName = ComponentProps<typeof Ionicons>['name'];

// How each stage of the lesson looks and presents itself, the same on the Today screen and in the lesson.
export const STAGE_LOOK: Record<Stage, { title: string; icon: IconName; skill: Skill; goal: string; why: string }> = {
  review: {
    title: 'Réviser',
    icon: 'refresh',
    skill: 'vocab',
    goal: 'Retrouvez de mémoire ce que vous avez déjà vu.',
    why: 'Chercher la réponse avant de la voir, juste avant de l’oublier : c’est ce qui la fixe le mieux.',
  },
  discover: {
    title: 'Découvrir',
    icon: 'bulb',
    skill: 'reading',
    goal: 'Apprenez quelques mots et une règle.',
    why: 'Vous allez les retrouver dans les documents d’aujourd’hui, puis les utiliser vous-même.',
  },
  understand: {
    title: 'Comprendre',
    icon: 'headset',
    skill: 'listening',
    goal: 'Écoutez un document, puis lisez un texte.',
    why: 'D’abord l’idée générale, ensuite les détails. Pas besoin de comprendre chaque mot.',
  },
  express: {
    title: 'S’exprimer',
    icon: 'mic',
    skill: 'speaking',
    goal: 'Dites-le, puis écrivez-le.',
    why: 'Essayez d’abord, comparez ensuite avec un modèle : c’est là qu’on voit ce qui manque.',
  },
  recap: {
    title: 'Bilan',
    icon: 'flag',
    skill: 'writing',
    goal: 'Écrivez les mots du jour sans aide.',
    why: 'Vos erreurs d’aujourd’hui reviennent maintenant, puis encore dans les prochains jours.',
  },
};
