export type UserRole = 'client' | 'breeder' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  address?: string;
  city?: string;
  farmName?: string;
  avatar?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  subcategories?: string[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  race?: string;
  sex?: 'male' | 'female' | 'couple';
  age?: string;
  weight?: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
  breederId: string;
  breederName: string;
  rating: number;
  isFeatured?: boolean;
  isNew?: boolean;
  isPromotion?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  paymentMethod: 'orange' | 'mtn' | 'moov' | 'wave' | 'cod';
  address: string;
  city: string;
  shippingFee: number;
}

export interface Tip {
  id: string;
  title: string;
  category: 'rabbits' | 'brahmas' | 'quails' | 'general';
  content: string;
  author: string;
  date: string;
  imageUrl?: string;
}
