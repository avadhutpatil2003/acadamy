import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Services from './service';
import Courses from './courses';
import About from './about';
import Contact from './contact';
import Footer from '../components/Footer';
import { ContactProvider } from '../context/ContactContext';
import ContactModal from '../components/ContactModal';

export default function Home() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div id="home" className="min-h-screen bg-[#f8fafc] font-sans text-slate-900 overflow-hidden relative">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        * { font-family: 'Inter', sans-serif; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-10px); }
        }
        @keyframes ping-slow {
          0%   { transform: scale(1);   opacity: 0.6; }
          80%  { transform: scale(2.2); opacity: 0; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes spin-slow {
          to { transform: rotate(360deg); }
        }
        @keyframes dash { to { stroke-dashoffset: -20; } }

        .anim-fade-up   { animation: fadeUp 0.7s cubic-bezier(.16,1,.3,1) forwards; opacity: 0; }
        .anim-fade-in   { animation: fadeIn 1s ease forwards; opacity: 0; }
        .anim-float     { animation: float 4s ease-in-out infinite; }
        .anim-ping-slow { animation: ping-slow 2.5s ease-out infinite; }
        .anim-dash      { animation: dash 3s linear infinite; }
        .anim-spin-slow { animation: spin-slow 20s linear infinite; }

        .d1 { animation-delay: 0.05s; }
        .d2 { animation-delay: 0.15s; }
        .d3 { animation-delay: 0.25s; }
        .d4 { animation-delay: 0.40s; }
        .d5 { animation-delay: 0.55s; }

        .hero-grid-bg {
          background-image: linear-gradient(rgba(203,213,225,0.35) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(203,213,225,0.35) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>

      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40" />
        <div className="absolute inset-0 hero-grid-bg opacity-60" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-blue-100/40 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-radial from-indigo-100/30 to-transparent rounded-full blur-3xl" />
      </div>

      <Navbar />

      {/* ─── HERO ─── */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-24 lg:pt-36 flex flex-col lg:flex-row items-center gap-20 min-h-[90vh]">

        {/* Left — Text */}
        <div className="flex-1 text-center lg:text-left">

          {/* Eyebrow badge */}
          <div className="anim-fade-up d1 inline-flex items-center gap-2 mb-7 px-4 py-2 rounded-full bg-white border border-blue-100 shadow-sm shadow-blue-100/60 text-blue-600 text-[11px] font-bold tracking-[0.12em] uppercase">
            <span className="relative flex h-2 w-2">
              <span className="anim-ping-slow absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            Explore Your Spatial Knowledge
          </div>

          <h1 className="anim-fade-up d2 text-[2.75rem] sm:text-[3.5rem] lg:text-[4rem] font-extrabold tracking-tight mb-6 leading-[1.08] text-slate-900">
            Academy of<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
              Geospatial Technology
            </span>
          </h1>

          <p className="anim-fade-up d3 text-base lg:text-lg text-slate-500 mb-10 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
            Professional GIS, Remote Sensing training &amp; high-precision cadastral mapping services. Karad, Maharashtra.
          </p>

          <div className="anim-fade-up d4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a href="#courses" className="group w-full sm:w-auto px-8 py-3.5 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 flex items-center justify-center gap-2.5">
              Explore Courses
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a href="#services" className="w-full sm:w-auto px-8 py-3.5 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold text-sm hover:border-blue-300 hover:text-blue-600 transition-all duration-200 shadow-sm hover:-translate-y-0.5 flex items-center justify-center gap-2">
              View Services
            </a>
          </div>

          {/* Micro trust row */}
          <div className="anim-fade-up d5 mt-10 flex items-center justify-center lg:justify-start gap-6">
            {[['200+', 'Students Trained'], ['8+', 'Years Active'], ['100%', 'Practical']].map(([v, l]) => (
              <div key={l} className="text-center">
                <p className="text-xl font-extrabold text-slate-800">{v}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Illustration Card */}
        <div className="anim-fade-in d4 flex-1 relative w-full max-w-md lg:max-w-none mx-auto">

          {/* Decorative ring */}
          <div className="absolute -inset-6 rounded-[3rem] border border-blue-100/60 anim-spin-slow" />

          {/* Main Card */}
          <div className="relative bg-white border border-slate-100 rounded-[2rem] p-7 shadow-2xl shadow-slate-200/60 hover:-translate-y-2 transition-transform duration-500 anim-float">

            {/* Card header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-slate-100" />
                <span className="w-3 h-3 rounded-full bg-slate-100" />
                <span className="w-3 h-3 rounded-full bg-slate-100" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 text-emerald-600 text-[10px] font-bold rounded-full uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live System
              </span>
            </div>

            {/* GIS visual area */}
            <div className="relative h-64 bg-slate-50 rounded-[1.5rem] border border-slate-100 overflow-hidden shadow-inner mb-6">
              {/* Grid */}
              <div className="absolute inset-0 opacity-50"
                style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,0.25) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,0.25) 1px,transparent 1px)', backgroundSize: '20px 20px' }} />

              {/* Radar sweep */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-44 h-44">
                  <div className="absolute inset-0 rounded-full border border-blue-200/60" />
                  <div className="absolute inset-4 rounded-full border border-blue-200/40" />
                  <div className="absolute inset-0 rounded-full border-t-2 border-blue-400/50" style={{ animation: 'spin-slow 4s linear infinite' }} />

                  {/* Center pin */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute -inset-5 rounded-full bg-blue-500/10 anim-ping-slow" />
                      <div className="w-8 h-8 rounded-full bg-blue-600 shadow-lg shadow-blue-500/40 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating marker cards */}
              <div className="absolute top-4 left-4 bg-white border border-slate-100 rounded-xl p-2.5 shadow-lg flex items-center gap-2">
                <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-800 leading-none">Cadastral</p>
                  <p className="text-[9px] text-slate-400 mt-0.5">7 layers active</p>
                </div>
              </div>

              <div className="absolute bottom-4 right-4 bg-white border border-slate-100 rounded-xl p-2.5 shadow-lg flex items-center gap-2">
                <div className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-800 leading-none">GIS Analysis</p>
                  <p className="text-[9px] text-slate-400 mt-0.5">Karad region</p>
                </div>
              </div>
            </div>

            {/* Bottom stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'GIS Training', sub: 'Courses Available', color: 'bg-blue-50 border-blue-100' },
                { label: 'Pro Mapping', sub: 'Services Available', color: 'bg-indigo-50 border-indigo-100' },
              ].map(({ label, sub, color }) => (
                <div key={label} className={`${color} border rounded-xl p-4`}>
                  <p className="text-sm font-extrabold text-slate-800">{label}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Page Sections */}
      <ContactProvider>
        <ContactModal />
        <About />
        <Services />
        <Courses />
        <Contact />
      </ContactProvider>

      <Footer />

      {/* Back to Top */}
      <button
        onClick={scrollTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 hover:bg-blue-700 hover:-translate-y-0.5 transition-all duration-200
          ${showTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'}`}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
