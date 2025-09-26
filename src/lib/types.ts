export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Dresses' | 'Tops' | 'Accessories' | 'Shoes';
  imageId: string;
  reviews: Review[];
}
