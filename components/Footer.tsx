import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1a1f5e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="md:col-span-1">
            <Image
              src="/assets/brand.png"
              alt="Fast Sales"
              width={160}
              height={60}
              className="object-contain"
              priority
            />
            <p className="text-white/60 text-sm leading-relaxed font-body">
              Premium fashion delivered fast across the USA. Style you love, speed you trust.
            </p>
          </div>
          
          <div>
            <h4 className="font-display text-lg mb-4">Shop</h4>
            <ul className="space-y-2 text-white/60 text-sm font-body">
              {['All Products', 'Dresses', 'Shorts', 'T-Shirts', 'Sale'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/shop?category=${item.toLowerCase().replace(' ', '')}`}
                    className="hover:text-[#e84c2b] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            <h4 className="font-display text-lg mb-4">Help</h4>
            <ul className="space-y-2 text-white/60 text-sm font-body">
              {['Shipping & Returns', 'Size Guide', 'FAQ', 'Contact Us', 'Track Order'].map(
                (item) => (
                  <li key={item}>
                    <Link href="#" className="hover:text-[#e84c2b] transition-colors">
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-lg mb-4">Stay in the Loop</h4>
            <p className="text-white/60 text-sm mb-4 font-body">
              Get exclusive deals and new arrivals first.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-white/10 text-white placeholder-white/40 px-4 py-2 
                  text-sm border border-white/20 focus:outline-none focus:border-[#e84c2b] 
                  transition-colors font-body"
              />
              <button className="bg-[#e84c2b] text-white px-4 py-2 text-sm font-semibold 
                hover:bg-[#c9a84c] transition-colors font-body uppercase">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row 
          justify-between items-center gap-4 text-white/40 text-xs font-body">
          <p>© {new Date().getFullYear()} Fast Sales. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}