'use client';

import { Heart } from 'lucide-react';
import { useWishlist } from '@/hooks/useWishlist';
import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface WishlistButtonProps extends ButtonProps {
  productId: string;
}

export function WishlistButton({
  productId,
  className,
  ...props
}: WishlistButtonProps) {
  const { isWishlisted, toggleWishlist, isLoaded } = useWishlist();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(productId);
  };
  
  if (!isClient || !isLoaded) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className={cn('text-primary hover:text-primary', className)}
        disabled
        {...props}
      >
        <Heart className="h-6 w-6" />
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      className={cn('text-primary hover:text-primary', className)}
      aria-label={isWishlisted(productId) ? 'Remove from wishlist' : 'Add to wishlist'}
      {...props}
    >
      <Heart
        className={cn(
          'h-6 w-6 transition-all',
          isWishlisted(productId) ? 'fill-primary' : 'fill-none'
        )}
      />
    </Button>
  );
}
