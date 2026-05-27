import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png.png';

const courses = [
  {
    title: 'Basic GIS & Remote Sensing',
    duration: '3 Months',
    href: '/#basic-gis',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
          d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    color: 'text-blue-600 bg-blue-50',
  },
  {
    title: 'Advance Diploma in GIS & RS',
    duration: '6 Months',
    href: '/#advance-gis',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    color: 'text-indigo-600 bg-indigo-50',
  },
];

const servicesList = [
  {
    title: 'Cadastral Maps',
    subtitle: 'JPG Format',
    href: '/#cadastral-maps',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    color: 'text-blue-600 bg-blue-50',
  },
  {
    title: 'Georeferenced Maps',
    subtitle: 'Cadastral Maps',
    href: '/#georeferenced-maps',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'text-indigo-600 bg-indigo-50',
  },
  {
    title: 'Shapefile Maps',
    subtitle: 'Vector Cadastral Data',
    href: '/#shapefile-maps',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
          d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2-1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
      </svg>
    ),
    color: 'text-cyan-600 bg-cyan-50',
  },
];

export default function Navbar() {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef(null);
  const servicesCloseTimer = useRef(null);

  const handleDropdownEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setCoursesOpen(true);
  };

  const handleDropdownLeave = () => {
    closeTimer.current = setTimeout(() => setCoursesOpen(false), 150);
  };

  const handleServicesEnter = () => {
    if (servicesCloseTimer.current) clearTimeout(servicesCloseTimer.current);
    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    servicesCloseTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 w-full px-6 py-3 lg:px-12 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-slate-200/40 border-b border-slate-100' : 'bg-transparent'}`}>
      <div className="max-w-[90rem] mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-2xl shadow-lg shadow-blue-100/50 border border-slate-50">
            <img src={logo} alt="AGT Logo" className="h-10 w-auto" style={{ animation: 'pulse 3s infinite' }} />
          </div>
          <div className="hidden sm:block">
            <span className="font-bold text-xl text-slate-800 tracking-tight block leading-none">AGT</span>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mt-1">Karad</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-1 bg-white/70 backdrop-blur-md px-5 py-2.5 rounded-full border border-slate-100 shadow-sm">

          <a href="/#home" className="px-4 py-2 text-slate-600 hover:text-blue-600 font-semibold text-sm transition-colors rounded-full hover:bg-blue-50 whitespace-nowrap">
            Home
          </a>
          <a href="/#about" className="px-4 py-2 text-slate-600 hover:text-blue-600 font-semibold text-sm transition-colors rounded-full hover:bg-blue-50 whitespace-nowrap">
            About
          </a>
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={handleServicesEnter}
            onMouseLeave={handleServicesLeave}
          >
            <a
              href="/#services"
              className="flex items-center gap-1.5 px-4 py-2 text-slate-600 hover:text-blue-600 font-semibold text-sm transition-colors rounded-full hover:bg-blue-50 whitespace-nowrap"
            >
              Services
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </a>

            {/* Dropdown Panel */}
            <div
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
              className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 transition-all duration-300 origin-top ${
                servicesOpen ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
              }`}
            >
              {/* Arrow */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-slate-100 rotate-45 shadow-sm z-10"></div>

              <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200/80 border border-slate-100 overflow-hidden p-2 relative">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 pt-2 pb-1">
                  Our Services
                </p>
                {servicesList.map((service) => (
                  <a
                    key={service.title}
                    href={service.href}
                    onClick={() => setServicesOpen(false)}
                    className="flex items-start gap-3.5 px-3 py-3 rounded-xl hover:bg-slate-50 transition-colors group"
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${service.color} group-hover:scale-110 transition-transform`}>
                      {service.icon}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm leading-tight group-hover:text-blue-600 transition-colors">
                        {service.title}
                      </p>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">
                        {service.subtitle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Courses Dropdown */}
          <div
            className="relative"
            onMouseEnter={handleDropdownEnter}
            onMouseLeave={handleDropdownLeave}
          >
            <a
              href="/#courses"
              className="flex items-center gap-1.5 px-4 py-2 text-slate-600 hover:text-blue-600 font-semibold text-sm transition-colors rounded-full hover:bg-blue-50 whitespace-nowrap"
            >
              Courses
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${coursesOpen ? 'rotate-180' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </a>

            {/* Dropdown Panel */}
            <div
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
              className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 transition-all duration-300 origin-top ${
                coursesOpen ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
              }`}
            >
              {/* Arrow */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-slate-100 rotate-45 shadow-sm z-10"></div>

              <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200/80 border border-slate-100 overflow-hidden p-2 relative">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 pt-2 pb-1">
                  Our Programs
                </p>
                {courses.map((course) => (
                  <a
                    key={course.href}
                    href={course.href}
                    onClick={() => setCoursesOpen(false)}
                    className="flex items-start gap-3.5 px-3 py-3 rounded-xl hover:bg-slate-50 transition-colors group"
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${course.color} group-hover:scale-110 transition-transform`}>
                      {course.icon}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm leading-tight group-hover:text-blue-600 transition-colors">
                        {course.title}
                      </p>
                      <p className="text-xs text-slate-400 font-medium mt-0.5 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {course.duration}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>


          <a href="/#contact" className="px-4 py-2 text-slate-600 hover:text-blue-600 font-semibold text-sm transition-colors rounded-full hover:bg-blue-50 whitespace-nowrap">
            Contact Us
          </a>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Portal Login Button */}
          <Link to="/admin" className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-full font-bold text-sm hover:bg-blue-600 transition-all duration-300 shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5 whitespace-nowrap">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            Portal Login
          </Link>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-slate-600 hover:text-blue-600 p-2 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? 'max-h-[700px] opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
        }`}
      >
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-slate-100 shadow-2xl shadow-slate-200/50 px-4 py-4 flex flex-col gap-1 mx-1">
          <a href="/#home" onClick={() => setMobileOpen(false)} className="px-4 py-3 font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors text-sm">
            Home
          </a>
          <a href="/#about" onClick={() => setMobileOpen(false)} className="px-4 py-3 font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors text-sm">
            About
          </a>

          {/* Mobile Services Accordion */}
          <div>
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full flex items-center justify-between px-4 py-3 font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors text-sm"
            >
              Services
              <svg className={`w-4 h-4 transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen ? 'max-h-60' : 'max-h-0'}`}>
              <div className="pl-4 flex flex-col gap-1 pb-2">
                {servicesList.map((service) => (
                  <a
                    key={service.title}
                    href={service.href}
                    onClick={() => { setMobileOpen(false); setMobileServicesOpen(false); }}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${service.color}`}>
                      {service.icon}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm leading-tight">{service.title}</p>
                      <p className="text-xs text-slate-400 font-medium">{service.subtitle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Courses Accordion */}
          <div>
            <button
              onClick={() => setMobileCoursesOpen(!mobileCoursesOpen)}
              className="w-full flex items-center justify-between px-4 py-3 font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors text-sm"
            >
              Courses
              <svg className={`w-4 h-4 transition-transform duration-300 ${mobileCoursesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${mobileCoursesOpen ? 'max-h-60' : 'max-h-0'}`}>
              <div className="pl-4 flex flex-col gap-1 pb-2">
                {courses.map((course) => (
                  <a
                    key={course.href}
                    href={course.href}
                    onClick={() => { setMobileOpen(false); setMobileCoursesOpen(false); }}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${course.color}`}>
                      {course.icon}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm leading-tight">{course.title}</p>
                      <p className="text-xs text-slate-400 font-medium">{course.duration}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>


          <a href="/#contact" onClick={() => setMobileOpen(false)} className="px-4 py-3 font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors text-sm">
            Contact Us
          </a>
          <div className="pt-2 border-t border-slate-100 mt-1">
            <Link to="/admin" onClick={() => setMobileOpen(false)} className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              Portal Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
