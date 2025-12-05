import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { supabase } from '@/supabaseClient';
import { useAuth } from '@/context/AuthContext';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  category?: string;
  region?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => Promise<void>;
  removeFromCart: (id: string) => Promise<void>;
  updateQuantity: (id: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  getCartCount: () => number;
  isLoading: boolean;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Database operations
const fetchCartFromDB = async (userId: string): Promise<CartItem[]> => {
  try {
    const { data, error } = await supabase
      .from('cart')
      .select('*')
      .eq('user_id', userId);

    if (error) {
      console.error('Error fetching cart from database:', error);
      return [];
    }

    // Convert database format to CartItem format
    return data.map(item => ({
      id: item.product_id,
      name: item.product_name,
      price: item.product_price,
      quantity: item.quantity,
      image: item.product_image,
      category: item.product_category,
      region: item.product_region
    }));
  } catch (error) {
    console.error('Error fetching cart from database:', error);
    return [];
  }
};

const saveCartToDB = async (userId: string, cartItems: CartItem[]): Promise<void> => {
  try {
    // First, clear existing cart items for this user
    await supabase
      .from('cart')
      .delete()
      .eq('user_id', userId);

    // Then insert all current cart items
    if (cartItems.length > 0) {
      const cartData = cartItems.map(item => ({
        user_id: userId,
        product_id: item.id,
        product_name: item.name,
        product_price: item.price,
        quantity: item.quantity,
        product_image: item.image,
        product_category: item.category,
        product_region: item.region
      }));

      const { error } = await supabase
        .from('cart')
        .insert(cartData);

      if (error) {
        console.error('Error saving cart to database:', error);
      }
    }
  } catch (error) {
    console.error('Error saving cart to database:', error);
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load cart from database when user changes
  useEffect(() => {
    const loadCart = async () => {
      if (user?.id) {
        setIsLoading(true);
        const dbCart = await fetchCartFromDB(user.id);
        setCartItems(dbCart);
        setIsLoading(false);
      } else {
        setCartItems([]);
      }
    };

    loadCart();
  }, [user?.id]);

  // Save to database whenever cart changes (debounced)
  useEffect(() => {
    const saveCart = async () => {
      if (user?.id && cartItems.length >= 0) {
        // Add a small delay to avoid too many database calls
        const timeoutId = setTimeout(() => {
          saveCartToDB(user.id, cartItems);
        }, 500);

        return () => clearTimeout(timeoutId);
      }
    };

    saveCart();
  }, [cartItems, user?.id]);

  const addToCart = useCallback(async (item: CartItem) => {
    if (!user?.id) {
      console.warn('Cannot add to cart: User not authenticated');
      return;
    }

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === item.id);
      if (existingItem) {
        return prevItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      } else {
        return [...prevItems, item];
      }
    });
  }, [user?.id]);

  const removeFromCart = useCallback(async (id: string) => {
    if (!user?.id) return;

    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }, [user?.id]);

  const updateQuantity = useCallback(async (id: string, quantity: number) => {
    if (!user?.id) return;

    if (quantity <= 0) {
      await removeFromCart(id);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  }, [user?.id, removeFromCart]);

  const clearCart = useCallback(async () => {
    if (!user?.id) return;

    setCartItems([]);
  }, [user?.id]);

  const refreshCart = useCallback(async () => {
    if (user?.id) {
      setIsLoading(true);
      const dbCart = await fetchCartFromDB(user.id);
      setCartItems(dbCart);
      setIsLoading(false);
    }
  }, [user?.id]);

  const getCartCount = useCallback(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartCount,
        isLoading,
        refreshCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
