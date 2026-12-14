'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Download } from 'lucide-react';
import { submitLead, triggerDownload } from '@/lib/submitLead';

interface BrochureDownloadProps {
  /** Public URL of the PDF, e.g. /brochures/GST%20COMPANY%20PROFILE.pdf */
  file: string;
  /** Filename the browser saves the PDF as */
  filename: string;
  /** Human label for the brochure, used in the popup and lead email */
  brochureName: string;
  /** Button label */
  label?: string;
  className?: string;
  iconSize?: number;
}

const inputClass =
  'w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-teal text-sm';

export default function BrochureDownload({
  file,
  filename,
  brochureName,
  label = 'Download Brochure',
  className,
  iconSize = 16,
}: BrochureDownloadProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '' });

  // Portals need document.body, which only exists after mount.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    const ok = await submitLead({ ...form, source: `Brochure download: ${brochureName}` });
    setSubmitting(false);
    if (!ok) {
      setError('Something went wrong. Please try again or email contact@greenshiptech.com.');
      return;
    }
    triggerDownload(file, filename);
    setForm({ name: '', email: '', company: '', phone: '' });
    setOpen(false);
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <Download size={iconSize} aria-hidden="true" />
        {label}
      </button>

      {open && mounted && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="brochure-title">
          <div className="absolute inset-0 bg-navy/80 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 text-left max-h-[95vh] overflow-y-auto">
            <button onClick={() => setOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600" aria-label="Close">
              <X size={22} />
            </button>
            <h3 id="brochure-title" className="text-xl font-bold text-navy mb-1">Download {brochureName}</h3>
            <p className="text-sm text-gray-600 mb-5">Tell us who you are and your download will start right away.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="bd-name" className="block text-sm font-semibold text-navy mb-1">Full Name *</label>
                <input id="bd-name" name="name" type="text" required autoComplete="name" value={form.name} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label htmlFor="bd-email" className="block text-sm font-semibold text-navy mb-1">Company Email *</label>
                <input id="bd-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" value={form.email} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label htmlFor="bd-company" className="block text-sm font-semibold text-navy mb-1">Company *</label>
                <input id="bd-company" name="company" type="text" required autoComplete="organization" value={form.company} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label htmlFor="bd-phone" className="block text-sm font-semibold text-navy mb-1">Phone (optional)</label>
                <input id="bd-phone" name="phone" type="tel" autoComplete="tel" placeholder="+X XXXXX XXXXX" value={form.phone} onChange={handleChange} className={inputClass} />
              </div>
              {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-linear-to-r from-teal to-teal-dark text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? 'Please wait...' : (<><Download size={16} /> Download Now</>)}
              </button>
            </form>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
