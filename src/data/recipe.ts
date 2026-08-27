export interface RecipeIngredient {
  id: string;
  name: string;
  qty: string;
  img: string;
  inPantry: boolean;
  freshness?: string;
  substitute?: string;
}

export interface RecipeStep {
  id: string;
  step: number;
  title: string;
  time: string;
  usesIngredients: string[];
  tip?: string;
  img?: string; // optional path to a real photo for this step, e.g. "/recipes/step-1-sear-chicken.png" — falls back to the recipe hero image if not set
}

export interface NutritionFacts {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  time: string;
  difficulty: string;
  costPerServing: string;
  servings: number;
}

export interface FeaturedRecipe {
  id: string;
  title: string;
  img: string;
  badges: string[];
  nutritionScore: number;
  facts: NutritionFacts;
  why: string[];
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  personalization: string[];
}

export interface GalleryRecipe {
  id: string;
  title: string;
  img: string;
  time: string;
  cal: number;
  protein: number;
  matchScore: number;
  wasteSaved: string;
}

export const SEARCH_EXAMPLES = [
  "High protein dinner",
  "Something with chicken",
  "15 minute breakfast",
  "Nigerian dinner",
  "Healthy meals for kids",
  "Vegetarian lunch",
];

export const FILTER_CHIPS = [
  "Protein",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Quick Meals",
  "Budget Friendly",
  "Healthy",
  "Kids",
  "Vegetarian",
  "Vegan",
  "Nigerian",
  "Italian",
  "Asian",
  "Low Carb",
  "High Protein",
  "Weight Loss",
  "Muscle Gain",
];

export const PANTRY_STATS = [
  { label: "Ingredients found", value: "23", sub: "in your kitchen" },
  { label: "Expiring soon", value: "4", sub: "within 3 days" },
  { label: "Meals possible", value: "~18", sub: "from current stock" },
];

export const FEATURED_RECIPE: FeaturedRecipe = {
  id: "creamy-garlic-chicken-pasta",
  title: "Creamy Garlic Chicken Pasta",
  img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a3?q=80&w=1200&auto=format&fit=crop",
  badges: ["Uses Pantry Ingredients", "Ready in 25 minutes", "High Protein", "Waste Saving"],
  nutritionScore: 94,
  facts: {
    calories: 610,
    protein: 42,
    carbs: 48,
    fat: 22,
    time: "25 min",
    difficulty: "Easy",
    costPerServing: "$3.10",
    servings: 4,
  },
  why: [
    "Uses your spinach before it expires",
    "Helps you reach today's protein goal",
    "Matches your family's preferences",
    "Uses ingredients already in your kitchen",
    "Saves approximately $8.20 in food waste",
  ],
  personalization: [
    "Made using 12 ingredients already in your pantry",
    "Adjusted for your nutrition goals",
    "Family friendly",
    "Budget conscious",
    "Uses ingredients expiring soon",
  ],
  ingredients: [
    {
      id: "i1",
      name: "Chicken Breast",
      qty: "1.5 lb",
      img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=400&auto=format&fit=crop",
      inPantry: true,
      freshness: "Expires in 1 day",
    },
    {
      id: "i2",
      name: "Spinach",
      qty: "2 cups",
      img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=400&auto=format&fit=crop",
      inPantry: true,
      freshness: "Expires in 2 days",
      substitute: "Kale",
    },
    {
      id: "i3",
      name: "Fettuccine Pasta",
      qty: "12 oz",
      img: "https://images.unsplash.com/photo-1551462147-37885acc36f1?q=80&w=400&auto=format&fit=crop",
      inPantry: true,
      freshness: "Pantry stable",
    },
    {
      id: "i4",
      name: "Garlic",
      qty: "4 cloves",
      img: "https://images.unsplash.com/photo-1615477550927-6ec8445fa89f?q=80&w=400&auto=format&fit=crop",
      inPantry: true,
      freshness: "Pantry stable",
    },
    {
      id: "i5",
      name: "Heavy Cream",
      qty: "1 cup",
      img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=400&auto=format&fit=crop",
      inPantry: false,
      substitute: "Half-and-half",
    },
    {
      id: "i6",
      name: "Parmesan",
      qty: "1/2 cup",
      img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=400&auto=format&fit=crop",
      inPantry: false,
    },
  ],
  steps: [
    {
      id: "s1",
      step: 1,
      title: "Sear the chicken",
      time: "6 min",
      usesIngredients: ["Chicken Breast", "Garlic"],
      tip: "Pat the chicken dry first — it browns faster and gets a better crust.",
      img: "/recipes/step-1-sear-chicken.png",
    },
    {
      id: "s2",
      step: 2,
      title: "Cook chicken until golden",
      time: "8 min",
      usesIngredients: ["Chicken Breast"],
      tip: "Remove the chicken when it reaches 165°F to keep it juicy.",
      img: "/recipes/step-2-cook-chicken-golden.png",
    },
    {
      id: "s3",
      step: 3,
      title: "Build the garlic cream sauce",
      time: "5 min",
      usesIngredients: ["Garlic", "Heavy Cream", "Parmesan"],
      tip: "Lower the heat before adding cream so it doesn't split.",
      img: "/recipes/step-3-garlic-cream-sauce.png",
    },
    {
      id: "s4",
      step: 4,
      title: "Wilt the spinach into the sauce",
      time: "2 min",
      usesIngredients: ["Spinach"],
      tip: "Add spinach off the heat — residual warmth wilts it without overcooking.",
      img: "/recipes/step-4-wilt-spinach.png",
    },
    {
      id: "s5",
      step: 5,
      title: "Toss with pasta and serve",
      time: "4 min",
      usesIngredients: ["Fettuccine Pasta"],
      tip: "Save a splash of pasta water — it loosens the sauce perfectly.",
      img: "/recipes/step-5-toss-pasta.png",
    },
  ],
};

export const GALLERY_RECIPES: GalleryRecipe[] = [
  {
    id: "g1",
    title: "Herb-Roasted Chicken Traybake",
    img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=800&auto=format&fit=crop",
    time: "35 min",
    cal: 520,
    protein: 38,
    matchScore: 96,
    wasteSaved: "$5.40",
  },
  {
    id: "g2",
    title: "Spiced Chickpea Bowl",
    img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=800&auto=format&fit=crop",
    time: "18 min",
    cal: 480,
    protein: 22,
    matchScore: 91,
    wasteSaved: "$2.10",
  },
  {
    id: "g3",
    title: "Garlic Butter Salmon & Greens",
    img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
    time: "24 min",
    cal: 610,
    protein: 39,
    matchScore: 93,
    wasteSaved: "$4.80",
  },
  {
    id: "g4",
    title: "15-Minute Veggie Fried Rice",
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
    time: "15 min",
    cal: 430,
    protein: 18,
    matchScore: 88,
    wasteSaved: "$3.20",
  },
  {
    id: "g5",
    title: "Overnight Oats & Berries",
    img: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=800&auto=format&fit=crop",
    time: "5 min prep",
    cal: 420,
    protein: 18,
    matchScore: 85,
    wasteSaved: "$1.40",
  },
];

export const CHAT_PROMPTS = [
  "Want something spicier?",
  "Need this recipe dairy-free?",
  "Cooking for four?",
  "What ingredients would you like to replace?",
];