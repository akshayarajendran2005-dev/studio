'use client';

import Link from 'next/link';
import { Heart, Menu, Search, ShoppingCart, X } from 'lucide-react';
import { usePathname, useSearchParams } from 'next/navigation';
import React from 'react';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useWishlist } from '@/hooks/useWishlist';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'All', category: '' },
  { name: 'Dresses', category: 'Dresses' },
  { name: 'Tops', category: 'Tops' },
  { name: 'Accessories', category: 'Accessories' },
  { name: 'Shoes', category: 'Shoes' },
];

export default function Header() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { wishlist } = useWishlist();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  const isHomePage = pathname === '/';
  const currentCategory = searchParams.get('category') ?? '';

  const NavLink = ({
    name,
    category,
  }: {
    name: string;
    category: string;
  }) => (
    <Button
      asChild
      variant="link"
      className={cn('text-foreground', {
        'font-bold underline': isHomePage && currentCategory === category,
      })}
      onClick={() => isSheetOpen && setIsSheetOpen(false)}
    >
      <Link href={`/?category=${category}#products`}>{name}</Link>
    </Button>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold font-headline text-lg">ChicStream</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <NavLink key={link.name} {...link} />
            ))}
          </nav>
        </div>

        {/* Mobile Nav */}
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>
                <Link
                  href="/"
                  className="flex items-center"
                  onClick={() => setIsSheetOpen(false)}
                >
                  <span className="font-bold font-headline text-xl">
                    ChicStream
                  </span>
                </Link>
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col space-y-4 mt-8">
              {navLinks.map((link) => (
                <NavLink key={link.name} {...link} />
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Mobile Title */}
            <Link href="/" className="font-bold font-headline text-lg md:hidden">
                ChicStream
            </Link>
          </div>
          <nav className="flex items-center">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
            <Button asChild variant="ghost" size="icon" className="relative">
              <Link href="/wishlist">
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
                    {wishlist.length}
                  </span>
                )}
                <span className="sr-only">Wishlist</span>
              </Link>
            </Button>
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Cart</span>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
