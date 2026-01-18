export type MealType = 'Carne' | 'Peixe' | 'Outro';

export const MEAL_TYPE_ICONS: Record<MealType, string> = {
  'Carne': '🍖',
  'Peixe': '🐟',
  'Outro': '🥗'
};

export interface Meal {
  id: string;
  name: string;
  type: MealType;
  allowLunch: boolean;
  allowDinner: boolean;
}

export const DAYS_OF_WEEK = [
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
  'Domingo'
] as const;

export type DayOfWeek = typeof DAYS_OF_WEEK[number];

// Key format: "Day-Type", e.g., "Segunda-Almoço"
export type WeekPlan = Record<string, string>;

export interface MealHistory {
  lastWeekMeals: string[];
}
