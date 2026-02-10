export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  emoji: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export const BAKERY_PRODUCTS: Product[] = [
  // Pane
  { id: "p1", name: "Pane Casereccio", price: 3.50, category: "Pane", emoji: "🍞" },
  { id: "p2", name: "Focaccia", price: 4.00, category: "Pane", emoji: "🫓" },
  { id: "p3", name: "Ciabatta", price: 2.50, category: "Pane", emoji: "🥖" },
  { id: "p4", name: "Grissini", price: 2.00, category: "Pane", emoji: "🥖" },
  // Dolci
  { id: "d1", name: "Cornetto", price: 1.50, category: "Dolci", emoji: "🥐" },
  { id: "d2", name: "Cannolo", price: 3.00, category: "Dolci", emoji: "🧁" },
  { id: "d3", name: "Tiramisù", price: 4.50, category: "Dolci", emoji: "🍰" },
  { id: "d4", name: "Biscotti", price: 2.50, category: "Dolci", emoji: "🍪" },
  { id: "d5", name: "Sfogliatella", price: 2.80, category: "Dolci", emoji: "🥮" },
  // Bevande
  { id: "b1", name: "Caffè", price: 1.20, category: "Bevande", emoji: "☕" },
  { id: "b2", name: "Cappuccino", price: 1.80, category: "Bevande", emoji: "☕" },
  { id: "b3", name: "Succo d'Arancia", price: 2.50, category: "Bevande", emoji: "🍊" },
  { id: "b4", name: "Acqua", price: 1.00, category: "Bevande", emoji: "💧" },
  // Pizza
  { id: "pz1", name: "Pizza Margherita", price: 5.00, category: "Pizza", emoji: "🍕" },
  { id: "pz2", name: "Pizza Rustica", price: 5.50, category: "Pizza", emoji: "🍕" },
];

export const CATEGORIES = ["Tutti", "Pane", "Dolci", "Bevande", "Pizza"];
