import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';


import { Product } from '@/types';
import { calculateDiscount, formatPrice } from '../services/productService';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} className="product-card block">
      <div className="relative overflow-hidden bg-gray-50 aspect-[3/4]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        
        {product.badge && (
          <div className="absolute top-3 left-3">
            <span className={`badge-${product.badge}`}>
              {product.badge === 'bestseller' ? 'Best Seller' : product.badge}
            </span>
          </div>
        )}
        
        {product.originalPrice && (
          <div className="absolute top-3 right-3 bg-[#e84c2b] text-white text-xs 
            font-bold px-2 py-1">
            {calculateDiscount(product.originalPrice, product.price)}%
          </div>
        )}
      </div>

      <div className="p-4">
        
        <div className="flex items-center gap-1 mb-1">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                className={
                  i < Math.floor(product.rating)
                    ? 'fill-[#c9a84c] text-[#c9a84c]'
                    : 'fill-gray-200 text-gray-200'
                }
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviewCount})</span>
        </div>

        <h3 className="font-body font-semibold text-[#1a1f5e] text-sm leading-snug mb-2 
          line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center gap-2">
          <span className="font-display text-lg text-[#1a1f5e] font-semibold">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        
        <div className="flex gap-1 mt-3 flex-wrap">
          {product.sizes.slice(0, 5).map((size) => (
            <span
              key={size}
              className="text-[10px] border border-[#1a1f5e]/20 px-1.5 py-0.5 
                text-[#1a1f5e]/60 hover:border-[#1a1f5e] hover:text-[#1a1f5e] 
                transition-colors"
            >
              {size}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}