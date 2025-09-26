'use client';

import { useState, useEffect, useCallback } from 'react';
import { useToast } from './use-toast';

const WISHLIST_KEY = 'chicstream-wishlist';

export const useWishlist = () => {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedWishlist = localStorage.getItem(WISHLIST_KEY);
      if (storedWishlist) {
        setWishlist(JSON.parse(storedWishlist));
      }
    } catch (error) {
      console.error('Failed to parse wishlist from localStorage', error);
    }
    setIsLoaded(true);
  }, []);

  const updateLocalStorage = (updatedWishlist: string[]) => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(updatedWishlist));
    } catch (error) {
      console.error('Failed to save wishlist to localStorage', error);
    }
  };

  const addToWishlist = useCallback(
    (productId: string) => {
      const updatedWishlist = [...wishlist, productId];
      setWishlist(updatedWishlist);
      updateLocalStorage(updatedWishlist);
      toast({
        title: 'Added to Wishlist!',
        description: 'You have great taste.',
      });
    },
    [wishlist, toast]
  );

  const removeFromWishlist = useCallback(
    (productId: string) => {
      const updatedWishlist = wishlist.filter((id) => id !== productId);
      setWishlist(updatedWishlist);
      updateLocalStorage(updatedWishlist);
      toast({
        title: 'Removed from Wishlist',
      });
    },
    [wishlist, toast]
  );

  const isWishlisted = useCallback(
    (productId: string) => {
      return wishlist.includes(productId);
    },
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      if (isWishlisted(productId)) {
        removeFromWishlist(productId);
      } else {
        addToWishlist(productId);
      }
    },
    [isWishlisted, addToWishlist, removeFromWishlist]
  );

  return {
    wishlist,
    isLoaded,
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
    toggleWishlist,
  };
};
