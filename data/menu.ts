export type Category =
  | "Burgers"
  | "Pizza"
  | "Biryani"
  | "Pakistani"
  | "Chinese"
  | "BBQ"
  | "Karahi"
  | "Desserts"
  | "Drinks";

export type MenuItem = {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  discountPrice?: number;
  image: string;
  video?: string;
  featured?: boolean;
  bestSeller?: boolean;
};

export const categories: Category[] = [
  "Biryani",
  "Burgers",
  "Pizza",
  "Karahi",
  "BBQ",
  "Pakistani",
  "Chinese",
  "Desserts",
  "Drinks",
];

export const menu: MenuItem[] = [
  { id: "chicken-biryani", name: "Chicken Biryani", category: "Biryani", description: "Basmati chawal, dum par pakti hui, bhuna masala ke saath.", price: 450, discountPrice: 399, image: "/images/biryani.jpg", video: "/images/biryani.mp4", featured: true, bestSeller: true },
  { id: "zinger-burger", name: "Zinger Burger", category: "Burgers", description: "Crispy chicken fillet, cheese aur special sauce.", price: 520, image: "/images/burger.jpg", video: "/images/burger.mp4", featured: true },
  { id: "tikka-pizza", name: "Chicken Tikka Pizza", category: "Pizza", description: "Smoky tikka, capsicum aur mozzarella, stone-baked.", price: 1100, discountPrice: 990, image: "/images/pizza.jpg", video: "/images/pizza.mp4" },
  { id: "chicken-karahi", name: "Chicken Karahi", category: "Karahi", description: "Tamatar, adrak aur hari mirch ke saath, dheemi aanch par.", price: 1200, discountPrice: 1050, image: "/images/karahi.jpg", video: "/images/karahi.mp4", featured: true },
  { id: "seekh-kebab", name: "Seekh Kebab", category: "BBQ", description: "Charcoal par bhuney hue, 6 pieces, mint chutney ke saath.", price: 750, image: "/images/bbq.jpg", video: "/images/bbq.mp4", featured: true },
  { id: "beef-nihari", name: "Beef Nihari", category: "Pakistani", description: "Dheemi aanch par pakti rich nihari, naan ke saath.", price: 850, image: "/images/nihari.jpg", video: "/images/nihari.mp4", featured: true },
  { id: "chicken-manchurian", name: "Chicken Manchurian", category: "Chinese", description: "Crispy chicken, spicy manchurian sauce aur spring onion.", price: 500, image: "/images/chinese.jpg", video: "/images/chinese.mp4" },
  { id: "lava-cake", name: "Chocolate Lava Cake", category: "Desserts", description: "Garam chocolate center ke saath, vanilla ice cream.", price: 400, image: "/images/dessert.jpg", video: "/images/dessert.mp4" },
  { id: "mint-margarita", name: "Mint Margarita", category: "Drinks", description: "Taaza pudina, lemon aur soda. Thandi aur refreshing.", price: 200, image: "/images/drink.jpg", video: "/images/drink.mp4" },
];

export type HeroSlide = {
  id: string;
  name: string;
  category: string;
  price: number | null;
  image: string;
  video: string;
};

// Hero mein sab se pehle bari spread, phir har dish ki video ek ek karke
export const heroReel: HeroSlide[] = [
  { id: "spread", name: "Bari Food Spread", category: "Feast", price: null, image: "/images/hero.jpg", video: "/images/hero-spread.mp4" },
  ...menu
    .filter((m) => m.video)
    .map((m) => ({
      id: m.id,
      name: m.name,
      category: m.category,
      price: m.discountPrice ?? m.price,
      image: m.image,
      video: m.video as string,
    })),
];