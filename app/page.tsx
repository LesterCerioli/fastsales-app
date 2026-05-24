import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Truck, RefreshCw, Shield, Zap } from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { Product, ProductCategory } from './types';

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <Header />

      <main>

        <section className="relative bg-[#1a1f5e] text-white overflow-hidden min-h-[80vh] 
          flex items-center">

          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, #e84c2b 0%, transparent 50%), 
                radial-gradient(circle at 75% 75%, #c9a84c 0%, transparent 50%)`,
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 
            grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-[#e84c2b] px-3 py-1 
                text-xs font-semibold uppercase tracking-widest mb-6">
                <Zap size={12} />
                New Collection 2026
              </div>
              <h1 className="font-display text-5xl md:text-7xl leading-tight mb-6">
                Style That<br />
                <span className="text-[#e84c2b]">Moves</span> With<br />
                You.
              </h1>
              <p className="font-body text-white/70 text-lg mb-8 max-w-md leading-relaxed">
                From bold evening gowns to everyday essentials — curated fashion 
                with lightning-fast delivery across the USA.
              </p>
              <div className="flex gap-4">
                <Link href="/shop" className="btn-primary inline-flex items-center gap-2">
                  Shop Now <ArrowRight size={16} />
                </Link>
                <Link href="/shop?badge=sale" className="btn-secondary inline-flex items-center gap-2 
                  border-white text-white hover:bg-white hover:text-[#1a1f5e]">
                  View Sale
                </Link>
              </div>
            </div>

            <div className="relative h-[500px] animate-fade-in-up animate-delay-200">
              <div className="absolute inset-0 grid grid-cols-2 gap-3">
                <div className="relative rounded-sm overflow-hidden">
                  <Image
                    src="/assets/dress.png"
                    alt="Featured Dress"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="grid grid-rows-2 gap-3">
                  <div className="relative rounded-sm overflow-hidden">
                    <Image
                      src="/assets/tshirt.jpeg"
                      alt="Adventure Tee"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative rounded-sm overflow-hidden">
                    <Image
                      src="/assets/short3.png"
                      alt="Chino Shorts"
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        <section className="bg-white border-y border-[#1a1f5e]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { icon: Truck, label: 'Free Shipping', sub: 'Orders over $75' },
                { icon: RefreshCw, label: 'Free Returns', sub: '30-day policy' },
                { icon: Shield, label: 'Secure Payment', sub: 'SSL encrypted' },
                { icon: Zap, label: 'Fast Delivery', sub: '2–5 business days' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center gap-2 py-4">
                  <Icon size={28} className="text-[#e84c2b]" />
                  <span className="font-semibold text-[#1a1f5e] text-sm font-body">
                    {label}
                  </span>
                  <span className="text-xs text-gray-400 font-body">{sub}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
          <h2 className="section-title text-center mb-12">Shop by Category</h2>

          
          <div className="relative w-full overflow-hidden">
            {/* Faixa que anima infinitamente */}
            <div className="flex gap-6 animate-carousel-scroll hover:[animation-play-state:paused]">
              
              {[
                {
                  label: 'Dresses',
                  href: '/shop?category=dresses',
                  image: '/assets/dress3.png',
                  count: 4,
                },
                {
                  label: 'Shorts',
                  href: '/shop?category=shorts',
                  image: '/assets/short2.png',
                  count: 3,
                },
                {
                  label: 'T-Shirts',
                  href: '/shop?category=tshirts',
                  image: '/assets/tshirt.jpeg',
                  count: 1,
                },
              ].map((cat) => (
                <Link
                  key={cat.label}
                  href={cat.href}
                  className="relative group overflow-hidden aspect-[4/5] block shrink-0 w-[300px] md:w-[350px]"
                >
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f5e]/80 
                    via-[#1a1f5e]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="font-display text-3xl text-white mb-1">{cat.label}</h3>
                    <p className="text-white/70 text-sm font-body mb-3">
                      {cat.count} styles
                    </p>
                    <span className="inline-flex items-center gap-2 text-white text-sm 
                      font-semibold font-body group-hover:gap-4 transition-all">
                      Shop Now <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}

              
              {[
                {
                  label: 'Dresses',
                  href: '/shop?category=dresses',
                  image: '/assets/dress3.png',
                  count: 4,
                },
                {
                  label: 'Shorts',
                  href: '/shop?category=shorts',
                  image: '/assets/short2.png',
                  count: 3,
                },
                {
                  label: 'T-Shirts',
                  href: '/shop?category=tshirts',
                  image: '/assets/tshirt.jpeg',
                  count: 1,
                },
              ].map((cat) => (
                <Link
                  key={`dup-${cat.label}`}
                  href={cat.href}
                  className="relative group overflow-hidden aspect-[4/5] block shrink-0 w-[300px] md:w-[350px]"
                >
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f5e]/80 
                    via-[#1a1f5e]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="font-display text-3xl text-white mb-1">{cat.label}</h3>
                    <p className="text-white/70 text-sm font-body mb-3">
                      {cat.count} styles
                    </p>
                    <span className="inline-flex items-center gap-2 text-white text-sm 
                      font-semibold font-body group-hover:gap-4 transition-all">
                      Shop Now <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        

        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-[#e84c2b] text-sm font-semibold uppercase tracking-widest 
                  mb-2 font-body">
                  Handpicked for You
                </p>
                <h2 className="section-title">Featured Pieces</h2>
              </div>
              <Link
                href="/shop"
                className="hidden md:inline-flex items-center gap-2 text-[#1a1f5e] 
                  font-semibold hover:text-[#e84c2b] transition-colors font-body text-sm uppercase tracking-wide"
              >
                View All <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center mt-10 md:hidden">
              <Link href="/shop" className="btn-primary inline-flex items-center gap-2">
                View All Products <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>


        <section className="relative bg-[#1a1f5e] overflow-hidden py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 
            grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80">
              <Image
                src="/assets/dress2.jpg"
                alt="Evening Collection"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="text-white">
              <p className="text-[#c9a84c] text-sm font-semibold uppercase tracking-widest mb-3 font-body">
                Evening Collection
              </p>
              <h2 className="font-display text-5xl leading-tight mb-4">
                Made for<br />Unforgettable<br />Moments.
              </h2>
              <p className="text-white/60 font-body leading-relaxed mb-8">
                From intimate dinners to grand galas — our evening gowns combine opulent 
                embroidery, luxe fabrics, and flattering silhouettes.
              </p>
              <Link
                href="/shop?category=dresses"
                className="btn-primary inline-flex items-center gap-2"
              >
                Explore Dresses <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function getFeaturedProducts(): Product[] {
  return [
    {
      id: '1',
      name: 'Floral Maxi Dress',
      price: 89.99,
      originalPrice: 129.99,
      description: 'Beautiful floral maxi dress perfect for summer occasions.',
      category: 'dresses',
      image: '/assets/dress.png',
      images: ['/assets/dress.png', '/assets/dress2.png', '/assets/dress3.png'],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Red', 'Blue', 'Green'],
      badge: 'sale',
      rating: 4.8,
      reviewCount: 124,
      inStock: true,
    },
    {
      id: '2',
      name: 'Premium Cotton T-Shirt',
      price: 29.99,
      originalPrice: 49.99,
      description: 'Soft, breathable cotton t-shirt for everyday comfort.',
      category: 'tshirts',
      image: '/assets/tshirt.jpeg',
      images: ['/assets/tshirt.jpeg'],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['White', 'Black', 'Gray'],
      badge: 'bestseller',
      rating: 4.9,
      reviewCount: 342,
      inStock: true,
    },
    {
      id: '3',
      name: 'Linen Blend Shorts',
      price: 49.99,
      originalPrice: 69.99,
      description: 'Comfortable linen blend shorts for warm weather.',
      category: 'shorts',
      image: '/assets/short2.png',
      images: ['/assets/short2.png', '/images/short3.png'],
      sizes: ['28', '30', '32', '34', '36'],
      colors: ['Beige', 'Navy', 'Black'],
      rating: 4.7,
      reviewCount: 89,
      inStock: true,
    },
    {
      id: '4',
      name: 'Evening Gown',
      price: 199.99,
      originalPrice: 299.99,
      description: 'Elegant evening gown for special occasions.',
      category: 'dresses',
      image: '/assets/dress2.jpg',
      images: ['/assets/dress2.jpg', '/assets/dress.png'],
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Black', 'Navy', 'Burgundy'],
      badge: 'new',
      rating: 5.0,
      reviewCount: 45,
      inStock: true,
    },
  ];
}