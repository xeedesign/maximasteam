import {useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HomeView} from './components/HomeView';
import {InquiryModal} from './components/InquiryForm';
import {
  AboutView,
  ContactView,
  IndustriesView,
  NewsView,
  ProductsView,
  ServicesView,
} from './components/SubPages';
import {PageRoute} from './data/maximaData';

function parseHash(): {page: PageRoute; subId?: string} {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === 'home') return {page: 'home'};
  if (hash === 'about-us' || hash === 'about') return {page: 'about'};
  if (hash.startsWith('products')) {
    const [, sub] = hash.split('/');
    return {page: 'products', subId: sub};
  }
  if (hash.startsWith('services')) {
    const [, sub] = hash.split('/');
    return {page: 'services', subId: sub};
  }
  if (hash.startsWith('industries')) {
    const [, sub] = hash.split('/');
    return {page: 'industries', subId: sub};
  }
  if (hash.startsWith('news-updates') || hash.startsWith('news')) {
    const [, sub] = hash.split('/');
    return {page: 'news', subId: sub};
  }
  if (hash === 'contact-us' || hash === 'contact') return {page: 'contact'};
  return {page: 'home'};
}

function toHash(page: PageRoute, subId?: string): string {
  switch (page) {
    case 'about':
      return '#about-us';
    case 'products':
      return subId ? `#products/${subId}` : '#products';
    case 'services':
      return subId ? `#services/${subId}` : '#services';
    case 'industries':
      return subId ? `#industries/${subId}` : '#industries';
    case 'news':
      return subId ? `#news-updates/${subId}` : '#news-updates';
    case 'contact':
      return '#contact-us';
    case 'home':
    default:
      return '#home';
  }
}

export default function App() {
  const initial = parseHash();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [subId, setSubId] = useState<string | undefined>(initial.subId);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryProduct, setInquiryProduct] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setCurrentPage(parsed.page);
      setSubId(parsed.subId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute, nextSubId?: string) => {
    setCurrentPage(page);
    setSubId(nextSubId);
    const nextHash = toHash(page, nextSubId);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenInquiry = (defaultProduct?: string) => {
    setInquiryProduct(defaultProduct);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A191D]">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenInquiry={handleOpenInquiry}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeView onNavigate={handleNavigate} onOpenInquiry={handleOpenInquiry} />
        )}
        {currentPage === 'about' && (
          <AboutView onNavigate={handleNavigate} onOpenInquiry={handleOpenInquiry} />
        )}
        {currentPage === 'products' && (
          <ProductsView
            initialSubId={subId}
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
          />
        )}
        {currentPage === 'services' && (
          <ServicesView onNavigate={handleNavigate} onOpenInquiry={handleOpenInquiry} />
        )}
        {currentPage === 'industries' && (
          <IndustriesView
            initialSubId={subId}
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
          />
        )}
        {currentPage === 'news' && (
          <NewsView
            initialSubId={subId}
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
          />
        )}
        {currentPage === 'contact' && <ContactView onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <InquiryModal
        isOpen={inquiryOpen}
        defaultProduct={inquiryProduct}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
