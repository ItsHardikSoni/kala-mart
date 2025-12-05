import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { supabase } from '@/supabaseClient';
import { useAuth } from '@/context/AuthContext';

interface WatchlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  region: string;
  rating: number;
  description: string;
}

interface WatchlistContextType {
  watchlistItems: WatchlistItem[];
  addToWatchlist: (item: WatchlistItem) => Promise<void>;
  removeFromWatchlist: (id: string) => Promise<void>;
  clearWatchlist: () => Promise<void>;
  isInWatchlist: (id: string) => boolean;
  getWatchlistCount: () => number;
  isLoading: boolean;
  refreshWatchlist: () => Promise<void>;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

// Database operations
const fetchWatchlistFromDB = async (userId: string): Promise<WatchlistItem[]> => {
  try {
    const { data, error } = await supabase
      .from('watchlist')
      .select('*')
      .eq('user_id', userId);

    if (error) {
      console.error('Error fetching watchlist from database:', error);
      return [];
    }

    // Convert database format to WatchlistItem format
    return data.map(item => ({
      id: item.product_id,
      name: item.product_name,
      price: item.product_price,
      image: item.product_image,
      category: item.product_category,
      region: item.product_region,
      rating: item.product_rating,
      description: item.product_description
    }));
  } catch (error) {
    console.error('Error fetching watchlist from database:', error);
    return [];
  }
};

const saveWatchlistToDB = async (userId: string, watchlistItems: WatchlistItem[]): Promise<void> => {
  try {
    // First, clear existing watchlist items for this user
    await supabase
      .from('watchlist')
      .delete()
      .eq('user_id', userId);

    // Then insert all current watchlist items
    if (watchlistItems.length > 0) {
      const watchlistData = watchlistItems.map(item => ({
        user_id: userId,
        product_id: item.id,
        product_name: item.name,
        product_price: item.price,
        product_rating: item.rating,
        product_description: item.description,
        product_image: item.image,
        product_category: item.category,
        product_region: item.region
      }));

      const { error } = await supabase
        .from('watchlist')
        .insert(watchlistData);

      if (error) {
        console.error('Error saving watchlist to database:', error);
      }
    }
  } catch (error) {
    console.error('Error saving watchlist to database:', error);
  }
};

export const WatchlistProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [watchlistItems, setWatchlistItems] = useState<WatchlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load watchlist from database when user changes
  useEffect(() => {
    const loadWatchlist = async () => {
      if (user?.id) {
        setIsLoading(true);
        const dbWatchlist = await fetchWatchlistFromDB(user.id);
        setWatchlistItems(dbWatchlist);
        setIsLoading(false);
      } else {
        setWatchlistItems([]);
      }
    };

    loadWatchlist();
  }, [user?.id]);

  // Save to database whenever watchlist changes (debounced)
  useEffect(() => {
    const saveWatchlist = async () => {
      if (user?.id && watchlistItems.length >= 0) {
        // Add a small delay to avoid too many database calls
        const timeoutId = setTimeout(() => {
          saveWatchlistToDB(user.id, watchlistItems);
        }, 500);

        return () => clearTimeout(timeoutId);
      }
    };

    saveWatchlist();
  }, [watchlistItems, user?.id]);

  const addToWatchlist = useCallback(async (item: WatchlistItem) => {
    if (!user?.id) {
      console.warn('Cannot add to watchlist: User not authenticated');
      return;
    }

    setWatchlistItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === item.id);
      if (!existingItem) {
        return [...prevItems, item];
      }
      return prevItems;
    });
  }, [user?.id]);

  const removeFromWatchlist = useCallback(async (id: string) => {
    if (!user?.id) return;

    setWatchlistItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }, [user?.id]);

  const clearWatchlist = useCallback(async () => {
    if (!user?.id) return;

    setWatchlistItems([]);
  }, [user?.id]);

  const refreshWatchlist = useCallback(async () => {
    if (user?.id) {
      setIsLoading(true);
      const dbWatchlist = await fetchWatchlistFromDB(user.id);
      setWatchlistItems(dbWatchlist);
      setIsLoading(false);
    }
  }, [user?.id]);

  const isInWatchlist = useCallback((id: string) => {
    return watchlistItems.some((item) => item.id === id);
  }, [watchlistItems]);

  const getWatchlistCount = useCallback(() => {
    return watchlistItems.length;
  }, [watchlistItems]);

  return (
    <WatchlistContext.Provider
      value={{
        watchlistItems,
        addToWatchlist,
        removeFromWatchlist,
        clearWatchlist,
        isInWatchlist,
        getWatchlistCount,
        isLoading,
        refreshWatchlist
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = (): WatchlistContextType => {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error('useWatchlist must be used within a WatchlistProvider');
  }
  return context;
};