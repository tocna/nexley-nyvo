export interface GroceryStore {
  id: string;
  name: string;
  rating: number;
  eta: string;
  perk: string;
  deliveryFee: number;
  freeDeliveryOver: number;
  itemsAvailable: number;
  itemsTotal: number;
  insight: string;
  nyvoPick?: boolean;
  savings?: string;
  brandColor: string;
  brandTint: string;
}

export interface Category {
  id: string;
  label: string;
  emoji: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  weight: string;
  category: string;
  price: number;
  prevPrice?: number;
  rating: number;
  reviews: number;
  eta: string;
  img: string;
  tag?: string;
}

export interface Recommendation {
  productId: string;
  reason: string;
}

export const STORES: GroceryStore[] = [
  {
    id: "costco",
    name: "Costco",
    rating: 4.8,
    eta: "45 min",
    perk: "Free delivery over $35",
    deliveryFee: 8.0,
    freeDeliveryOver: 35,
    itemsAvailable: 48,
    itemsTotal: 50,
    insight: "Lowest total for your cart today",
    nyvoPick: true,
    savings: "Save $4.20",
    brandColor: "#005DAA",
    brandTint: "#E8F1FA",
  },
  {
    id: "walmart",
    name: "Walmart",
    rating: 4.7,
    eta: "35 min",
    perk: "Lowest produce prices",
    deliveryFee: 8.0,
    freeDeliveryOver: 50,
    itemsAvailable: 47,
    itemsTotal: 50,
    insight: "Best fresh produce quality",
    brandColor: "#0071CE",
    brandTint: "#E8F2FC",
  },
  {
    id: "amazon-fresh",
    name: "Amazon Fresh",
    rating: 4.9,
    eta: "22 min",
    perk: "Fastest delivery",
    deliveryFee: 8.0,
    freeDeliveryOver: 40,
    itemsAvailable: 50,
    itemsTotal: 50,
    insight: "Fastest delivery today",
    brandColor: "#146EB4",
    brandTint: "#EAF3FB",
  },
  {
    id: "kroger",
    name: "Kroger",
    rating: 4.6,
    eta: "30 min",
    perk: "Best weekly specials",
    deliveryFee: 8.0,
    freeDeliveryOver: 50,
    itemsAvailable: 44,
    itemsTotal: 50,
    insight: "Best meat prices today",
    brandColor: "#00529C",
    brandTint: "#E8F1FA",
  },
];

// Per-store cart totals for the price-comparison strip
export const STORE_TOTALS: Record<string, { total: number; save?: number }> = {
  costco: { total: 41.8, save: 4.2 },
  walmart: { total: 43.6 },
  "amazon-fresh": { total: 46.2 },
  kroger: { total: 44.8 },
};

