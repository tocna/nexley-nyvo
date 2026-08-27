export interface MealEntry {
  id: string;
  name: string;
  cal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface MealGroup {
  id: string;
  label: string;
  time: string;
  items: MealEntry[];
}

export interface DailyGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  water: number; // glasses
  fiber: number;
}

export interface DailyTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  water: number;
  fiber: number;
  burned: number;
}

export interface TrendPoint {
  day: string;
  calories: number;
  protein: number;
}

export interface NutritionInsight {
  text: string;
  tone: "positive" | "tip";
}

// --- Mock data (swap for API response later) ---

export const GOALS: DailyGoals = {
  calories: 2200,
  protein: 150,
  carbs: 250,
  fat: 70,
  water: 8,
  fiber: 30,
};

export const TOTALS: DailyTotals = {
  calories: 1620,
  protein: 115,
  carbs: 180,
  fat: 52,
  water: 6,
  fiber: 18,
  burned: 340,
};

export const MEAL_LOG: MealGroup[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    time: "7:40 AM",
    items: [
      { id: "b1", name: "Oatmeal", cal: 220, protein: 8, carbs: 38, fat: 4 },
      { id: "b2", name: "Banana", cal: 105, protein: 1, carbs: 27, fat: 0 },
      { id: "b3", name: "Eggs (2)", cal: 156, protein: 13, carbs: 1, fat: 11 },
    ],
  },
  {
    id: "lunch",
    label: "Lunch",
    time: "12:30 PM",
    items: [
      { id: "l1", name: "Chicken Salad", cal: 380, protein: 34, carbs: 14, fat: 20 },
      { id: "l2", name: "Brown Rice", cal: 215, protein: 5, carbs: 45, fat: 2 },
    ],
  },
  {
    id: "dinner",
    label: "Dinner",
    time: "7:05 PM",
    items: [
      { id: "d1", name: "Salmon", cal: 367, protein: 39, carbs: 0, fat: 22 },
      { id: "d2", name: "Vegetables", cal: 95, protein: 4, carbs: 18, fat: 1 },
    ],
  },
  {
    id: "snacks",
    label: "Snacks",
    time: "3:15 PM",
    items: [{ id: "s1", name: "Greek Yogurt", cal: 130, protein: 12, carbs: 9, fat: 4 }],
  },
];

export const WEEKLY_TREND: TrendPoint[] = [
  { day: "Mon", calories: 2050, protein: 130 },
  { day: "Tue", calories: 1980, protein: 142 },
  { day: "Wed", calories: 2210, protein: 118 },
  { day: "Thu", calories: 1890, protein: 138 },
  { day: "Fri", calories: 2040, protein: 150 },
  { day: "Sat", calories: 2260, protein: 120 },
  { day: "Sun", calories: 1620, protein: 115 },
];

export const INSIGHTS: NutritionInsight[] = [
  { text: "You consistently meet your protein goals.", tone: "positive" },
  { text: "Water intake has improved by 15% this week.", tone: "positive" },
  { text: "You're consuming fewer added sugars this week.", tone: "positive" },
  { text: "Try increasing fiber intake tomorrow.", tone: "tip" },
];

export function mealGroupTotals(group: MealGroup) {
  return group.items.reduce(
    (acc, i) => ({
      cal: acc.cal + i.cal,
      protein: acc.protein + i.protein,
      carbs: acc.carbs + i.carbs,
      fat: acc.fat + i.fat,
    }),
    { cal: 0, protein: 0, carbs: 0, fat: 0 }
  );
}
