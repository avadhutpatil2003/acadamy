import React, { useState } from 'react';
import logo from '../assets/logo.png.png';

const stats = [
  {
    value: '200+',
    label: 'Students Trained',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6.5M12 20.5L7 18v-4m10 0v4l-5 2.5" />
      </svg>
    ),
    bg: 'bg-blue-50',
    color: 'text-blue-600',
    border: 'border-blue-100',
  },
  {
    value: '8+',
    label: 'Years of Excellence',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    bg: 'bg-indigo-50',
    color: 'text-indigo-600',
    border: 'border-indigo-100',
  },
  {
    value: '100%',
    label: 'Practical Training',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    bg: 'bg-cyan-50',
    color: 'text-cyan-600',
    border: 'border-cyan-100',
  },
];

const tabs = [
  { id: 'story', label: 'Our Story' },
  { id: 'mission', label: 'Mission' },
  { id: 'vision', label: 'Vision' },
];

export default function About() {
  const [activeTab, setActiveTab] = useState('story');

  return (
    <section id="about" className="relative py-24 bg-white overflow-hidden">

      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-50 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[11px] font-bold uppercase tracking-[0.1em] mb-4">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Who We{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Are</span>
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed">
            The Academy of Geospatial Technology, Karad — shaping the next generation of GIS &amp; Remote Sensing professionals.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-14 items-start mb-20">

          {/* Left — Identity card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 shadow-xl shadow-blue-900/15 relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.07] rounded-2xl"
                style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '18px 18px' }} />

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="bg-white rounded-xl p-3.5 mb-5 shadow-lg">
                  <img src={logo} alt="AGT Logo" className="h-20 w-auto" />
                </div>
                <h3 className="text-white font-extrabold text-xl mb-1.5 leading-tight">
                  Academy of Geospatial Technology
                </h3>
                <p className="text-blue-200 font-semibold text-sm mb-5">Karad, Maharashtra</p>
                <p className="text-blue-100/90 text-sm leading-relaxed italic border-t border-white/10 pt-4 w-full text-center">
                  "Explore Your Spatial Knowledge."
                </p>
              </div>

              {/* Chips */}
              <div className="absolute -top-3 -right-3 bg-white rounded-xl px-3.5 py-2 shadow-lg border border-slate-50">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Est.</p>
                <p className="text-lg font-black text-blue-600 leading-none">2022</p>
              </div>
              <div className="absolute -bottom-3 -left-3 bg-white rounded-xl px-3.5 py-2 shadow-lg border border-slate-50">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Location</p>
                <p className="text-sm font-black text-slate-800">📍 Karad</p>
              </div>
            </div>
          </div>

          {/* Right — Tabs */}
          <div>
            {/* Tab switcher */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-xl mb-7">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all duration-200
                    ${activeTab === tab.id
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="min-h-[220px]">
              {activeTab === 'story' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-900">Built with a Passion for Spatial Science</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Founded in Karad, Maharashtra, the Academy of Geospatial Technology (AGT) was established to make professional GIS and Remote Sensing education accessible to students, surveyors, engineers, and government professionals across the region.
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    What started as a small training center has grown into a trusted institution offering certified courses and high-precision mapping services to clients across Maharashtra.
                  </p>
                  <div className="flex items-center gap-2.5 pt-1">
                    <div className="h-0.5 w-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full" />
                    <span className="text-blue-600 font-semibold text-xs">Established 2022, Karad</span>
                  </div>
                </div>
              )}
              {activeTab === 'mission' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    To provide affordable, high-quality, industry-relevant GIS and Remote Sensing training while delivering accurate geospatial services that empower government agencies, surveyors, and private organizations.
                  </p>
                  <ul className="space-y-2.5 pt-1">
                    {[
                      'Democratize GIS education across rural &amp; semi-urban Maharashtra',
                      'Bridge the gap between academic knowledge and field expertise',
                      'Deliver precision mapping services at transparent pricing',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-md bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-slate-600 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: item }} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {activeTab === 'vision' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    To become the leading GIS and Remote Sensing training and services institution in Western Maharashtra, recognized for academic rigor, innovation, and real-world impact.
                  </p>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100 mt-2">
                    <p className="text-blue-800 font-semibold text-sm leading-relaxed italic">
                      "A future where every spatial challenge is solved with precision, intelligence, and the power of geospatial technology."
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group bg-white border border-slate-100 rounded-2xl p-7 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden relative"
            >
              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <div className={`w-11 h-11 mx-auto mb-4 rounded-xl flex items-center justify-center border ${stat.bg} ${stat.color} ${stat.border} group-hover:scale-110 transition-transform duration-300`}>
                {stat.icon}
              </div>
              <p className={`text-4xl font-extrabold mb-1 ${stat.color}`}>{stat.value}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
