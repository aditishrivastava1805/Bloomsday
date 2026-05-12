import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export interface Flower {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
  rating?: number;
}

export interface BouquetItem {
  flowerId: string;
  color: string;
  quantity: number;
}

export interface CustomBouquet {
  id: string;
  items: BouquetItem[];
  wrapping?: {
    id: string;
    name: string;
    price: number;
  };
  totalPrice: number;
}

export interface CartItem {
  id: string;
  type: 'bouquet' | 'custom';
  flower?: Flower;
  customBouquet?: CustomBouquet;
  quantity: number;
  price: number;
}

export interface Address {
  fullName: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  address: Address | null;
  setAddress: (address: Address) => void;
  currentBouquet: BouquetItem[];
  setCurrentBouquet: (items: BouquetItem[]) => void;
  clearCurrentBouquet: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [address, setAddress] = useState<Address | null>(null);
  const [currentBouquet, setCurrentBouquet] = useState<BouquetItem[]>([]);

  const addToCart = useCallback((item: CartItem) => {
    setCart(prevCart => [...prevCart, item]);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  }, []);

  const updateCartQuantity = useCallback((id: string, quantity: number) => {
    setCart(prevCart => prevCart.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const clearCurrentBouquet = useCallback(() => {
    setCurrentBouquet([]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        address,
        setAddress,
        currentBouquet,
        setCurrentBouquet,
        clearCurrentBouquet,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}