import { Facebook, Instagram, Twitter } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';

export default function Footer() {
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold font-headline text-lg mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><Link href="/?category=Dresses#products" className="text-sm text-muted-foreground hover:text-foreground">Dresses</Link></li>
              <li><Link href="/?category=Tops#products" className="text-sm text-muted-foreground hover:text-foreground">Tops</Link></li>
              <li><Link href="/?category=Shoes#products" className="text-sm text-muted-foreground hover:text-foreground">Shoes</Link></li>
              <li><Link href="/?category=Accessories#products" className="text-sm text-muted-foreground hover:text-foreground">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold font-headline text-lg mb-4">About Us</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Our Story</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Careers</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Press</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold font-headline text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">FAQ</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact Us</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Shipping & Returns</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold font-headline text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5 text-muted-foreground" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5 text-muted-foreground" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5 text-muted-foreground" /></Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ChicStream. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
