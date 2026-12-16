export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  sort_order: number;
  active: number;
  created_at: string;
  product_count?: number;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  compare_at_price: number | null;
  category_id: number | null;
  category_name?: string;
  category_slug?: string;
  images: string[];
  colors: string[];
  sizes: string[];
  stock: number;
  is_new: number;
  is_bestseller: number;
  active: number;
  created_at: string;
};

export type OrderItem = {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
  image?: string;
};

export type Order = {
  id: number;
  code: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  items: OrderItem[];
  subtotal: number;
  delivery_preference: string;
  address: string;
  instructions: string;
  status: string;
  created_at: string;
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  active: number;
  sort_order: number;
};

export type Banner = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
};

export type SiteSettings = {
  brand: { name: string; slogan: string; description: string };
  contact: {
    whatsapp: string;
    phone: string;
    email: string;
    address: string;
    hours: string;
    mapEmbedUrl: string;
  };
  socials: {
    instagram: string;
    facebook: string;
    tiktok: string;
    whatsapp: string;
    youtube: string;
  };
  banners: Banner[];
  promotion: {
    active: boolean;
    label: string;
    title: string;
    description: string;
    code: string;
  };
  gallery: { image: string; caption: string }[];
  seo: { title: string; description: string; keywords: string };
};

export type CartLine = {
  key: string;
  productId: number;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
  color?: string;
  size?: string;
  stock: number;
};

export type Admin = {
  id: number;
  email: string;
  name: string;
};
