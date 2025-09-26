'use client';

import { useWishlist } from '@/hooks/useWishlist';
import { PRODUCTS } from '@/lib/products';
import ProductCard from '@/components/products/ProductCard';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export default function WishlistPage() {
  const { wishlist, isLoaded } = useWishlist();

  const wishlistedProducts = isLoaded
    ? PRODUCTS.filter((product) => wishlist.includes(product.id))
    : [];

  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-3xl font-headline font-bold text-center mb-4">
        My Wishlist
      </h1>

      {isLoaded && wishlistedProducts.length === 0 && (
        <div className="text-center py-16">
           <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 font-headline text-2xl">Your wishlist is empty</h3>
          <p className="text-muted-foreground mt-2">
            Add items you love to your wishlist and find them here.
          </p>
          <Button asChild className="mt-6">
            <Link href="/">Start Shopping</Link>
          </Button>
        </div>
      )}

      {!isLoaded && (
         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                    <div className="aspect-[3/4] w-full rounded-lg bg-muted"></div>
                    <div className="mt-4 h-4 w-3/4 rounded bg-muted"></div>
                    <div className="mt-2 h-4 w-1/4 rounded bg-muted"></div>
                </div>
            ))}
        </div>
      )}

      {isLoaded && wishlistedProducts.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {wishlistedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
