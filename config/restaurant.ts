export const restaurant = {
  name: "Spice Route",
  tagline: "Har zaiqa. Ek hi safar.",
  city: "Karachi",
  currency: "PKR",
  currencySymbol: "Rs",
  phone: "+92 300 0000000",
  whatsapp: "923000000000",
  email: "hello@spiceroute.example",
  address: "Shop 12, Main Boulevard, Clifton, Karachi",
  hours: "12:00 PM – 12:00 AM, har din",
  deliveryCharge: 150,
  freeDeliveryAbove: 2000,
  stats: [
    { value: "9", label: "Cuisines" },
    { value: "30 min", label: "Delivery" },
    { value: "4.8", label: "Rating" },
  ],
};

export const money = (n: number) =>
  `${restaurant.currencySymbol} ${n.toLocaleString("en-US")}`;

export const whatsappLink = (text: string) =>
  `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(text)}`;