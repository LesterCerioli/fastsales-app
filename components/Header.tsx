'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';

interface HeaderProps {
  cartCount?: number;
}

export default function Header({ cartCount = 0 }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'All Products', href: '/shop' },
    { label: 'Dresses', href: '/shop?category=dresses' },
    { label: 'Shorts', href: '/shop?category=shorts' },
    { label: 'T-Shirts', href: '/shop?category=tshirts' },
    { label: 'Sale', href: '/shop?badge=sale' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#f7f5f0] border-b border-[#1a1f5e]/10 backdrop-blur-sm">
      
      <div className="bg-[#1a1f5e] text-whitw text-xs text-center py-2 tracking-widest uppercase font-body">
        Free Shipping on Orders Over $75 · Fast Delivery Across the USA
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/assets/brand.png"
              alt="Fast Sales"
              width={160}
              height={60}
              className="object-contain"
              priority
            />
          </Link>

          
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-sm font-medium tracking-wide text-[#1a1f5e] 
                  hover:text-[#e84c2b] transition-colors duration-150 uppercase"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
            <button
              aria-label="Search"
              className="text-[#1a1f5e] hover:text-[#e84c2b] transition-colors"
            >
              <Search size={20} />
            </button>

            <Link
              href="/cart"
              className="relative text-[#1a1f5e] hover:text-[#e84c2b] transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#e84c2b] text-white text-[10px] 
                  font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            
            <button
              className="md:hidden text-[#1a1f5e]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#1a1f5e]/10 px-4 py-6">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-body text-base font-medium uppercase tracking-wide 
                  text-[#1a1f5e] hover:text-[#e84c2b] transition-colors py-2 
                  border-b border-[#1a1f5e]/10"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}