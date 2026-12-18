import {ArrowRight, CheckCircle2, Mail, MapPin, Search} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  ABOUT_PILLARS,
  COMPANY_INFO,
  IMAGES,
  INDUSTRIES,
  NEWS_ARTICLES,
  PRODUCT_CATEGORIES,
  PageRoute,
  ProductItem,
  SERVICES,
} from '../data/maximaData';
import {IndustryIcon, ServiceIcon} from './Icons';
import {InquiryForm} from './InquiryForm';

function PageBanner({
  kicker,
  title,
  breadcrumb,
  onHome,
}: {
  kicker: string;
  title: string;
  breadcrumb: string;
  onHome: () => void;
}) {
  return (
    <section className="relative bg-[#1A191D] text-white py-14 border-b border-neutral-800 overflow-hidden">
      <img
        src={IMAGES.heroPlant}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#CD0001]">
            {kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide">
            {title}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-300">
          <button
            type="button"
            onClick={onHome}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Home
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-white font-semibold">{breadcrumb}</span>
        </div>
      </div>
    </section>
  );
}

export function AboutView({
  onNavigate,
  onOpenInquiry,
}: {
  onNavigate: (page: PageRoute, subId?: string) => void;
  onOpenInquiry: (defaultProduct?: string) => void;
}) {
  return (
    <div>
      <PageBanner
        kicker="Maxima Group"
        title="About Us"
        breadcrumb="About Us"
        onHome={() => onNavigate('home')}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#C00000]">
                  {COMPANY_INFO.group}
                </p>
                <h2 className="font-display text-3xl font-bold text-[#1A191D] leading-tight">
                  Maxima Steam Works has been established to provide the entire chain of steam
                  systems designed for your processes
                </h2>
              </div>
              <div className="w-16 h-[3px] bg-[#C00000]" />
              <p className="text-base text-neutral-700 leading-relaxed">
                With superior manufacturing, stringent quality checks and reliable services, our
                team creates products that are low maintenance and simple to install.
              </p>
              <p className="text-base text-neutral-700 leading-relaxed">
                Based in Pune, India we serve a growing number of Indian and international
                customers in a variety of industries. Together with our Maxima Boilers division,
                our focus is to provide you with end to end solutions designed to withstand
                continuous operations in harsh industrial environments.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenInquiry()}
                  className="px-6 py-3.5 text-xs font-display font-semibold uppercase tracking-[0.16em] bg-[#C00000] text-white hover:bg-[#1A191D] transition-colors cursor-pointer"
                >
                  Discuss Your Steam System
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-stretch">
              <div className="w-full border border-neutral-200 bg-neutral-900 overflow-hidden min-h-[280px]">
                <img
                  src={IMAGES.productsValves}
                  alt="Precision manufactured Maxima steam traps and valves"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 pt-14 border-t border-neutral-200">
            <h3 className="font-display text-2xl font-bold text-[#1A191D] mb-8">
              Our Products and Services Portfolio Includes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ABOUT_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="border border-neutral-200 p-7 bg-neutral-50 space-y-3"
                >
                  <p className="font-mono text-xs text-[#C00000] font-semibold">
                    0{idx + 1}
                  </p>
                  <h4 className="font-display text-xl font-bold text-[#1A191D]">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ProductsView({
  initialSubId,
  onNavigate,
  onOpenInquiry,
}: {
  initialSubId?: string;
  onNavigate: (page: PageRoute, subId?: string) => void;
  onOpenInquiry: (defaultProduct?: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!initialSubId) return;
    if (initialSubId.includes(':')) {
      const [catId, prodId] = initialSubId.split(':');
      setActiveCategory(catId);
      const cat = PRODUCT_CATEGORIES.find((c) => c.id === catId);
      const prod = cat?.products.find((p) => p.id === prodId) || null;
      setSelectedProduct(prod);
    } else {
      const cat = PRODUCT_CATEGORIES.find((c) => c.id === initialSubId);
      if (cat) {
        setActiveCategory(cat.id);
        setSelectedProduct(null);
      }
    }
  }, [initialSubId]);

  const filteredCategories = PRODUCT_CATEGORIES.filter(
    (c) => activeCategory === 'all' || c.id === activeCategory
  )
    .map((cat) => ({
      ...cat,
      products: cat.products.filter((p) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          (p.modelCode && p.modelCode.toLowerCase().includes(q))
        );
      }),
    }))
    .filter((cat) => cat.products.length > 0);

  return (
    <div>
      <PageBanner
        kicker="Engineering Catalog"
        title="Steam Products & Equipment"
        breadcrumb="Products"
        onHome={() => onNavigate('home')}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Filter Tabs & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSelectedProduct(null);
                }}
                className={`px-3.5 py-2 text-xs font-display font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-[#C00000] text-white'
                    : 'bg-neutral-100 text-[#1A191D] hover:bg-neutral-200'
                }`}
              >
                All Categories
              </button>
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setSelectedProduct(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-display font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#C00000] text-white'
                      : 'bg-neutral-100 text-[#1A191D] hover:bg-neutral-200'
                  }`}
                >
                  {cat.shortTitle}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter valves, traps, models..."
                aria-label="Filter products"
                className="w-full pl-10 pr-4 py-2 text-sm border border-neutral-300 bg-white text-[#1A191D] focus:outline-none focus:border-[#C00000]"
              />
            </div>
          </div>

          {/* Selected Product Specification Sheet */}
          {selectedProduct && (
            <div className="border border-neutral-300 bg-neutral-50 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-neutral-200">
                <div className="space-y-1.5">
                  {selectedProduct.modelCode && (
                    <p className="font-mono text-xs font-semibold text-[#C00000] uppercase tracking-wider">
                      Series {selectedProduct.modelCode}
                    </p>
                  )}
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A191D]">
                    {selectedProduct.name}
                  </h2>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(selectedProduct.name)}
                    className="px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-[0.14em] bg-[#C00000] text-white hover:bg-[#1A191D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request Quote
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="px-4 py-2.5 text-xs font-display font-semibold uppercase tracking-[0.14em] border border-neutral-300 bg-white text-[#1A191D] hover:border-[#1A191D] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Close Specs
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-6 space-y-4">
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    {selectedProduct.summary}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {selectedProduct.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-neutral-700">
                        <CheckCircle2
                          className="w-4 h-4 text-[#C00000] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-neutral-500 mb-3">
                    Technical Specifications
                  </h3>
                  <div className="bg-white border border-neutral-200 overflow-hidden">
                    <table className="w-full text-sm text-left">
                      <tbody className="divide-y divide-neutral-200">
                        {selectedProduct.specs.map((spec) => (
                          <tr key={spec.label}>
                            <th
                              scope="row"
                              className="py-3 px-4 font-medium text-neutral-600 bg-neutral-50 w-2/5"
                            >
                              {spec.label}
                            </th>
                            <td className="py-3 px-4 font-mono tabular-nums text-xs sm:text-sm text-[#1A191D]">
                              {spec.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Product Categories & Cards */}
          {filteredCategories.length === 0 ? (
            <div className="py-12 text-center border border-neutral-200 bg-neutral-50 space-y-3">
              <p className="text-base font-medium text-[#1A191D]">
                No matching steam equipment found for &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('all');
                }}
                className="px-4 py-2 text-xs font-display font-semibold uppercase tracking-wider bg-[#1A191D] text-white cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="space-y-14">
              {filteredCategories.map((cat) => (
                <div key={cat.id} className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl font-bold text-[#1A191D]">
                      {cat.title}
                    </h2>
                    <p className="text-sm text-neutral-600 max-w-3xl leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {cat.products.map((prod) => {
                      const isSelected = selectedProduct?.id === prod.id;
                      return (
                        <div
                          key={prod.id}
                          className={`border p-6 flex flex-col justify-between transition-colors ${
                            isSelected
                              ? 'border-[#C00000] bg-red-50/30'
                              : 'border-neutral-200 bg-white hover:border-neutral-400'
                          }`}
                        >
                          <div className="space-y-2.5">
                            {prod.modelCode && (
                              <p className="font-mono text-xs text-[#C00000] font-medium">
                                {prod.modelCode}
                              </p>
                            )}
                            <h3 className="font-display text-lg font-bold text-[#1A191D]">
                              {prod.name}
                            </h3>
                            <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3">
                              {prod.summary}
                            </p>
                          </div>

                          <div className="pt-5 mt-5 border-t border-neutral-100 flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedProduct(prod);
                                window.scrollTo({top: 220, behavior: 'smooth'});
                              }}
                              className="inline-flex items-center gap-1.5 text-xs font-display font-semibold uppercase tracking-[0.12em] text-[#1A191D] hover:text-[#C00000] cursor-pointer"
                            >
                              <span>View Specs</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenInquiry(prod.name)}
                              className="text-xs font-display font-semibold uppercase tracking-[0.12em] text-[#C00000] hover:text-[#1A191D] cursor-pointer"
                            >
                              Inquire
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function ServicesView({
  onNavigate,
  onOpenInquiry,
}: {
  onNavigate: (page: PageRoute, subId?: string) => void;
  onOpenInquiry: (defaultProduct?: string) => void;
}) {
  return (
    <div>
      <PageBanner
        kicker="Engineering & Field Services"
        title="Services"
        breadcrumb="Services"
        onHome={() => onNavigate('home')}
      />

      <section className="py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 gap-8">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="border border-neutral-200 p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#C00000] text-white flex items-center justify-center shrink-0">
                      <ServiceIcon id={service.id} className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-neutral-500">
                        Service {service.number}
                      </p>
                      <h2 className="font-display text-2xl font-bold text-[#1A191D]">
                        {service.title}
                      </h2>
                    </div>
                  </div>
                  <p className="text-base text-neutral-700 leading-relaxed">
                    {service.fullDescription}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(service.title)}
                      className="px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-[0.14em] bg-[#1A191D] text-white hover:bg-[#C00000] transition-colors cursor-pointer"
                    >
                      Schedule {service.title}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-neutral-50 border border-neutral-200 p-6 space-y-3">
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#C00000]">
                    Key Scope &amp; Deliverables
                  </h3>
                  <ul className="space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700">
                        <CheckCircle2
                          className="w-4 h-4 text-[#C00000] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function IndustriesView({
  initialSubId,
  onNavigate,
  onOpenInquiry,
}: {
  initialSubId?: string;
  onNavigate: (page: PageRoute, subId?: string) => void;
  onOpenInquiry: (defaultProduct?: string) => void;
}) {
  const [selectedId, setSelectedId] = useState(initialSubId || INDUSTRIES[0].id);

  useEffect(() => {
    if (initialSubId && INDUSTRIES.some((i) => i.id === initialSubId)) {
      setSelectedId(initialSubId);
    }
  }, [initialSubId]);

  const active = INDUSTRIES.find((i) => i.id === selectedId) || INDUSTRIES[0];

  return (
    <div>
      <PageBanner
        kicker="Process Sector Solutions"
        title="Industries Served"
        breadcrumb="Industries"
        onHome={() => onNavigate('home')}
      />

      <section className="py-14 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 border border-neutral-200 divide-y divide-neutral-200">
              {INDUSTRIES.map((ind) => {
                const isSelected = ind.id === active.id;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => setSelectedId(ind.id)}
                    className={`w-full px-5 py-3.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#C00000] text-white font-semibold'
                        : 'bg-white text-[#1A191D] hover:bg-neutral-50'
                    }`}
                  >
                    <span className="inline-flex items-center gap-3 text-sm">
                      <IndustryIcon id={ind.id} className="w-4 h-4 shrink-0" />
                      <span>{ind.name}</span>
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 border border-neutral-200 bg-neutral-50 p-8 space-y-6">
              {active.image && (
                <div className="h-56 overflow-hidden bg-neutral-900">
                  <img
                    src={active.image}
                    alt={`${active.name} steam process system`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-2">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#C00000]">
                  Industry Application Profile
                </p>
                <h2 className="font-display text-3xl font-bold text-[#1A191D]">
                  {active.name}
                </h2>
              </div>

              <p className="text-base text-neutral-700 leading-relaxed">{active.summary}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="bg-white border border-neutral-200 p-5 space-y-3">
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#1A191D]">
                    Typical Steam Applications
                  </h3>
                  <ul className="space-y-2">
                    {active.keyApplications.map((app) => (
                      <li key={app} className="flex items-start gap-2 text-sm text-neutral-700">
                        <CheckCircle2
                          className="w-4 h-4 text-[#C00000] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-neutral-200 p-5 space-y-3">
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#1A191D]">
                    Recommended Maxima Equipment
                  </h3>
                  <ul className="space-y-2">
                    {active.recommendedEquipment.map((eq) => (
                      <li key={eq} className="flex items-start gap-2 text-sm text-neutral-700">
                        <span className="font-mono text-xs text-[#C00000] mt-0.5">→</span>
                        <span>{eq}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenInquiry(`${active.name} Steam Solutions`)}
                  className="px-6 py-3 text-xs font-display font-semibold uppercase tracking-[0.16em] bg-[#C00000] text-white hover:bg-[#1A191D] transition-colors cursor-pointer"
                >
                  Consult Industry Specialist
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="px-6 py-3 text-xs font-display font-semibold uppercase tracking-[0.16em] border border-neutral-300 bg-white text-[#1A191D] hover:border-[#1A191D] transition-colors cursor-pointer"
                >
                  Browse Full Catalog
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function NewsView({
  initialSubId,
  onNavigate,
  onOpenInquiry,
}: {
  initialSubId?: string;
  onNavigate: (page: PageRoute, subId?: string) => void;
  onOpenInquiry: (defaultProduct?: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<string>(initialSubId || NEWS_ARTICLES[0].id);

  useEffect(() => {
    if (initialSubId && NEWS_ARTICLES.some((n) => n.id === initialSubId)) {
      setSelectedId(initialSubId);
    }
  }, [initialSubId]);

  const article = NEWS_ARTICLES.find((n) => n.id === selectedId) || NEWS_ARTICLES[0];

  return (
    <div>
      <PageBanner
        kicker="Blogs & Updates"
        title="News, Case Studies & Updates"
        breadcrumb="News & Updates"
        onHome={() => onNavigate('home')}
      />

      <section className="py-14 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            <div className="h-72 sm:h-80 bg-neutral-900 overflow-hidden">
              <img
                src={article.image}
                alt={article.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-neutral-500 font-medium">
              <span className="text-[#C00000] font-semibold">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.type}</span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A191D] leading-snug">
              {article.title}
            </h2>

            <div className="space-y-4 text-base text-neutral-700 leading-relaxed">
              {article.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="bg-neutral-50 border border-neutral-200 p-6 space-y-3 mt-6">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#C00000]">
                Engineering Takeaways
              </h3>
              <ul className="space-y-2">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-neutral-700">
                    <CheckCircle2
                      className="w-4 h-4 text-[#C00000] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-neutral-200 p-6 space-y-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#1A191D]">
                All Articles
              </h3>
              <div className="divide-y divide-neutral-200">
                {NEWS_ARTICLES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full py-3.5 text-left space-y-1 cursor-pointer ${
                      item.id === article.id ? 'text-[#C00000]' : 'text-[#1A191D] hover:text-[#C00000]'
                    }`}
                  >
                    <p className="text-xs text-neutral-500">{item.category}</p>
                    <p className="font-display text-sm font-bold leading-snug">{item.title}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#1A191D] text-white p-6 space-y-4">
              <h3 className="font-display text-lg font-bold">Book a Plant Steam Audit</h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Identify steam trap losses, header pressure drops, and condensate recovery
                opportunities across your plant.
              </p>
              <button
                type="button"
                onClick={() => onOpenInquiry('Steam Audit & Trap Survey')}
                className="w-full py-3 text-xs font-display font-semibold uppercase tracking-[0.16em] bg-[#C00000] text-white hover:bg-white hover:text-[#1A191D] transition-colors cursor-pointer"
              >
                Request Steam Survey
              </button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export function ContactView({onNavigate}: {onNavigate: (page: PageRoute) => void}) {
  return (
    <div>
      <PageBanner
        kicker="Get in Touch"
        title="Contact Us Today"
        breadcrumb="Contact Us"
        onHome={() => onNavigate('home')}
      />

      <section className="py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A191D]">
                Send Us Your Steam Requirement
              </h2>
              <p className="text-sm sm:text-base text-neutral-600">
                To get in touch with us, learn more about our products &amp; services or get a
                free quote, please submit the form below:
              </p>
            </div>
            <InquiryForm />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1A191D] text-white p-8 space-y-6">
              <div className="space-y-2">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#CD0001]">
                  {COMPANY_INFO.unitTitle}
                </p>
                <h3 className="font-display text-xl font-bold">{COMPANY_INFO.name}</h3>
              </div>

              <div className="space-y-4 text-sm text-neutral-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#CD0001] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{COMPANY_INFO.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#CD0001] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="border border-neutral-200 p-6 bg-neutral-50 space-y-2">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#1A191D]">
                Maxima Group Engineering Support
              </h4>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Our steam specialists and representative network across India support plant
                surveys, IBR system design, commissioning, and annual maintenance contracts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
