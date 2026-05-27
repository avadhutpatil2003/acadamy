import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useContact } from '../context/ContactContext';

const inputClass = 'w-full bg-[#f8fafc] border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition-all hover:border-slate-300';
const labelClass = 'block text-[11px] font-bold text-slate-500 uppercase tracking-[0.08em] mb-1.5';

const SUBJECTS = [
  'Enquiry about Basic GIS Course',
  'Enquiry about Advance Diploma',
  'Mapping Service Request',
  'Admission Process',
  'Fee & Payment',
  'Other',
];

export default function ContactModal() {
  const { isModalOpen, closeModal, prefill } = useContact();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isModalOpen) {
      setSent(false);
      setError('');
      setForm({ name: '', email: '', phone: '', subject: prefill.subject || '', message: prefill.message || '' });
    }
  }, [isModalOpen, prefill]);

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isModalOpen]);

  if (!isModalOpen) return null;

  const update = (e) => {
    const { name, value } = e.target;
    if (name === 'phone' && value && !/^\d+$/.test(value)) return;
    if (name === 'name' && value && !/^[a-zA-Z\s.]*$/.test(value)) return;
    setForm(p => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await addDoc(collection(db, 'contacts'), { ...form, createdAt: new Date().toISOString() });
      setSent(true);
    } catch (err) {
      console.error(err);
      setError('Failed to send. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center px-4 py-6"
      style={{ background: 'rgba(15,23,42,0.55)', backdropFilter: 'blur(8px)' }}
      onClick={closeModal}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
        style={{ animation: 'modalIn 0.25s cubic-bezier(0.16,1,0.3,1)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-[10px] font-bold uppercase tracking-widest mb-0.5">Quick Enquiry</p>
            <h3 className="text-white font-bold text-lg leading-tight">{prefill.subject || 'Contact Us'}</h3>
          </div>
          <button
            onClick={closeModal}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors shrink-0"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {sent ? (
            <div className="flex flex-col items-center text-center py-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mb-4 shadow-lg shadow-emerald-200">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Message Sent!</h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-5 max-w-xs">
                Thank you, <span className="font-bold text-blue-600">{form.name}</span>! We'll get back to you within 24 hours.
              </p>
              <button
                onClick={closeModal}
                className="px-7 py-2.5 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Full Name *</label>
                  <input name="name" type="text" value={form.name} onChange={update} required placeholder="Your name" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Phone *</label>
                  <input name="phone" type="tel" maxLength="10" minLength="10" value={form.phone} onChange={update} required placeholder="10-digit number" className={inputClass} />
                </div>
              </div>

              <div>
                <label className={labelClass}>Email Address *</label>
                <input name="email" type="email" value={form.email} onChange={update} required placeholder="you@example.com" className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>Subject *</label>
                <select name="subject" value={form.subject} onChange={update} required className={inputClass}>
                  <option value="">Select a subject</option>
                  {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className={labelClass}>Message *</label>
                <textarea
                  name="message" value={form.message} onChange={update} required rows="4"
                  placeholder="Write your message here..." className={inputClass + ' resize-none'}
                />
              </div>

              {error && (
                <p className="text-red-600 text-xs font-semibold text-center bg-red-50 py-2.5 px-4 rounded-xl border border-red-100">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold text-sm hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
              >
                {loading ? (
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                )}
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.96) translateY(8px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
