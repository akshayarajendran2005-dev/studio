'use client';

import { useEffect, useState } from 'react';
import type { Product } from '@/lib/types';
import { getRecommendations } from '@/app/actions';
import ProductCard from './ProductCard';
import { Skeleton } from '../ui/skeleton';

const HISTORY_KEY = 'chicstream-history';
const MAX_HISTORY_LENGTH = 10;

interface RecommendationSectionProps {
  currentProduct: Product;
  allProducts: Product[];
}

export default function RecommendationSection({
  currentProduct,
  allProducts,
}: RecommendationSectionProps) {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setIsLoading(true);
      
      // 1. Get browsing history from localStorage
      let history: string[] = [];
      try {
        const storedHistory = localStorage.getItem(HISTORY_KEY);
        if (storedHistory) {
          history = JSON.parse(storedHistory);
        }
      } catch (e) {
        console.error("Could not parse browsing history", e);
      }

      // 2. Add current product and update history
      const newHistory = [currentProduct.id, ...history.filter(id => id !== currentProduct.id)].slice(0, MAX_HISTORY_LENGTH);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
      } catch (e) {
        console.error("Could not save browsing history", e);
      }
      
      // 3. Convert history IDs to product names
      const historyProductNames = newHistory
        .map(id => allProducts.find(p => p.id === id)?.name)
        .filter(Boolean) as string[];

      // 4. Call server action
      if (historyProductNames.length > 0) {
        const recommendedNames = await getRecommendations(
          historyProductNames.join(', '),
          currentProduct.name
        );
        
        // 5. Find full product objects from names
        const recommendedProducts = recommendedNames
          .map(name => allProducts.find(p => p.name.toLowerCase() === name.toLowerCase()))
          .filter((p): p is Product => !!p)
          // Exclude current product from recommendations
          .filter(p => p.id !== currentProduct.id);

        setRecommendations(recommendedProducts.slice(0, 4)); // Limit to 4 recommendations
      }
      setIsLoading(false);
    };

    fetchRecommendations();
  }, [currentProduct, allProducts]);

  if (isLoading) {
    return (
      <div className="py-12 md:py-16">
        <h2 className="text-2xl font-headline font-bold mb-8">You Might Also Like</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {Array.from({ length: 4 }).map((_, i) => (
             <div key={i} className="animate-pulse">
                <Skeleton className="aspect-[3/4] w-full rounded-lg" />
                <Skeleton className="mt-4 h-4 w-3/4 rounded" />
                <Skeleton className="mt-2 h-4 w-1/4 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="py-12 md:py-16">
      <h2 className="text-2xl font-headline font-bold mb-8">You Might Also Like</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
        {recommendations.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
