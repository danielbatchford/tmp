export interface MealNutrition {
  carbs: number;
  netCarbs: number;
  fibre: number;
  protein: number;
  fat: number;
  kcal: number;
}

export interface Meal {
  id: string;
  day: string;
  name: string;
  baselineGL: number;
  baselineNutrition: MealNutrition;
  optimisedName?: string;
  optimisedGL?: number;
  optimisedNutrition?: MealNutrition;
  status: 'baseline' | 'optimising' | 'optimised';
  swapIdea?: string;
  swapBenefit?: string;
}

export const initialMeals: Meal[] = [
  {
    id: 'mon',
    day: 'Monday',
    name: 'Spaghetti bolognese',
    baselineGL: 27.5,
    baselineNutrition: { carbs: 62, netCarbs: 55.5, fibre: 3.5, protein: 31, fat: 24.5, kcal: 616 },
    swapIdea: 'Replace spaghetti with spiralised courgette.',
    swapBenefit: 'Slashes the meal\'s blood sugar impact by over 90% while keeping the rich, meaty sauce you love.',
    optimisedName: 'Courgette spaghetti bolognese',
    optimisedGL: 1.96,
    optimisedNutrition: { carbs: 14, netCarbs: 9.5, fibre: 4.5, protein: 30, fat: 24, kcal: 420 },
    status: 'baseline'
  },
  {
    id: 'tue',
    day: 'Tuesday',
    name: "Charlie Bigham's Shepherd's Pie",
    baselineGL: 32.1,
    baselineNutrition: { carbs: 45, netCarbs: 40, fibre: 5, protein: 28, fat: 30, kcal: 550 },
    swapIdea: 'Make a homemade version using celeriac and cauliflower mash instead of potatoes.',
    swapBenefit: 'Drastically reduces the glycemic load and adds more micronutrients.',
    optimisedName: "Homemade Shepherd's Pie with Celeriac Mash",
    optimisedGL: 4.5,
    optimisedNutrition: { carbs: 20, netCarbs: 14, fibre: 6, protein: 30, fat: 25, kcal: 480 },
    status: 'baseline'
  },
  {
    id: 'wed',
    day: 'Wednesday',
    name: "Sainsbury's Chicken Jalfrezi with Rice",
    baselineGL: 28.5,
    baselineNutrition: { carbs: 55, netCarbs: 51, fibre: 4, protein: 35, fat: 18, kcal: 580 },
    status: 'baseline'
  },
  {
    id: 'thu',
    day: 'Thursday',
    name: 'Roast Chicken with Roast Potatoes & Carrots',
    baselineGL: 35.0,
    baselineNutrition: { carbs: 60, netCarbs: 54, fibre: 6, protein: 40, fat: 25, kcal: 700 },
    status: 'baseline'
  },
  {
    id: 'fri',
    day: 'Friday',
    name: 'Battered Cod and Chips',
    baselineGL: 45.2,
    baselineNutrition: { carbs: 75, netCarbs: 70, fibre: 5, protein: 25, fat: 35, kcal: 850 },
    status: 'baseline'
  },
  {
    id: 'sat',
    day: 'Saturday',
    name: 'Pepperoni Pizza',
    baselineGL: 48.0,
    baselineNutrition: { carbs: 80, netCarbs: 75, fibre: 5, protein: 20, fat: 40, kcal: 900 },
    status: 'baseline'
  },
  {
    id: 'sun',
    day: 'Sunday',
    name: 'Macaroni Cheese',
    baselineGL: 38.5,
    baselineNutrition: { carbs: 65, netCarbs: 62, fibre: 3, protein: 22, fat: 38, kcal: 750 },
    status: 'baseline'
  }
];

export const shoppingListMock = [
  { category: 'Produce (Vegetables & Herbs)', items: [
    { name: 'Courgettes', spec: '4 large', purpose: 'To create spiralised pasta alternative for Bolognese' },
    { name: 'Celeriac', spec: '1 large bulb', purpose: 'To create low-carb mash for Shepherd\'s Pie' },
    { name: 'Cauliflower', spec: '1 head', purpose: 'To blend with celeriac for mash' },
    { name: 'Onions', spec: '1 net', purpose: 'Base for Bolognese and Shepherd\'s Pie' },
    { name: 'Garlic', spec: '2 bulbs', purpose: 'Flavor base for multiple meals' }
  ]},
  { category: 'Meat & Seafood', items: [
    { name: 'Beef Mince (5% fat)', spec: '500g', purpose: 'For Bolognese' },
    { name: 'Lamb Mince', spec: '500g', purpose: 'For Shepherd\'s Pie' }
  ]},
  { category: 'Grocery & Pantry', items: [
    { name: 'Chopped Tomatoes', spec: '2 tins', purpose: 'For Bolognese sauce' },
    { name: 'Beef Stock Cubes', spec: '1 pack', purpose: 'For sauces' }
  ]}
];
