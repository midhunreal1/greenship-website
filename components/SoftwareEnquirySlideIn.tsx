'use client';

import { useEffect, useState } from 'react';
import { X, Send, CheckCircle } from 'lucide-react';
import { submitLead } from '@/lib/submitLead';

interface Props {
  /** Software / product name shown in the panel and lead email */
  productName: string;
}

const inputClass =
  'w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-teal text-sm';

export default function SoftwareEnquirySlideIn({ productName }: Props) {
  const storageKey = `gst_slidein_dismissed_${productName}`;
  const [visible, setVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '' });

  // Auto-open once after the visitor has scrolled ~30%, unless dismissed before.
  useEffect(() => {
    if (sessionStorage.getItem(storageKey)) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.3) {
        setVisible(true);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [storageKey]);

  const close = () => {
    setVisible(false);
    sessionStorage.setItem(storageKey, '1');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    const ok = await submitLead({ ...form, source: `Software enquiry: ${productName}` });
    setSubmitting(false);
    if (!ok) {
      setError('Something went wrong. Please try again or email contact@greenshiptech.com.');
      return;
    }
    setDone(true);
    setForm({ name: '', email: '', company: '', phone: '' });
    sessionStorage.setItem(storageKey, '1');
  };

  return (
    <>
      {/* Re-open tab, shown after the panel was closed */}
      {!visible && (
        <button
          type="button"
          onClick={() => { setVisible(true); setDone(false); }}
          className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-linear-to-b from-teal to-teal-dark text-white text-sm font-semibold px-3 py-4 rounded-l-lg shadow-lg [writing-mode:vertical-rl] rotate-180 hover:pr-4 transition-all"
          aria-label={`Request a demo of ${productName}`}
        >
          Request Demo
        </button>
      )}

      <aside
        aria-hidden={!visible}
        className={`fixed top-1/2 right-0 z-50 w-full max-w-sm -translate-y-1/2 bg-white shadow-2xl rounded-l-2xl border border-gray-200 p-5 sm:p-6 transition-transform duration-500 ease-out ${visible ? 'translate-x-0' : 'translate-x-full pointer-events-none'}`}
      >
        <button onClick={close} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600" aria-label="Close panel" tabIndex={visible ? 0 : -1}>
          <X size={20} />
        </button>
        {done ? (
          <div className="text-center py-6">
            <CheckCircle size={40} className="mx-auto text-teal mb-3" />
            <h3 className="text-lg font-bold text-navy mb-1">Thank you!</h3>
            <p className="text-sm text-gray-600 mb-4">Our team will contact you about {productName} within 24 hours.</p>
            <button onClick={close} className="text-sm font-semibold text-teal hover:underline">Close</button>
          </div>
        ) : (
          <>
            <h3 className="text-lg font-bold text-navy pr-6">Interested in {productName}?</h3>
            <p className="text-sm text-gray-600 mt-1 mb-4">Leave your details and we will arrange a demo and quote.</p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label htmlFor="si-name" className="block text-xs font-semibold text-navy mb-1">Full Name *</label>
                <input id="si-name" name="name" type="text" required autoComplete="name" value={form.name} onChange={handleChange} className={inputClass} tabIndex={visible ? 0 : -1} />
              </div>
              <div>
                <label htmlFor="si-email" className="block text-xs font-semibold text-navy mb-1">Company Email *</label>
                <input id="si-email" name="email" type="email" required autoComplete="email" value={form.email} onChange={handleChange} className={inputClass} tabIndex={visible ? 0 : -1} />
              </div>
              <div>
                <label htmlFor="si-company" className="block text-xs font-semibold text-navy mb-1">Company *</label>
                <input id="si-company" name="company" type="text" required autoComplete="organization" value={form.company} onChange={handleChange} className={inputClass} tabIndex={visible ? 0 : -1} />
              </div>
              <div>
                <label htmlFor="si-phone" className="block text-xs font-semibold text-navy mb-1">Phone (optional)</label>
                <input id="si-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} className={inputClass} tabIndex={visible ? 0 : -1} />
              </div>
              {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                tabIndex={visible ? 0 : -1}
                className="w-full bg-linear-to-r from-teal to-teal-dark text-white px-4 py-2.5 rounded-lg hover:shadow-lg transition-all font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? 'Sending...' : (<>Request Demo <Send size={14} /></>)}
              </button>
            </form>
          </>
        )}
      </aside>
    </>
  );
}
