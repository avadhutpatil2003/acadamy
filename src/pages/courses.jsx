import React, { useState } from 'react';
import { useContact } from '../context/ContactContext';
import basicSyllabus from '../assets/Basic GIS & Remote Sensing.pdf';
import advanceSyllabus from '../assets/Advance Diploma in GIS & Remote Sensing.pdf';

const courses = [
  {
    id: 'basic',
    tag: 'Beginner Friendly',
    tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    title: 'Basic GIS & Remote Sensing',
    duration: '3 Months',
    mode: 'Offline / Online',
    seats: '20 Seats',
    accentFrom: 'from-blue-600',
    accentTo: 'to-cyan-500',
    accentBorder: 'border-blue-100',
    accentText: 'text-blue-600',
    accentBg: 'bg-blue-50',
    syllabus: basicSyllabus,
    modules: [
      'Introduction to GIS & Remote Sensing',
      'Map Projections & Coordinate Systems',
      'Digitization & Georeferencing',
      'QGIS / ArcGIS Basics',
      'Image Classification Techniques',
      'Practical Field Projects',
    ],
    graphic: (
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="180" height="180" rx="16" fill="#eff6ff" />
        {[40,70,100,130,160].map(x => <line key={`v${x}`} x1={x} y1="10" x2={x} y2="190" stroke="#bfdbfe" strokeWidth="0.8" />)}
        {[40,70,100,130,160].map(y => <line key={`h${y}`} x1="10" y1={y} x2="190" y2={y} stroke="#bfdbfe" strokeWidth="0.8" />)}
        <polygon points="40,80 80,60 130,75 120,120 70,130 45,105" fill="#93c5fd" fillOpacity="0.6" stroke="#3b82f6" strokeWidth="1.5" />
        <polygon points="130,75 160,65 175,100 150,125 120,120" fill="#67e8f9" fillOpacity="0.6" stroke="#06b6d4" strokeWidth="1.5" />
        <path d="M100 40 Q120 70 100 100 Q80 130 100 160" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" fill="none" strokeDasharray="5 3" />
        <circle cx="90" cy="90" r="7" fill="#1d4ed8" />
        <circle cx="90" cy="90" r="3" fill="white" />
        <circle cx="90" cy="90" r="14" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />
        <g transform="translate(165,28)">
          <circle r="12" fill="white" stroke="#bfdbfe" strokeWidth="1.5" />
          <text x="0" y="-4" textAnchor="middle" fontSize="6" fill="#1d4ed8" fontWeight="bold">N</text>
          <line x1="0" y1="-10" x2="0" y2="10" stroke="#1d4ed8" strokeWidth="1.2" />
          <line x1="-10" y1="0" x2="10" y2="0" stroke="#94a3b8" strokeWidth="1" />
        </g>
        <rect x="15" y="155" width="70" height="32" rx="6" fill="white" stroke="#bfdbfe" strokeWidth="1" />
        <rect x="20" y="162" width="8" height="6" fill="#93c5fd" rx="1" />
        <text x="32" y="168" fontSize="5.5" fill="#475569">Cadastral</text>
        <rect x="20" y="172" width="8" height="6" fill="#67e8f9" rx="1" />
        <text x="32" y="178" fontSize="5.5" fill="#475569">Water Body</text>
      </svg>
    ),
  },
  {
    id: 'advance',
    tag: 'Diploma Program',
    tagColor: 'bg-purple-50 text-purple-700 border-purple-100',
    title: 'Advance Diploma in GIS & Remote Sensing',
    duration: '6 Months',
    mode: 'Offline / Online',
    seats: '15 Seats',
    accentFrom: 'from-indigo-600',
    accentTo: 'to-purple-500',
    accentBorder: 'border-indigo-100',
    accentText: 'text-indigo-600',
    accentBg: 'bg-indigo-50',
    syllabus: advanceSyllabus,
    modules: [
      'Advanced Spatial Analysis & Modeling',
      'Satellite Image Processing',
      'Remote Sensing Applications',
      'Python / R for Geospatial Analysis',
      'Web GIS & Online Mapping',
      'Drone Mapping & Photogrammetry',
      'Project Thesis & Certification',
    ],
    graphic: (
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="180" height="180" rx="16" fill="#f5f3ff" />
        <ellipse cx="100" cy="100" rx="78" ry="35" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="5 3" />
        <ellipse cx="100" cy="100" rx="55" ry="22" stroke="#ddd6fe" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="34" fill="#6366f1" fillOpacity="0.15" stroke="#6366f1" strokeWidth="1.5" />
        <ellipse cx="95" cy="96" rx="10" ry="7" fill="#818cf8" fillOpacity="0.5" />
        <ellipse cx="112" cy="104" rx="7" ry="5" fill="#818cf8" fillOpacity="0.4" />
        <g transform="translate(170, 78)">
          <rect x="-10" y="-5" width="20" height="10" rx="3" fill="#4f46e5" />
          <rect x="-18" y="-2" width="8" height="4" fill="#a5b4fc" rx="1" />
          <rect x="10" y="-2" width="8" height="4" fill="#a5b4fc" rx="1" />
          <circle cx="0" cy="0" r="3" fill="white" />
        </g>
        <line x1="165" y1="82" x2="115" y2="95" stroke="#6366f1" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
        <rect x="30" y="160" width="140" height="22" rx="6" fill="white" stroke="#ddd6fe" strokeWidth="1" />
        {[0,1,2,3,4,5,6].map(i => (
          <rect key={i} x={36 + i * 19} y={165 + (i%3===0?2:i%3===1?6:0)} width="12"
            height={i%3===0?10:i%3===1?6:12} rx="3"
            fill={['#6366f1','#818cf8','#4f46e5','#7c3aed','#a78bfa','#6366f1','#818cf8'][i]} />
        ))}
      </svg>
    ),
  },
];

