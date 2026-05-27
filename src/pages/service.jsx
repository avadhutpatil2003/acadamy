import React, { useState } from 'react';
import { useContact } from '../context/ContactContext';

const services = [
  {
    id: 1,
    title: 'Cadastral Maps',
    subtitle: 'JPG Format',
    price: '₹1',
    unit: '/ Hectare',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    iconBg: 'bg-blue-50 text-blue-600',
    priceColor: 'text-blue-600',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-100',
    btnColor: 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20',
    checkColor: 'text-blue-500',
    accentBar: 'from-blue-500 to-blue-600',
    badge: null,
    featured: false,
    features: [
      'High-resolution JPG export',
      'Clear cadastral boundaries',
      'Village & Survey numbers',
      'Fast turnaround time',
      'Print-ready format',
    ],
    description: 'Accurate cadastral map images in JPG format, ideal for quick reference, documentation, and printing.',
  },
  {
    id: 2,
    title: 'Georeferenced Maps',
    subtitle: 'Cadastral Maps',
    price: '₹2',
    unit: '/ Hectare',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    iconBg: 'bg-indigo-600 text-white',
    priceColor: 'text-white',
    badgeColor: 'bg-yellow-400 text-yellow-900',
    btnColor: 'bg-white text-indigo-700 hover:bg-slate-50',
    checkColor: 'text-yellow-300',
    accentBar: 'from-indigo-500 to-indigo-600',
    badge: 'Most Popular',
    featured: true,
    features: [
      'Real-world coordinate system',
      'Ready for GIS software import',
      'High precision spatial alignment',
      'Compatible with QGIS & ArcGIS',
      'WGS 84 / local projection support',
    ],
    description: 'Cadastral maps precisely aligned to real-world geographic coordinates. Ideal for GIS analysis and spatial integration.',
  },
  {
    id: 3,
    title: 'Shapefile Maps',
    subtitle: 'Vector Cadastral Data',
    price: '₹2.5',
    unit: '/ Hectare',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
          d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2-1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
      </svg>
    ),
    iconBg: 'bg-cyan-50 text-cyan-600',
    priceColor: 'text-cyan-600',
    badgeColor: 'bg-cyan-50 text-cyan-700 border-cyan-100',
    btnColor: 'bg-cyan-600 hover:bg-cyan-700 shadow-cyan-600/20',
    checkColor: 'text-cyan-500',
    accentBar: 'from-cyan-500 to-cyan-600',
    badge: 'Premium',
    featured: false,
    features: [
      'Fully editable vector format (.shp)',
      'Complete attribute tables included',
      'Multi-layer shapefile bundle',
      'Ready for spatial analysis',
      'Gut/Survey number attributes',
    ],
    description: 'Professional vector shapefiles of cadastral boundaries with full attribute data for advanced GIS workflows.',
  },
];

export default function Services() {
  const [hovered, setHovered] = useState(null);
  const { openModal } = useContact();

  const handleRequest = (service) => {
    openModal({
      subject: 'Mapping Service Request',
      message: `Hello,\n\nI am interested in your ${service.title} (${service.subtitle}) service at ${service.price} ${service.unit}.\n\nPlease provide more details about pricing, turnaround time, and availability.\n\nThank you.`,
    });
  };

  return (
    <section id="services" className="relative py-24 bg-[#f8fafc] overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-indigo-100/50 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-cyan-100/50 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[11px] font-bold uppercase tracking-[0.1em] mb-4">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Professional Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Mapping Services &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Pricing</span>
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed">
            High-quality, standardized cadastral mapping services at transparent per-hectare pricing. Choose the format that fits your workflow.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5 items-start">
          {services.map((service) => (
            <div
              key={service.id}
              id={service.id === 1 ? 'cadastral-maps' : service.id === 2 ? 'georeferenced-maps' : 'shapefile-maps'}
              onMouseEnter={() => setHovered(service.id)}
              onMouseLeave={() => setHovered(null)}
              className={`relative rounded-2xl border transition-all duration-300 flex flex-col
                ${service.featured
                  ? 'bg-gradient-to-b from-indigo-600 to-indigo-800 border-indigo-500 shadow-xl shadow-indigo-900/20 md:-translate-y-3 z-10'
                  : `bg-white border-slate-150 shadow-sm hover:shadow-md ${hovered === service.id ? '-translate-y-1' : ''}`
                }`}
            >
              {/* Badge */}
              {service.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className={`px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow ${service.badgeColor} ${service.featured ? '' : 'border'}`}>
                    {service.badge}
                  </span>
                </div>
              )}

              <div className="p-5 flex flex-col flex-1">
                {/* Icon + title row */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${service.iconBg} transition-transform duration-300 ${hovered === service.id ? 'scale-110' : ''}`}>
                    {service.icon}
                  </div>
                  <div>
                    <h3 className={`text-sm font-bold leading-tight ${service.featured ? 'text-white' : 'text-slate-900'}`}>
                      {service.title}
                    </h3>
                    <p className={`text-xs font-medium mt-0.5 ${service.featured ? 'text-indigo-200' : 'text-slate-400'}`}>
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className={`flex items-baseline gap-1 mb-4 pb-4 border-b ${service.featured ? 'border-indigo-500/60' : 'border-slate-100'}`}>
                  <span className={`text-3xl font-extrabold ${service.featured ? 'text-white' : service.priceColor}`}>
                    {service.price}
                  </span>
                  <span className={`text-xs font-semibold ${service.featured ? 'text-indigo-200' : 'text-slate-400'}`}>
                    {service.unit}
                  </span>
                </div>

                {/* Description */}
                <p className={`text-xs leading-relaxed mb-4 ${service.featured ? 'text-indigo-100' : 'text-slate-500'}`}>
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-5 flex-1">
                  {service.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <svg className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${service.featured ? 'text-yellow-300' : service.checkColor}`}
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={`text-xs font-medium ${service.featured ? 'text-indigo-100' : 'text-slate-600'}`}>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => handleRequest(service)}
                  className={`w-full py-2.5 rounded-xl font-semibold text-xs transition-all duration-200 shadow-sm hover:-translate-y-0.5
                    ${service.featured
                      ? `${service.btnColor} shadow-black/10`
                      : `text-white ${service.btnColor}`
                    }`}
                >
                  Request This Service
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-2.5 bg-white border border-slate-200 rounded-xl px-6 py-3.5 shadow-sm">
            <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <p className="text-slate-600 text-sm font-medium">
              All pricing is per hectare. Bulk discounts available for large area projects.{' '}
              <a href="#contact" className="text-indigo-600 font-semibold hover:underline">Contact us for a quote →</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
