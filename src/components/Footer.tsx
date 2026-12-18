import {Mail, MapPin} from 'lucide-react';
import {COMPANY_INFO, PageRoute} from '../data/maximaData';
import {MaximaLogo} from './MaximaLogo';

interface FooterProps {
  onNavigate: (page: PageRoute, subId?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  return (
    <footer className="bg-[#1A191D] text-neutral-300 border-t border-neutral-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          {/* Brand & Summary */}
          <div className="md:col-span-5 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C00000] rounded"
            >
              <MaximaLogo variant="dark-bg" />
            </a>
            <p className="text-sm leading-relaxed text-neutral-400 max-w-md">
              A Maxima Group company supplying the entire chain of industrial steam systems.
              Manufacturers of steam traps, valves, pressure reducing stations, and steam
              control equipment.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={COMPANY_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Maxima Steam Works on LinkedIn"
                className="w-9 h-9 border border-neutral-700 flex items-center justify-center text-neutral-300 hover:bg-[#C00000] hover:border-[#C00000] hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Maxima Steam Works on YouTube"
                className="w-9 h-9 border border-neutral-700 flex items-center justify-center text-neutral-300 hover:bg-[#C00000] hover:border-[#C00000] hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Maxima Steam Works on Instagram"
                className="w-9 h-9 border border-neutral-700 flex items-center justify-center text-neutral-300 hover:bg-[#C00000] hover:border-[#C00000] hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links matching original footer */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                {label: 'About', page: 'about' as PageRoute},
                {label: 'Products', page: 'products' as PageRoute},
                {label: 'Services', page: 'services' as PageRoute},
                {label: 'Industries Served', page: 'industries' as PageRoute},
                {label: 'News and Updates', page: 'news' as PageRoute},
                {label: 'Contact Us', page: 'contact' as PageRoute},
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.page)}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Pune Manufacturing Unit */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">
              {COMPANY_INFO.unitTitle}
            </h3>
            <div className="space-y-3 text-sm text-neutral-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C00000] shrink-0 mt-1" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C00000] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p className="font-display tracking-[0.08em]">{COMPANY_INFO.copyright}</p>
          <p className="text-neutral-500">
            Manufacturers of Steam Traps, Valves &amp; Steam Control Equipment
          </p>
        </div>
      </div>
    </footer>
  );
}
