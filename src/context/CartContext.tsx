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
  cartError: string | null;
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

const saveCartToDB = async (userId: string, cartItems: CartItem[], retryCount = 0): Promise<void> => {
  const maxRetries = 3;
  const retryDelay = Math.pow(2, retryCount) * 1000; // Exponential backoff: 1s, 2s, 4s

  try {
    console.log(`Saving cart to database for user ${userId}, items: ${cartItems.length}, retry: ${retryCount}`);

    // First, clear existing cart items for this user
    const { error: deleteError } = await supabase
      .from('cart')
      .delete()
      .eq('user_id', userId);

    if (deleteError) {
      console.error('Error clearing cart in database:', deleteError);
      throw deleteError;
    }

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

      const { error: insertError } = await supabase
        .from('cart')
        .insert(cartData);

      if (insertError) {
        console.error('Error inserting cart items to database:', insertError);
        throw insertError;
      }
    }

    console.log('Cart successfully saved to database');
  } catch (error) {
    console.error(`Error saving cart to database (attempt ${retryCount + 1}/${maxRetries + 1}):`, error);

    if (retryCount < maxRetries) {
      console.log(`Retrying cart save in ${retryDelay}ms...`);
      await new Promise(resolve => setTimeout(resolve, retryDelay));
      return saveCartToDB(userId, cartItems, retryCount + 1);
    } else {
      console.error('Max retries reached. Cart save failed permanently.');
      throw error;
    }
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [cartError, setCartError] = useState<string | null>(null);

  // Load cart from database when user changes
  useEffect(() => {
    const loadCart = async () => {
      if (user?.id) {
        setIsLoading(true);
        setCartError(null);
        try {
          const dbCart = await fetchCartFromDB(user.id);
          setCartItems(dbCart);
        } catch (error) {
          console.error('Failed to load cart from database:', error);
          setCartError('Failed to load cart. Please refresh the page.');
        } finally {
          setIsLoading(false);
        }
      } else {
        setCartItems([]);
        setCartError(null);
      }
    };

    loadCart();
  }, [user?.id]);

  // Clear error when user logs out
  useEffect(() => {
    if (!user?.id) {
      setCartError(null);
    }
  }, [user?.id]);

  // Save cart when page becomes hidden (user switches tabs or minimizes)
  useEffect(() => {
    const handleVisibilityChange = async () => {
      if (document.hidden && user?.id && cartItems.length > 0) {
        try {
          console.log('Page hidden, ensuring cart is saved to database');
          await saveCartToDB(user.id, cartItems);
        } catch (error) {
          console.error('Failed to save cart when page became hidden:', error);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [user?.id, cartItems]);

  // Warn user before leaving page if cart operations might be in progress
  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (cartError) {
        event.preventDefault();
        event.returnValue = 'Your cart may not be saved. Are you sure you want to leave?';
        return event.returnValue;
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [cartError]);

  const addToCart = useCallback(async (item: CartItem) => {
    if (!user?.id) {
      console.warn('Cannot add to cart: User not authenticated');
      setCartError('Please log in to add items to cart');
      return;
    }

    setCartError(null);

    const updatedItems = (() => {
      const existingItem = cartItems.find((i) => i.id === item.id);
      if (existingItem) {
        return cartItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      } else {
        return [...cartItems, item];
      }
    })();

    // Update local state immediately for better UX
    setCartItems(updatedItems);

    // Save to database immediately
    try {
      await saveCartToDB(user.id, updatedItems);
    } catch (error) {
      console.error('Failed to save cart after adding item:', error);
      setCartError('Failed to save item to cart. Please try again.');
      // Revert local state on failure
      setCartItems(cartItems);
    }
  }, [user?.id, cartItems]);

  const removeFromCart = useCallback(async (id: string) => {
    if (!user?.id) {
      setCartError('Please log in to manage your cart');
      return;
    }

    setCartError(null);
    const updatedItems = cartItems.filter((item) => item.id !== id);

    // Update local state immediately
    setCartItems(updatedItems);

    // Save to database immediately
    try {
      await saveCartToDB(user.id, updatedItems);
    } catch (error) {
      console.error('Failed to save cart after removing item:', error);
      setCartError('Failed to remove item from cart. Please try again.');
      // Revert local state on failure
      setCartItems(cartItems);
    }
  }, [user?.id, cartItems]);

  const updateQuantity = useCallback(async (id: string, quantity: number) => {
    if (!user?.id) {
      setCartError('Please log in to manage your cart');
      return;
    }

    setCartError(null);

    if (quantity <= 0) {
      await removeFromCart(id);
      return;
    }

    const updatedItems = cartItems.map((item) =>
      item.id === id ? { ...item, quantity } : item
    );

    // Update local state immediately
    setCartItems(updatedItems);

    // Save to database immediately
    try {
      await saveCartToDB(user.id, updatedItems);
    } catch (error) {
      console.error('Failed to save cart after updating quantity:', error);
      setCartError('Failed to update item quantity. Please try again.');
      // Revert local state on failure
      setCartItems(cartItems);
    }
  }, [user?.id, cartItems, removeFromCart]);

  const clearCart = useCallback(async () => {
    if (!user?.id) {
      setCartError('Please log in to manage your cart');
      return;
    }

    setCartError(null);

    // Update local state immediately
    setCartItems([]);

    // Save to database immediately
    try {
      await saveCartToDB(user.id, []);
    } catch (error) {
      console.error('Failed to save cart after clearing:', error);
      setCartError('Failed to clear cart. Please try again.');
      // Revert local state on failure
      setCartItems(cartItems);
    }
  }, [user?.id, cartItems]);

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
        refreshCart,
        cartError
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
