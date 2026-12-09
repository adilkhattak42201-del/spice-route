export type RestaurantSettings = {
  id: number;
  name: string;
  tagline: string;
  logo_url: string | null;
  city: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  delivery_charge: number;
  free_delivery_above: number;
  currency: string;
  currency_symbol: string;
  hero_description: string;
  stats: { value: string; label: string }[];
};

export type Category = {
  id: string;
  name: string;
  sort_order: number;
  active: boolean;
};

export type MenuItem = {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  discount_price: number | null;
  image: string;
  video: string | null;
  featured: boolean;
  best_seller: boolean;
  available: boolean;
  sort_order: number;
};

export type Coupon = {
  id: string;
  code: string;
  discount_type: "percent" | "fixed";
  value: number;
  min_order: number;
  expires_at: string | null;
  active: boolean;
};

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type Order = {
  id: string;
  code: string;
  status: OrderStatus;
  customer_name: string;
  phone: string;
  address: string;
  notes: string | null;
  payment_method: string;
  coupon_code: string | null;
  subtotal: number;
  discount: number;
  delivery_charge: number;
  total: number;
  created_at: string;
};

export const ORDER_STATUSES: { value: OrderStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "preparing", label: "Preparing" },
  { value: "out_for_delivery", label: "Out for delivery" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];