const highlights = [
  {
    title: 'Certified Training',
    desc: 'Recognized certificate upon successful completion of the program.',
    bg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: 'Hands-on Practice',
    desc: 'Live projects with real-world geospatial datasets and field exercises.',
    bg: 'bg-blue-50 text-blue-600 border-blue-100',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    title: 'Industry Mentors',
    desc: 'Learn directly from working GIS professionals and domain experts.',
    bg: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function Courses() {
  const [active, setActive] = useState(null);
  const { openModal } = useContact();

  const handleEnroll = (course) => {
    openModal({
      subject: course.id === 'basic' ? 'Enquiry about Basic GIS Course' : 'Enquiry about Advance Diploma',
      message: `Hello,\n\nI am interested in enrolling for the "${course.title}" program (${course.duration}, ${course.mode}).\n\nPlease share details about the admission process, batch schedule, and fee structure.\n\nThank you.`,
    });
  };

  return (
    <section id="courses" className="relative py-24 bg-white overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[11px] font-bold uppercase tracking-[0.1em] mb-4">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Education &amp; Training
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Specialized Courses</span>
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed">
            Industry-aligned GIS and Remote Sensing training programs designed to take you from fundamentals to advanced expertise.
          </p>
        </div>

        {/* Course Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {courses.map((course) => (
            <div
              key={course.id}
              id={course.id === 'basic' ? 'basic-gis' : 'advance-gis'}
              onMouseEnter={() => setActive(course.id)}
              onMouseLeave={() => setActive(null)}
              className={`group relative bg-white rounded-2xl border-2 overflow-hidden transition-all duration-300
                ${active === course.id
                  ? `shadow-xl -translate-y-1 border-transparent`
                  : `shadow-sm ${course.accentBorder} hover:border-transparent`}`}
            >
              {/* Top accent bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${course.accentFrom} ${course.accentTo}`} />

              {/* Hover bg tint */}
              <div className={`absolute inset-0 bg-gradient-to-br ${course.accentBg} opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none`} />

              <div className="relative z-10 p-6">

                {/* Top row */}
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${course.tagColor}`}>
                    {course.tag}
                  </span>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {course.seats}
                    </div>
                  </div>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 mb-5 leading-snug">
                  {course.title}
                </h3>

                {/* 2-col: graphic + modules */}
                <div className="grid md:grid-cols-2 gap-5 items-start">

                  {/* SVG */}
                  <div className={`relative rounded-xl overflow-hidden aspect-square bg-gradient-to-br ${course.accentBg} border border-slate-100 shadow-inner p-1 transition-transform duration-300 ${active === course.id ? 'scale-[1.02]' : ''}`}>
                    {course.graphic}
                    <div className="absolute bottom-2 left-2 right-2 bg-white/80 backdrop-blur rounded-lg px-2 py-1.5 flex items-center gap-1.5 border border-white shadow-sm">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${course.accentFrom} ${course.accentTo}`} />
                      <span className="text-[10px] font-bold text-slate-700 truncate">{course.title}</span>
                    </div>
                  </div>

                  {/* Modules */}
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
                      What You'll Learn
                    </p>
                    <ul className="space-y-2">
                      {course.modules.map((mod, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <div className={`w-4 h-4 rounded-md bg-gradient-to-br ${course.accentFrom} ${course.accentTo} flex items-center justify-center shrink-0 mt-0.5`}>
                            <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-xs text-slate-600 font-medium leading-snug">{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Row */}
                <div className="mt-5 flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => handleEnroll(course)}
                    className={`w-full sm:w-auto flex-1 py-2.5 px-5 rounded-xl text-white font-semibold text-sm transition-all duration-200 bg-gradient-to-r ${course.accentFrom} ${course.accentTo} shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2`}
                  >
                    Enroll Now
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                  <a
                    href={course.syllabus}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto text-center px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:border-slate-300 hover:bg-slate-50 transition-all duration-200 text-xs"
                  >
                    Download Syllabus
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Highlights */}
        <div className="grid sm:grid-cols-3 gap-5">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group flex items-start gap-4 bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${item.bg} group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <div>
                <p className="font-semibold text-slate-800 mb-1 text-sm">{item.title}</p>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
