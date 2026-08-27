export type ScreenId =
  | "home"
  | "chat"
  | "meals"
  | "recipes"
  | "pantry"
  | "recommendations"
  | "nutrition"
  | "grocery"
  | "history"
  | "progress"
  | "settings";

export interface Meal {
  id: number;
  title: string;
  time: string;
  diff: string;
  cost: string;
  cal: number;
  protein: number;
  img: string;
  have: string[];
  missing: string[];
  reasons: string[];
}

export interface PantryItem {
  name: string;
  qty: string;
  exp: string;
  status: "urgent" | "soon" | "ok";
  icon: string;
  img?: string; // optional path to a real photo, e.g. "/pantry/chicken.png" — falls back to `icon` (emoji) if not set
}

export interface Store {
  name: string;
  total: number;
  badge: string | null;
  eta: string;
  color: string;
}

export interface ChatCard {
  title: string;
  why: string[];
  cost: string;
  time: string;
  img: string;
}

export interface ChatMessage {
  role: "user" | "nyvo";
  text: string;
  card?: ChatCard;
}