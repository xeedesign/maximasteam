import {ChevronDown, Menu, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {INDUSTRIES, PRODUCT_CATEGORIES, PageRoute} from '../data/maximaData';
import {MaximaLogo} from './MaximaLogo';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, subId?: string) => void;
  onOpenInquiry: (defaultProduct?: string) => void;
}

export function Header({currentPage, onNavigate, onOpenInquiry}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'products' | 'industries' | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLinkClick = (page: PageRoute, subId?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(page, subId);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark / Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="whitespace-nowrap shrink-0 flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C00000] rounded"
          aria-label="Maxima Steam Works Home"
        >
          <MaximaLogo variant="default" />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#1A191D]"
        >
          <a
            href="#about-us"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              currentPage === 'about'
                ? 'border-[#C00000] text-[#C00000]'
                : 'border-transparent hover:text-[#C00000]'
            }`}
          >
            About Us
          </a>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('products')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => handleLinkClick('products')}
              aria-expanded={openDropdown === 'products'}
              className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1 py-1 border-b-2 transition-colors duration-150 cursor-pointer ${
                currentPage === 'products'
                  ? 'border-[#C00000] text-[#C00000]'
                  : 'border-transparent hover:text-[#C00000]'
              }`}
            >
              <span>Products</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {openDropdown === 'products' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[760px] z-50">
                <div className="bg-white border border-neutral-200 shadow-xl p-6 grid grid-cols-3 gap-5">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <div key={cat.id} className="space-y-2">
                      <button
                        type="button"
                        onClick={() => handleLinkClick('products', cat.id)}
                        className="text-left font-display text-xs font-bold uppercase tracking-wider text-[#C00000] hover:underline cursor-pointer"
                      >
                        {cat.title}
                      </button>
                      <ul className="space-y-1">
                        {cat.products.map((prod) => (
                          <li key={prod.id}>
                            <button
                              type="button"
                              onClick={() => handleLinkClick('products', `${cat.id}:${prod.id}`)}
                              className="text-left text-xs text-neutral-600 hover:text-[#1A191D] hover:underline cursor-pointer"
                            >
                              {prod.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('services');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              currentPage === 'services'
                ? 'border-[#C00000] text-[#C00000]'
                : 'border-transparent hover:text-[#C00000]'
            }`}
          >
            Services
          </a>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('industries')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => handleLinkClick('industries')}
              aria-expanded={openDropdown === 'industries'}
              className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1 py-1 border-b-2 transition-colors duration-150 cursor-pointer ${
                currentPage === 'industries'
                  ? 'border-[#C00000] text-[#C00000]'
                  : 'border-transparent hover:text-[#C00000]'
              }`}
            >
              <span>Industries</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {openDropdown === 'industries' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[440px] z-50">
                <div className="bg-white border border-neutral-200 shadow-xl p-5 grid grid-cols-2 gap-x-6 gap-y-2">
                  {INDUSTRIES.map((ind) => (
                    <button
                      key={ind.id}
                      type="button"
                      onClick={() => handleLinkClick('industries', ind.id)}
                      className="text-left text-xs font-medium text-neutral-700 hover:text-[#C00000] py-1 border-b border-neutral-100 cursor-pointer"
                    >
                      {ind.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#news-updates"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('news');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              currentPage === 'news'
                ? 'border-[#C00000] text-[#C00000]'
                : 'border-transparent hover:text-[#C00000]'
            }`}
          >
            News &amp; Updates
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry()}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-[0.14em] text-white bg-[#C00000] hover:bg-[#1A191D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C00000]"
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#1A191D] hover:text-[#C00000] cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-2">
          {[
            {label: 'Home', page: 'home' as PageRoute},
            {label: 'About Us', page: 'about' as PageRoute},
            {label: 'Products', page: 'products' as PageRoute},
            {label: 'Services', page: 'services' as PageRoute},
            {label: 'Industries', page: 'industries' as PageRoute},
            {label: 'News & Updates', page: 'news' as PageRoute},
            {label: 'Contact Us', page: 'contact' as PageRoute},
          ].map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => handleLinkClick(item.page)}
              className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                currentPage === item.page
                  ? 'bg-red-50 text-[#C00000]'
                  : 'text-[#1A191D] hover:bg-neutral-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenInquiry();
            }}
            className="w-full mt-2 px-4 py-3 text-xs font-display font-semibold uppercase tracking-[0.14em] text-white bg-[#C00000] hover:bg-[#1A191D] transition-colors"
          >
            Get in Touch
          </button>
        </div>
      )}
    </header>
  );
}
