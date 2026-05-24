

export type ProductCategory = 'dresses' | 'shorts' | 'tshirts' | 'all';

export interface Product {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    description: string;
    category: ProductCategory;
    image: string;
    images?: string[];
    sizes: string[];
    colors?: string[];
    badge?: 'new' | 'sale' | 'bestseller';
    rating: number;
    reviewCount: number;
    inStock: boolean;
}
export interface CartItem {
    product: Product;
    quntity: number;
    size: string;
    color?: string;
}
export interface Cart {
    items: CartItem[];
    subtotal: number;
    shpping: number;
    total: number;
}
export interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  status: number;
}
