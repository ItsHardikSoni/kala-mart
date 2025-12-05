import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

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
  addToWatchlist: (item: WatchlistItem) => void;
  removeFromWatchlist: (id: string) => void;
  clearWatchlist: () => void;
  isInWatchlist: (id: string) => boolean;
  getWatchlistCount: () => number;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export const WatchlistProvider = ({ children }: { children: ReactNode }) => {
  // Load initial state from localStorage
  const [watchlistItems, setWatchlistItems] = useState<WatchlistItem[]>(() => {
    try {
      const saved = localStorage.getItem('kalaMitra_watchlist');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Error loading watchlist from localStorage:', error);
      return [];
    }
  });

  // Save to localStorage whenever watchlistItems changes
  useEffect(() => {
    try {
      localStorage.setItem('kalaMitra_watchlist', JSON.stringify(watchlistItems));
    } catch (error) {
      console.error('Error saving watchlist to localStorage:', error);
    }
  }, [watchlistItems]);

  const addToWatchlist = (item: WatchlistItem) => {
    setWatchlistItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === item.id);
      if (!existingItem) {
        const newItems = [...prevItems, item];
        try {
          localStorage.setItem('kalaMitra_watchlist', JSON.stringify(newItems));
        } catch (error) {
          console.error('Error saving watchlist to localStorage:', error);
        }
        return newItems;
      }
      return prevItems;
    });
  };

  const removeFromWatchlist = (id: string) => {
    setWatchlistItems((prevItems) => {
      const newItems = prevItems.filter((item) => item.id !== id);
      try {
        localStorage.setItem('kalaMitra_watchlist', JSON.stringify(newItems));
      } catch (error) {
        console.error('Error saving watchlist to localStorage:', error);
      }
      return newItems;
    });
  };

  const clearWatchlist = () => {
    setWatchlistItems([]);
    try {
      localStorage.removeItem('kalaMitra_watchlist');
    } catch (error) {
      console.error('Error clearing watchlist from localStorage:', error);
    }
  };

  const isInWatchlist = (id: string) => {
    return watchlistItems.some((item) => item.id === id);
  };

  const getWatchlistCount = () => {
    return watchlistItems.length;
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlistItems,
        addToWatchlist,
        removeFromWatchlist,
        clearWatchlist,
        isInWatchlist,
        getWatchlistCount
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