import {CheckCircle2, X} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {PRODUCT_CATEGORIES} from '../data/maximaData';

interface InquiryFormProps {
  defaultProduct?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

const ALL_PRODUCTS = PRODUCT_CATEGORIES.flatMap((c) =>
  c.products.map((p) => p.name)
);

export function InquiryForm({defaultProduct = '', compact = false, onSuccess}: InquiryFormProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    product: defaultProduct,
    city: '',
    country: 'India',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultProduct) {
      setForm((prev) => ({...prev, product: defaultProduct}));
    }
  }, [defaultProduct]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      setError('Please enter a valid contact phone number (at least 7 digits).');
      return;
    }
    if (!form.message.trim()) {
      setError('Please include brief details about your steam system requirement.');
      return;
    }

    setSubmitted(true);
    if (onSuccess) {
      onSuccess();
    }
  };

  if (submitted) {
    return (
      <div className="bg-neutral-50 border border-neutral-200 p-8 text-center space-y-4">
        <div className="w-12 h-12 mx-auto bg-[#C00000]/10 text-[#C00000] flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-display text-xl font-bold text-[#1A191D]">
          Thank You, {form.name}
        </h3>
        <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
          Your inquiry {form.product ? `regarding ${form.product} ` : ''}has been recorded
          for our engineering sales team at Maxima Steam Works, Pune. We will respond to{' '}
          <span className="font-medium text-[#1A191D]">{form.email}</span> shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: '',
              email: '',
              phone: '',
              company: '',
              product: '',
              city: '',
              country: 'India',
              message: '',
            });
          }}
          className="px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-[0.12em] bg-[#1A191D] text-white hover:bg-[#C00000] transition-colors cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error && (
        <div
          role="alert"
          className="px-4 py-3 text-sm bg-red-50 border border-red-200 text-[#C00000] font-medium"
        >
          {error}
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="msw-name" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
            Name <span className="text-[#C00000]">*</span>
          </label>
          <input
            id="msw-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({...form, name: e.target.value})}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 text-[#1A191D] focus:outline-none focus:border-[#C00000]"
          />
        </div>

        <div>
          <label htmlFor="msw-email" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
            Email <span className="text-[#C00000]">*</span>
          </label>
          <input
            id="msw-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({...form, email: e.target.value})}
            placeholder="name@company.com"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 text-[#1A191D] focus:outline-none focus:border-[#C00000]"
          />
        </div>

        <div>
          <label htmlFor="msw-phone" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
            Phone <span className="text-[#C00000]">*</span>
          </label>
          <input
            id="msw-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({...form, phone: e.target.value})}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 text-[#1A191D] focus:outline-none focus:border-[#C00000]"
          />
        </div>

        <div>
          <label htmlFor="msw-company" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
            Company Name
          </label>
          <input
            id="msw-company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({...form, company: e.target.value})}
            placeholder="Plant or organization name"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 text-[#1A191D] focus:outline-none focus:border-[#C00000]"
          />
        </div>

        <div>
          <label htmlFor="msw-product" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
            Product / Service
          </label>
          <select
            id="msw-product"
            value={form.product}
            onChange={(e) => setForm({...form, product: e.target.value})}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 text-[#1A191D] focus:outline-none focus:border-[#C00000]"
          >
            <option value="">Select product or service</option>
            <option value="Steam Audit & Trap Survey">Steam Audit &amp; Trap Survey</option>
            <option value="Steam System Design">Steam System Design</option>
            <option value="Process Automation">Process Automation</option>
            <option value="Annual Maintenance Contract">Annual Maintenance Contract</option>
            {ALL_PRODUCTS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="msw-city" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
              City
            </label>
            <input
              id="msw-city"
              type="text"
              value={form.city}
              onChange={(e) => setForm({...form, city: e.target.value})}
              placeholder="Pune"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 text-[#1A191D] focus:outline-none focus:border-[#C00000]"
            />
          </div>
          <div>
            <label htmlFor="msw-country" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
              Country
            </label>
            <input
              id="msw-country"
              type="text"
              value={form.country}
              onChange={(e) => setForm({...form, country: e.target.value})}
              placeholder="India"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 text-[#1A191D] focus:outline-none focus:border-[#C00000]"
            />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="msw-message" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
          Message <span className="text-[#C00000]">*</span>
        </label>
        <textarea
          id="msw-message"
          rows={compact ? 3 : 4}
          required
          value={form.message}
          onChange={(e) => setForm({...form, message: e.target.value})}
          placeholder="Operating pressure, temperature, line size, or plant audit details..."
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 text-[#1A191D] focus:outline-none focus:border-[#C00000]"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3.5 px-6 text-xs font-display font-semibold uppercase tracking-[0.16em] text-white bg-[#C00000] hover:bg-[#1A191D] transition-colors duration-150 cursor-pointer"
      >
        Send a Message
      </button>
    </form>
  );
}

interface InquiryModalProps {
  isOpen: boolean;
  defaultProduct?: string;
  onClose: () => void;
}

export function InquiryModal({isOpen, defaultProduct, onClose}: InquiryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl border border-neutral-200 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1A191D] text-white px-6 py-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-display uppercase tracking-[0.18em] text-[#CD0001] font-semibold">
              Get in Touch
            </p>
            <h2 id="inquiry-modal-title" className="font-display text-xl font-bold mt-0.5">
              Request a Technical Quote or Steam Audit
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry dialog"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          <InquiryForm defaultProduct={defaultProduct} compact />
        </div>
      </div>
    </div>
  );
}
