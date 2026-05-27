import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Location',
    value: 'Karad, Satara District, Maharashtra 415110',
    bg: 'bg-blue-50 text-blue-600 border-blue-100',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Phone',
    value: '+91 93722 22793',
    href: 'tel:+919372222793',
    bg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'agt.tarale@gmail.com',
    href: 'mailto:agt.tarale@gmail.com',
    bg: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Office Hours',
    value: 'Mon – Sat: 9:00 AM – 6:00 PM',
    bg: 'bg-amber-50 text-amber-600 border-amber-100',
  },
];

const inputClass = 'w-full bg-[#f8fafc] border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition-all';
const labelClass = 'block text-[11px] font-bold text-slate-500 uppercase tracking-[0.08em] mb-1.5';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (e) => {
    const { name, value } = e.target;
    if (name === 'phone' && value && !/^\d+$/.test(value)) return;
    if (name === 'name' && value && !/^[a-zA-Z\s.]*$/.test(value)) return;
    setForm((p) => ({ ...p, [name]: value }));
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
      setError('Failed to send message. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-[#f8fafc] overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[11px] font-bold uppercase tracking-[0.1em] mb-4">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Contact{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Us</span>
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed">
            Have questions about our courses or services? Send us a message and we'll respond within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">

          {/* Left — Info */}
          <div className="lg:col-span-5 space-y-4">
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex items-start gap-4 bg-white border border-slate-100 rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${info.bg} group-hover:scale-110 transition-transform duration-300`}>
                  {info.icon}
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{info.label}</p>
                  {info.href ? (
                    <a href={info.href} className="text-slate-800 font-semibold text-sm hover:text-blue-600 transition-colors">
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-slate-800 font-semibold text-sm">{info.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="relative h-44 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-slate-100 overflow-hidden shadow-inner">
              <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 200" fill="none">
                {[20,60,100,140,180].map(x => <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="#3b82f6" strokeWidth="0.5" />)}
                {[20,60,100,140,180].map(y => <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#3b82f6" strokeWidth="0.5" />)}
                <path d="M80 120 Q150 80 200 100 Q260 120 320 90" stroke="#3b82f6" strokeWidth="2" fill="none" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-9 h-9 bg-blue-600 rounded-full shadow-lg shadow-blue-400/50 flex items-center justify-center mb-2 animate-bounce" style={{ animationDuration: '2s' }}>
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <p className="text-blue-700 font-bold text-sm">AGT, Karad</p>
                <p className="text-slate-500 text-xs mt-0.5">Maharashtra, India</p>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="bg-white border border-slate-100 rounded-2xl shadow-md p-12 text-center h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mb-5 shadow-lg shadow-emerald-200">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-xs">
                  Thank you, <span className="font-bold text-blue-600">{form.name}</span>! We've received your message and will respond within 24 hours.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors text-sm"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-slate-100 rounded-2xl shadow-md overflow-hidden">
                <div className="px-7 py-5 bg-gradient-to-r from-blue-600 to-indigo-600">
                  <h3 className="text-white font-bold text-lg">Send Us a Message</h3>
                  <p className="text-blue-100 text-sm mt-0.5">We typically respond within 24 hours.</p>
                </div>

                <div className="p-7 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Full Name *</label>
                      <input name="name" type="text" value={form.name} onChange={update} required placeholder="Your name" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Phone Number</label>
                      <input name="phone" type="tel" maxLength="10" value={form.phone} onChange={update} placeholder="10-digit mobile number" className={inputClass} />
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
                      <option>Enquiry about Basic GIS Course</option>
                      <option>Enquiry about Advance Diploma</option>
                      <option>Mapping Service Request</option>
                      <option>Admission Process</option>
                      <option>Fee &amp; Payment</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Your Message *</label>
                    <textarea name="message" value={form.message} onChange={update} required rows="5"
                      placeholder="Write your message here..." className={inputClass + ' resize-none'} />
                  </div>

                  {error && (
                    <p className="text-red-600 text-xs font-semibold text-center bg-red-50 py-2.5 px-4 rounded-xl border border-red-100">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold text-sm hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:pointer-events-none"
                  >
                    {loading ? (
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    )}
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
