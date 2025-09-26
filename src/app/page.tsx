import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { PRODUCTS } from '@/lib/products';
import ProductGrid from '@/components/products/ProductGrid';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home({
  searchParams,
}: {
  searchParams?: {
    category?: string;
  };
}) {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[80vh] text-primary-foreground">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg">
            ChicStream
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow">
            Elegance in every thread. Discover curated collections for the modern
            wardrobe.
          </p>
          <Button asChild className="mt-8" size="lg">
            <Link href="#products">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section id="products" className="py-12 md:py-24">
        <div className="container mx-auto">
          <h2 className="text-3xl font-headline font-bold text-center mb-2">
            Our Collection
          </h2>
          <p className="text-center text-muted-foreground mb-10">
            Browse our hand-picked selection of quality apparel and accessories.
          </p>
          <ProductGrid
            products={PRODUCTS}
            initialCategory={searchParams?.category}
          />
        </div>
      </section>
    </div>
  );
}
