import {ArrowRight, Mail, MapPin} from 'lucide-react';
import {
  CAPABILITY_PILLARS,
  COMPANY_INFO,
  IMAGES,
  INDUSTRIES,
  NEWS_ARTICLES,
  PageRoute,
  SERVICES,
} from '../data/maximaData';
import {IndustryIcon, PillarIcon, ServiceIcon} from './Icons';

interface HomeViewProps {
  onNavigate: (page: PageRoute, subId?: string) => void;
  onOpenInquiry: (defaultProduct?: string) => void;
}

export function HomeView({onNavigate, onOpenInquiry}: HomeViewProps) {
  return (
    <div>
      {/* 1. HERO BANNER */}
      <section className="relative min-h-[540px] lg:min-h-[600px] flex items-center bg-[#1A191D] overflow-hidden">
        <img
          src={IMAGES.heroPlant}
          alt="Industrial steam distribution header and boiler house equipment"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A191D]/90 via-[#1A191D]/65 to-[#1A191D]/55"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="max-w-4xl mx-auto space-y-5">
            <h1
              className="font-display font-bold uppercase text-white tracking-[0.06em] leading-[1.12] [text-wrap:balance]"
              style={{fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)'}}
            >
              Steam Accessories for Optimum Efficiency
            </h1>
            <p className="text-base sm:text-lg font-medium tracking-[0.04em] text-neutral-100 uppercase">
              Manufacturers of Steam Traps, Valves and Steam Control Equipment
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="px-7 py-3.5 text-xs font-display font-semibold uppercase tracking-[0.18em] bg-[#C00000] text-white hover:bg-white hover:text-[#1A191D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Learn More
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="px-7 py-3.5 text-xs font-display font-semibold uppercase tracking-[0.18em] bg-white text-[#1A191D] hover:bg-[#1A191D] hover:text-white border border-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Our Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 6-COLUMN CAPABILITIES STRIP */}
      <section aria-label="Core Steam Capabilities" className="bg-white border-b border-neutral-200">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-neutral-200 border-x border-neutral-200">
            {CAPABILITY_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() =>
                  onNavigate(
                    pillar.targetPage,
                    pillar.categoryId === 'services' ? undefined : pillar.categoryId
                  )
                }
                className="group p-6 text-center flex flex-col items-center justify-center gap-3 bg-white hover:bg-gradient-to-b hover:from-[#C00000] hover:to-[#700000] transition-colors duration-200 cursor-pointer"
              >
                <span className="text-[#C00000] group-hover:text-white transition-colors duration-200">
                  <PillarIcon id={pillar.id} className="w-8 h-8" />
                </span>
                <span className="font-display text-sm sm:text-base font-semibold leading-snug text-[#1A191D] group-hover:text-white transition-colors duration-200">
                  {pillar.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WELCOME TO MAXIMA STEAM WORKS */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#C00000]">
                  Welcome To Maxima Steam Works
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A191D] leading-tight [text-wrap:balance]">
                  We Offer End-to-End Steam Solutions
                </h2>
              </div>

              <div className="w-16 h-[3px] bg-[#C00000]" />

              <p className="text-base text-neutral-700 leading-relaxed max-w-prose">
                A Maxima Group company, Maxima Steam Works supplies the entire chain of steam
                systems designed for your processes. From steam generation, distribution,
                control to recovery, we provide products that are reliable and efficient.
              </p>

              <p className="text-sm text-neutral-600 leading-relaxed max-w-prose">
                Based in Pune, India, our products have been designed in-house by our engineering
                team with more than 3 decades of experience. Together with our Maxima Boilers
                division, we deliver solutions built to withstand continuous industrial
                operations.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-display font-semibold uppercase tracking-[0.14em] bg-[#1A191D] text-white hover:bg-[#C00000] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-4 py-3 text-xs font-display font-semibold uppercase tracking-[0.14em] text-[#1A191D] hover:text-[#C00000] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>About Maxima Group</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-stretch">
              <div className="relative w-full pb-6 pr-6">
                <div
                  aria-hidden="true"
                  className="absolute top-6 right-0 bottom-0 left-6 bg-[#CD0001]"
                />
                <div className="relative h-full min-h-[320px] bg-neutral-900 overflow-hidden">
                  <img
                    src={IMAGES.productsValves}
                    alt="Maxima thermodynamic steam traps, flanged piston valves, and pressure control valves"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES WE PROVIDE */}
      <section className="py-20 bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A191D]">
                Services We Provide
              </h2>
              <div className="w-16 h-[3px] bg-[#C00000]" />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-[0.14em] text-[#C00000] hover:text-[#1A191D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View Detailed Service Scope</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group bg-white border border-neutral-200 p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#C00000]"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-14 h-14 bg-[#C00000] text-white flex items-center justify-center shrink-0">
                      <ServiceIcon id={service.id} className="w-7 h-7" />
                    </div>
                    <span className="font-mono text-xs tabular-nums text-neutral-400 font-medium">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold tracking-wide text-[#1A191D] uppercase">
                    {service.homeTitle}
                  </h3>

                  <p className="text-[15px] text-neutral-600 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('services', service.id)}
                    className="inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-[0.14em] text-[#1A191D] group-hover:text-[#C00000] transition-colors cursor-pointer"
                  >
                    <span>Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES SERVED */}
      <section className="py-20 bg-[#1A191D] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Industries Served
              </h2>
              <div className="w-16 h-[3px] bg-[#C00000]" />
            </div>
            <p className="text-sm text-neutral-300 max-w-md leading-relaxed">
              Engineered steam trapping, boiler control, and condensate recovery solutions
              serving continuous process plants across 12 industrial sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => onNavigate('industries', ind.id)}
                className="group relative h-[210px] text-left overflow-hidden border border-neutral-800 bg-[#232227] hover:border-[#C00000] transition-colors duration-200 cursor-pointer flex flex-col justify-between p-6"
              >
                {ind.image && (
                  <>
                    <img
                      src={ind.image}
                      alt={ind.name}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-45 group-hover:scale-105 transition-all duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1A191D] via-[#1A191D]/70 to-[#1A191D]/45"
                    />
                  </>
                )}

                <div className="relative z-10 flex items-center justify-between">
                  <span className="w-11 h-11 bg-[#1A191D]/90 border border-neutral-700 group-hover:bg-[#C00000] group-hover:border-[#C00000] text-neutral-200 group-hover:text-white flex items-center justify-center transition-colors duration-200">
                    <IndustryIcon id={ind.id} className="w-5 h-5" />
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative z-10 space-y-1">
                  <h3 className="font-display text-lg font-bold tracking-wide text-white">
                    {ind.name}
                  </h3>
                  <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                    {ind.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NEWS, CASE STUDIES & UPDATES */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A191D]">
                News, Case Studies &amp; Updates
              </h2>
              <div className="w-16 h-[3px] bg-[#C00000]" />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-[0.14em] text-[#C00000] hover:text-[#1A191D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>All News &amp; Case Studies</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="group border border-neutral-200 bg-white overflow-hidden flex flex-col"
              >
                <div className="relative h-64 bg-neutral-900 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-neutral-500 font-medium">
                      <span className="text-[#C00000] font-semibold">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.type}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#1A191D] leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('news', article.id)}
                      className="inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-[0.14em] text-[#1A191D] hover:text-[#C00000] transition-colors cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT CTA STRIP */}
      <section className="py-16 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#C00000]">
              {COMPANY_INFO.unitTitle}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A191D]">
              Ready to Optimize Your Plant Steam Efficiency?
            </h2>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm text-neutral-600">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C00000] shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </span>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-2 hover:text-[#C00000] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C00000] shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenInquiry()}
              className="px-6 py-3.5 text-xs font-display font-semibold uppercase tracking-[0.16em] bg-[#C00000] text-white hover:bg-[#1A191D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get in Touch
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 text-xs font-display font-semibold uppercase tracking-[0.16em] border border-neutral-300 bg-white text-[#1A191D] hover:border-[#1A191D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Page
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