export const CATEGORIES: Category[] = [
  { id: "meat", label: "Meat", emoji: "🥩" },
  { id: "dairy", label: "Dairy", emoji: "🥛" },
  { id: "produce", label: "Produce", emoji: "🍎" },
  { id: "bakery", label: "Bakery", emoji: "🥖" },
  { id: "drinks", label: "Drinks", emoji: "🥤" },
  { id: "snacks", label: "Snacks", emoji: "🍪" },
  { id: "frozen", label: "Frozen", emoji: "🧊" },
  { id: "organic", label: "Organic", emoji: "🌿" },
  { id: "vegan", label: "Vegan", emoji: "🌱" },
  { id: "deals", label: "Deals", emoji: "⭐" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Chicken Breast",
    brand: "Perdue",
    weight: "2 lb",
    category: "meat",
    price: 8.49,
    rating: 5,
    reviews: 1200,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=500&auto=format&fit=crop",
    tag: "Matches tonight's plan",
  },
  {
    id: "p2",
    name: "Wild Salmon Fillet",
    brand: "Ocean Prime",
    weight: "1 lb",
    category: "meat",
    price: 11.99,
    prevPrice: 14.49,
    rating: 4.5,
    reviews: 640,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=500&auto=format&fit=crop",
    tag: "On sale",
  },
  {
    id: "p3",
    name: "Whole Milk",
    brand: "Organic Valley",
    weight: "1 gal",
    category: "dairy",
    price: 4.29,
    rating: 4.8,
    reviews: 980,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "p4",
    name: "Greek Yogurt",
    brand: "Fage",
    weight: "32 oz",
    category: "dairy",
    price: 5.49,
    rating: 4.9,
    reviews: 2100,
    eta: "45 min",
    img: "/mealplan/greek-yogurt-berries-granola.jpg",
    tag: "Kids' favorite",
  },
  {
    id: "p5",
    name: "Avocados",
    brand: "Fresh Farms",
    weight: "4 ct",
    category: "produce",
    price: 3.99,
    rating: 4.6,
    reviews: 512,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "p6",
    name: "Organic Broccoli",
    brand: "Nature's Best",
    weight: "1 lb",
    category: "produce",
    price: 2.49,
    prevPrice: 1.99,
    rating: 4.4,
    reviews: 340,
    eta: "45 min",
    img: "/pantry/broccoli.jpg",
    tag: "Organic +$0.50",
  },
  {
    id: "p7",
    name: "Sourdough Loaf",
    brand: "Village Bakery",
    weight: "24 oz",
    category: "bakery",
    price: 4.99,
    rating: 4.9,
    reviews: 780,
    eta: "45 min",
    img: "/grocery/sourdough-loaf.jpg",
  },
  {
    id: "p8",
    name: "Croissants",
    brand: "Village Bakery",
    weight: "6 ct",
    category: "bakery",
    price: 6.49,
    rating: 4.7,
    reviews: 410,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "p9",
    name: "Sparkling Water",
    brand: "LaCroix",
    weight: "12 pk",
    category: "drinks",
    price: 5.99,
    rating: 4.6,
    reviews: 1500,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "p10",
    name: "Cold Brew Coffee",
    brand: "Stumptown",
    weight: "32 oz",
    category: "drinks",
    price: 7.49,
    rating: 4.8,
    reviews: 690,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "p11",
    name: "Almond Butter Bites",
    brand: "RXBAR",
    weight: "8 ct",
    category: "snacks",
    price: 6.99,
    rating: 4.5,
    reviews: 320,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?q=80&w=500&auto=format&fit=crop",
    tag: "Higher protein",
  },
  {
    id: "p12",
    name: "Tortilla Chips",
    brand: "Siete",
    weight: "11 oz",
    category: "snacks",
    price: 4.49,
    rating: 4.6,
    reviews: 890,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "p13",
    name: "Frozen Mixed Berries",
    brand: "Nature's Best",
    weight: "16 oz",
    category: "frozen",
    price: 4.79,
    rating: 4.7,
    reviews: 460,
    eta: "45 min",
    img: "/grocery/frozen-mixed-berries.jpg",
  },
  {
    id: "p14",
    name: "Vegan Burger Patties",
    brand: "Beyond Meat",
    weight: "4 ct",
    category: "vegan",
    price: 8.99,
    rating: 4.5,
    reviews: 720,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1550317138-10000687a72b?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "p15",
    name: "Organic Spinach",
    brand: "Nature's Best",
    weight: "5 oz",
    category: "organic",
    price: 3.49,
    rating: 4.8,
    reviews: 380,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=500&auto=format&fit=crop",
    tag: "Pairs with your cart",
  },
  {
    id: "p16",
    name: "Brown Rice",
    brand: "Lundberg",
    weight: "2 lb",
    category: "deals",
    price: 3.29,
    prevPrice: 4.29,
    rating: 4.7,
    reviews: 610,
    eta: "45 min",
    img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=500&auto=format&fit=crop",
    tag: "Frequently purchased",
  },
];

export const RECOMMENDATIONS: Recommendation[] = [
  { productId: "p16", reason: "Buy this instead and save $1.00" },
  { productId: "p11", reason: "Higher protein option" },
  { productId: "p6", reason: "Organic alternative — only $0.50 more" },
  { productId: "p4", reason: "Kids' favorite" },
  { productId: "p15", reason: "Pairs well with tonight's meal plan" },
];

export const DEALS = {
  todaysDeals: ["p2", "p6", "p16"],
  flashSales: ["p9", "p12"],
  bogo: ["p8"],
  weeklySpecials: ["p7", "p13"],
  trendingNearYou: ["p1", "p14"],
  seasonalPicks: ["p5", "p15"],
};

export const NYVO_HEADLINE = "Costco saves you $4.20 on this order and still gets everything there by 6:15pm.";