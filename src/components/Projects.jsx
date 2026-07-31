export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-[#0B0F17] text-[#F9FAFB] border-b border-white/5 relative">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="mb-16" data-aos="fade-up">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-0.5 w-10 bg-gradient-to-r from-[#EF4444] to-transparent"></span>
            <span className="font-mono text-xs font-bold tracking-widest text-[#EF4444] uppercase">
              Selected Systems
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Projects
          </h2>
        </div>

        <div className="space-y-16">

          {/* Project 1: Chhatralay ERP */}
          <div
            className="glass-card rounded-2xl overflow-hidden shadow-2xl relative border border-white/10"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              
              {/* Left Details Column */}
              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {['Flutter', 'Firebase', 'Dart', 'Firestore'].map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs font-semibold px-3 py-1 rounded-lg bg-[#111827] text-slate-300 border border-white/15"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                    Chhatralay ERP
                  </h3>

                  <p className="text-slate-300 text-base sm:text-lg mb-6 leading-relaxed">
                    A Flutter and Firebase-based attendance and access system supporting real-time, role-based data across student, staff, and administrator roles.
                  </p>

                  {/* Problem & Solution Box */}
                  <div className="space-y-4 text-sm text-slate-300 mb-6 bg-[#0B0F17]/80 p-5 rounded-xl border border-white/10">
                    <div>
                      <span className="font-bold text-white block mb-1">Problem:</span>
                      <p className="text-slate-400 leading-normal">
                        Manual, role-siloed processes (attendance, records, access) are slow and error-prone, and give administrators no real-time visibility.
                      </p>
                    </div>
                    <div>
                      <span className="font-bold text-white block mb-1">Solution:</span>
                      <p className="text-slate-400 leading-normal">
                        A role-based system where students, staff, and admins interact with the same real-time data layer, each restricted to appropriate permissions and views.
                      </p>
                    </div>
                    <div>
                      <span className="font-bold text-[#EF4444] block mb-1 font-mono text-xs uppercase tracking-wider">
                        Architecture:
                      </span>
                      <div className="font-mono text-xs text-slate-200 bg-[#111827] p-2.5 rounded-lg border border-white/10 mt-1">
                        Flutter Client → Firebase Auth → Firestore (Real-Time) → Role-Scoped Access Rules
                      </div>
                    </div>
                  </div>

                  {/* Challenges & Trade-offs */}
                  <div className="space-y-3 text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                    <p>
                      <strong className="text-slate-200">Engineering Challenge:</strong> Structuring data to support real-time sync across three roles without redundant reads; enforcing access control server-side rather than relying on client-side checks alone.
                    </p>
                    <p>
                      <strong className="text-slate-200">Trade-off:</strong> Chose a real-time backend (Firebase) over a request-based polling model to support live cross-role visibility, accepting the added complexity of managing real-time listeners.
                    </p>
                  </div>

                </div>

                {/* Footer Links */}
                <div className="flex flex-wrap items-center gap-6 pt-5 border-t border-white/10">
                  <a
                    href="https://github.com/akshar-kakadiya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#EF4444] transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.93 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.8c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.59.67.5A10.02 10.02 0 0022 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                    <span>View GitHub Repository</span>
                  </a>

                  <span className="font-mono text-xs text-slate-400 bg-white/5 px-3 py-1 rounded border border-white/10">
                    Live Demo Placeholder
                  </span>
                </div>

              </div>

              {/* Right Screenshot Placeholder Column */}
              <div className="lg:col-span-5 bg-[#0B0F17]/90 p-8 flex items-center justify-center border-t lg:border-t-0 lg:border-l border-white/10 min-h-[300px]">
                {/* TODO: replace with Chhatralay ERP screenshot */}
                <div className="w-full h-full min-h-[260px] rounded-xl border-2 border-dashed border-[#EF4444]/30 bg-[#111827]/80 p-6 flex flex-col items-center justify-center text-center group hover:border-[#EF4444]/60 transition-colors">
                  <div className="w-14 h-14 rounded-2xl bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/20 flex items-center justify-center mb-4 shadow-lg">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#EF4444] mb-1">
                    Screenshot Placeholder
                  </span>
                  <p className="text-xs text-slate-300 font-medium">
                    Chhatralay ERP Dashboard
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono mt-1">
                    Real-time role management & attendance overview
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Project 2: Hostel Management System */}
          <div
            className="glass-card rounded-2xl overflow-hidden shadow-2xl relative border border-white/10"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              
              {/* Left Details Column */}
              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {['PHP', 'MySQL', 'JavaScript'].map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs font-semibold px-3 py-1 rounded-lg bg-[#111827] text-slate-300 border border-white/15"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                    Hostel Management System
                  </h3>

                  <p className="text-slate-300 text-base sm:text-lg mb-6 leading-relaxed">
                    Relational web application for managing room allocation, occupancy tracking, and student mapping.
                  </p>

                  {/* Problem & Solution Box */}
                  <div className="space-y-4 text-sm text-slate-300 mb-6 bg-[#0B0F17]/80 p-5 rounded-xl border border-white/10">
                    <div>
                      <span className="font-bold text-white block mb-1">Problem:</span>
                      <p className="text-slate-400 leading-normal">
                        Manual room allocation and occupancy tracking is error-prone and leads to double-booking and inaccurate vacancy data.
                      </p>
                    </div>
                    <div>
                      <span className="font-bold text-white block mb-1">Solution:</span>
                      <p className="text-slate-400 leading-normal">
                        A PHP/MySQL system that manages room inventory, student check-in/check-out, and automated vacancy calculation.
                      </p>
                    </div>
                  </div>

                  {/* Challenges & Trade-offs */}
                  <div className="space-y-3 text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                    <p>
                      <strong className="text-slate-200">Engineering Challenge:</strong> Preventing double-booking under concurrent room allocation requests; keeping vacancy calculations accurate as occupancy changes in real time.
                    </p>
                    <p>
                      <strong className="text-slate-200">Trade-off:</strong> Focused on database normalization and efficient query handling; capacity logic blocks allocation when rooms are full and surfaces available rooms first, prioritizing correctness over allowing manual overrides.
                    </p>
                  </div>

                </div>

                {/* Footer Links */}
                <div className="flex items-center gap-6 pt-5 border-t border-white/10">
                  <a
                    href="https://github.com/akshar-kakadiya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#EF4444] transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.93 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.8c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.59.67.5A10.02 10.02 0 0022 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                    <span>View GitHub Repository</span>
                  </a>
                </div>

              </div>

              {/* Right Screenshot Placeholder Column */}
              <div className="lg:col-span-5 bg-[#0B0F17]/90 p-8 flex items-center justify-center border-t lg:border-t-0 lg:border-l border-white/10 min-h-[300px]">
                {/* TODO: replace with Hostel Management System screenshot */}
                <div className="w-full h-full min-h-[260px] rounded-xl border-2 border-dashed border-[#EF4444]/30 bg-[#111827]/80 p-6 flex flex-col items-center justify-center text-center group hover:border-[#EF4444]/60 transition-colors">
                  <div className="w-14 h-14 rounded-2xl bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/20 flex items-center justify-center mb-4 shadow-lg">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m3 0h1m-1-4h.01M9 16h.01M9 12h.01M9 8h.01M15 16h.01M15 12h.01M15 8h.01" />
                    </svg>
                  </div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#EF4444] mb-1">
                    Screenshot Placeholder
                  </span>
                  <p className="text-xs text-slate-300 font-medium">
                    Hostel Management System Interface
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono mt-1">
                    Relational MySQL room vacancy mapping
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
