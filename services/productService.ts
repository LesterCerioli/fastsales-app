import { ProductCategory, ApiResponse, Product } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

export async function fetchProducts(
  category?: ProductCategory
): Promise<ApiResponse<Product[]>> {
  try {
    const url = category && category !== 'all'
      ? `${BASE_URL}/api/products?category=${category}`
      : `${BASE_URL}/api/products`;

    const res = await fetch(url, { next: { revalidate: 60 } });

    if (!res.ok) {
      return { error: 'Failed to fetch products', status: res.status };
    }

    const data = await res.json();
    return { data, status: 200 };
  } catch (error) {
    return { error: 'Network error', status: 500 };
  }
}

export async function fetchProductById(
  id: string
): Promise<ApiResponse<Product>> {
  try {
    const res = await fetch(`${BASE_URL}/api/products/${id}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return { error: 'Product not found', status: res.status };
    }

    const data = await res.json();
    return { data, status: 200 };
  } catch (error) {
    return { error: 'Network error', status: 500 };
  }
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

export function calculateDiscount(
  original: number,
  current: number
): number {
  return Math.round(((original - current) / original) * 100);
}