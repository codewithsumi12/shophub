// The product catalog of the store.
// Every product has a name, price, image, category, rating,
// stock and a short description.

export const products = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
    category: "Audio",
    rating: 4.8,
    stock: 25,
    description:
      "Premium wireless headphones with active noise cancellation, 40 hours of battery life and soft memory-foam ear cushions. Perfect for music, calls and long travel."
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=800&auto=format&fit=crop",
    category: "Wearables",
    rating: 4.6,
    stock: 40,
    description:
      "Track your workouts, heart rate, sleep and steps with this smart fitness watch. Water resistant with a bright always-on display and 10-day battery life."
  },
  {
    id: 3,
    name: "Ergonomic Office Chair",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800&auto=format&fit=crop",
    category: "Office",
    rating: 4.7,
    stock: 12,
    description:
      "A comfortable ergonomic chair with adjustable lumbar support, breathable mesh back and 4D armrests. Built for long working hours without back pain."
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=800&auto=format&fit=crop",
    category: "Accessories",
    rating: 4.5,
    stock: 30,
    description:
      "Hot-swappable mechanical keyboard with tactile switches, RGB backlight and a solid aluminium frame. Connects with up to 3 devices over Bluetooth."
  },
  {
    id: 5,
    name: "4K Webcam",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=800&auto=format&fit=crop",
    category: "Accessories",
    rating: 4.3,
    stock: 50,
    description:
      "Crystal-clear 4K webcam with auto-focus, low-light correction and a built-in noise-reducing microphone. Plug and play for meetings and streaming."
  },
  {
    id: 6,
    name: "Portable Charger 20,000mAh",
    price: 49,
    image:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?q=80&w=800&auto=format&fit=crop",
    category: "Accessories",
    rating: 4.4,
    stock: 100,
    description:
      "A high-capacity 20,000mAh power bank with fast charging and two USB ports. Charges a phone up to 4 times and fits easily in a pocket or bag."
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=800&auto=format&fit=crop",
    category: "Audio",
    rating: 4.6,
    stock: 35,
    description:
      "Portable Bluetooth speaker with deep bass, 20 hours of playtime and an IPX7 waterproof body. Great for home, picnics and small parties."
  },
  {
    id: 8,
    name: "Laptop Stand",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=800&auto=format&fit=crop",
    category: "Office",
    rating: 4.2,
    stock: 60,
    description:
      "Adjustable aluminium laptop stand with 6 height levels. Improves posture, keeps your laptop cool and folds flat for easy carrying."
  }
];

// the categories used in the navigation and filters
export const categories = ["Audio", "Wearables", "Office", "Accessories"];

// find one product by its id
export function getProductById(id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === Number(id)) {
      return products[i];
    }
  }
  return null;
}
