import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { WishlistButton } from './WishlistButton';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const productImage = PlaceHolderImages.find(
    (img) => img.id === product.imageId
  );

  return (
    <div className={cn("group relative", className)}>
      <Link href={`/${product.id}`} className="block">
        <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-secondary">
          {productImage && (
            <Image
              src={productImage.imageUrl}
              alt={productImage.description}
              width={600}
              height={800}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={productImage.imageHint}
            />
          )}
        </div>
        <div className="mt-4 flex justify-between">
          <div>
            <h3 className="text-sm text-foreground">
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </h3>
          </div>
          <p className="text-sm font-medium text-foreground">${product.price.toFixed(2)}</p>
        </div>
      </Link>
      <div className="absolute top-2 right-2 z-10 opacity-0 transition-opacity group-hover:opacity-100">
        <WishlistButton productId={product.id} />
      </div>
    </div>
  );
}
