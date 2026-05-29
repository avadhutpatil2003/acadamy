import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png.png';

const links = {
  'Quick Links': [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Services', href: '#services' },
  ],
  'Our Courses': [
    { label: 'Basic GIS & Remote Sensing', href: '#basic-gis' },
    { label: 'Advance Diploma in GIS & RS', href: '#advance-gis' },
  ],
  'Services': [
    { label: 'Cadastral Maps (JPG)', href: '#services' },
    { label: 'Georeferenced Maps', href: '#services' },
    { label: 'Shapefile Maps', href: '#services' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 relative overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      {/* Subtle bg texture */}
      <div className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: 'radial-gradient(circle, #94a3b8 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      {/* Glow orbs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">

        {/* Main grid */}
        <div className="grid lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/60">

          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="bg-white p-2 rounded-xl shadow">
                <img src={logo} alt="AGT Logo" className="h-10 w-auto" />
              </div>
              <div>
                <span className="block font-extrabold text-white text-base leading-tight">Academy of</span>
                <span className="block font-extrabold text-white text-base leading-tight">Geospatial Technology</span>
                <span className="block text-blue-400 text-[10px] font-bold uppercase tracking-widest mt-1">Karad, Maharashtra</span>
              </div>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed mb-5 max-w-xs">
              Empowering professionals with advanced GIS, Remote Sensing, and cadastral mapping services. Explore your spatial knowledge with AGT.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-blue-900/30 border border-blue-800/40 rounded-full text-blue-300 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              "Explore Your Spatial Knowledge."
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section} className="lg:col-span-2">
              <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-5">{section}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-slate-500 hover:text-slate-300 text-sm font-medium transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-blue-500 transition-colors shrink-0" />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-slate-500 text-xs leading-relaxed">Karad, Satara District,<br />Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <a href="mailto:agt.tarale@gmail.com" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">agt.tarale@gmail.com</a>
              </li>
              <li className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <a href="tel:+919372222793" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">+91 93722 22793</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            &copy; {new Date().getFullYear()} Academy of Geospatial Technology, Karad. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">Terms of Use</a>
            <Link to="/admin" className="text-slate-600 hover:text-blue-500 text-xs font-semibold transition-colors flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Portal Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
