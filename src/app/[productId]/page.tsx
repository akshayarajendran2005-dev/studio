import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Star, StarHalf, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { WishlistButton } from '@/components/products/WishlistButton';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import RecommendationSection from '@/components/products/RecommendationSection';
import type { Product } from '@/lib/types';

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    productId: product.id,
  }));
}

function Rating({ rating, reviewCount }: { rating: number; reviewCount: number }) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={`full-${i}`} className="h-5 w-5 text-yellow-500 fill-yellow-500" />
        ))}
        {halfStar && <StarHalf className="h-5 w-5 text-yellow-500 fill-yellow-500" />}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star key={`empty-${i}`} className="h-5 w-5 text-yellow-500" />
        ))}
      </div>
      <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
    </div>
  );
}


export default function ProductDetailPage({
  params,
}: {
  params: { productId: string };
}) {
  const product = PRODUCTS.find((p) => p.id === params.productId);

  if (!product) {
    notFound();
  }

  const productImage = PlaceHolderImages.find((img) => img.id === product.imageId);
  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length
    : 0;

  return (
    <>
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-secondary">
            {productImage && (
              <Image
                src={productImage.imageUrl}
                alt={productImage.description}
                width={800}
                height={1067}
                className="h-full w-full object-cover object-center"
                data-ai-hint={productImage.imageHint}
                priority
              />
            )}
          </div>

          <div className="flex flex-col justify-center">
            <h1 className="text-3xl lg:text-4xl font-headline font-bold">{product.name}</h1>
            <p className="text-2xl mt-2 text-foreground/90">${product.price.toFixed(2)}</p>

            <div className="mt-4">
              <Rating rating={averageRating} reviewCount={product.reviews.length} />
            </div>

            <p className="mt-6 text-base text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            <div className="mt-8 flex items-center gap-4">
              <Button size="lg" className="flex-1">Add to Cart</Button>
              <WishlistButton productId={product.id} className="h-12 w-12" />
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="h-5 w-5 text-green-600" />
              <span>In Stock & Ready to Ship</span>
            </div>

            <Separator className="my-8" />
            
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="description">
                <AccordionTrigger>Product Details</AccordionTrigger>
                <AccordionContent>
                  {product.description}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="reviews">
                <AccordionTrigger>Reviews ({product.reviews.length})</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4">
                    {product.reviews.length > 0 ? (
                      product.reviews.map(review => (
                        <div key={review.id}>
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{review.author}</h4>
                            <Rating rating={review.rating} reviewCount={0} />
                          </div>
                          <p className="text-muted-foreground text-sm mt-1">{review.comment}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted-foreground text-sm">No reviews yet. Be the first!</p>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4">
        <Separator />
        <RecommendationSection currentProduct={product as Product} allProducts={PRODUCTS} />
      </div>
    </>
  );
}
