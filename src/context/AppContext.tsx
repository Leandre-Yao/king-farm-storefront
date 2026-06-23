import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, User, UserRole, Order, Tip } from '../types';

interface AppContextType {
  user: User | null;
  role: UserRole;
  setRole: (role: UserRole) => void;
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  orders: Order[];
  addOrder: (order: Order) => void;
  tips: Tip[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Lapin de chair (Californien)',
    category: 'Lapins',
    subcategory: 'Lapins de chair',
    race: 'Californien',
    sex: 'male',
    age: '3 mois',
    weight: '2.5 kg',
    description: 'Lapin de chair de qualité supérieure, élevé en plein air et nourri aux céréales naturelles.',
    price: 8500,
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/ebbee2b6-2d7a-4b6d-96c4-ef5c4844d80e/rabbit---chair-add11564-1782201336007.webp'],
    stock: 15,
    breederId: 'breeder1',
    breederName: "Ferme N'Dri",
    rating: 4.8,
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Poulet Brahma Géant',
    category: 'Poulets Brahmas',
    subcategory: 'Adultes',
    race: 'Brahma',
    sex: 'couple',
    age: '6 mois',
    description: 'Magnifique couple de Brahmas géants, excellents reproducteurs et très sociables.',
    price: 45000,
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/ebbee2b6-2d7a-4b6d-96c4-ef5c4844d80e/brahma-chicken-a1942bd8-1782201337135.webp'],
    stock: 2,
    breederId: 'breeder2',
    breederName: 'King Farm Main',
    rating: 5.0,
    isFeatured: true,
    isNew: true,
  },
  {
    id: '3',
    name: 'Caille Adulte Reproductrice',
    category: 'Cailles',
    subcategory: 'Adultes',
    description: 'Cailles pondeuses en pleine santé, idéales pour commencer votre propre élevage.',
    price: 1500,
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/ebbee2b6-2d7a-4b6d-96c4-ef5c4844d80e/quails-15f45045-1782201336947.webp'],
    stock: 50,
    breederId: 'breeder1',
    breederName: "Ferme N'Dri",
    rating: 4.5,
  },
  {
    id: '4',
    name: 'Viande de lapin fumée',
    category: 'Viande de lapin',
    subcategory: 'Viande fumée',
    weight: '1 kg',
    description: 'Viande de lapin fumée au bois de hêtre, prête à la consommation ou à cuisiner.',
    price: 12000,
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/ebbee2b6-2d7a-4b6d-96c4-ef5c4844d80e/smoked-rabbit-meat-bd794c20-1782201337028.webp'],
    stock: 10,
    breederId: 'breeder2',
    breederName: 'King Farm Main',
    rating: 4.9,
    isPromotion: true,
  },
  {
    id: '5',
    name: 'Œufs de consommation (Cailles)',
    category: 'Cailles',
    subcategory: 'Œufs de consommation',
    description: 'Plateau de 30 œufs de caille frais, riches en nutriments et vitamines.',
    price: 3500,
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/ebbee2b6-2d7a-4b6d-96c4-ef5c4844d80e/farm-eggs-7f2b190e-1782201336742.webp'],
    stock: 25,
    breederId: 'breeder1',
    breederName: "Ferme N'Dri",
    rating: 4.7,
  }
];

const INITIAL_TIPS: Tip[] = [
  {
    id: '1',
    title: "Guide de démarrage : L'élevage de lapins",
    category: 'rabbits',
    content: "L'élevage de lapins, ou cuniculture, demande de la rigueur et de la passion...",
    author: 'Expert King Farm',
    date: '2024-05-20',
  },
  {
    id: '2',
    title: 'Alimentation des poulets Brahma',
    category: 'brahmas',
    content: 'Les Brahmas sont des poulets de grande taille qui nécessitent une alimentation équilibrée...',
    author: 'Éleveur Pro',
    date: '2024-05-18',
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('client');
  const [user, setUser] = useState<User | null>({
    id: 'user1',
    name: 'Jean Dupont',
    email: 'jean@example.com',
    role: 'client',
    phone: '0700000000',
    address: 'Cocody Angré',
    city: 'Abidjan',
  });
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [tips] = useState<Tip[]>(INITIAL_TIPS);

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => setCart([]);

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    clearCart();
  };

  return (
    <AppContext.Provider value={{
      user,
      role,
      setRole,
      products,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      orders,
      addOrder,
      tips,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
