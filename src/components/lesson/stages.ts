import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import type { Skill } from '../../lib/db';
import type { Stage } from '../../lib/lesson';

export type IconName = ComponentProps<typeof Ionicons>['name'];

// How each stage of the lesson looks and presents itself, the same on the Today screen and in the lesson.
export const STAGE_LOOK: Record<Stage, { title: string; icon: IconName; skill: Skill }> = {
  review: {
    title: 'Réviser',
    icon: 'refresh',
    skill: 'vocab',
  },
  discover: {
    title: 'Découvrir',
    icon: 'bulb',
    skill: 'reading',
  },
  understand: {
    title: 'Comprendre',
    icon: 'headset',
    skill: 'listening',
  },
  express: {
    title: 'S’exprimer',
    icon: 'mic',
    skill: 'speaking',
  },
  recap: {
    title: 'Bilan',
    icon: 'flag',
    skill: 'writing',
  },
};
