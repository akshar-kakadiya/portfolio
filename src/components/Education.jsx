import { educationTimeline } from '../data/educationData';

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 bg-[#0B0F17] text-[#F9FAFB] border-b border-white/5 relative">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="mb-14" data-aos="fade-up">
          <div className="flex items-center gap-3 mb-2">
            <span className="h-0.5 w-8 bg-[#EF4444]"></span>
            <span className="font-mono text-xs font-bold tracking-widest text-[#EF4444] uppercase">
              ACADEMIC ROADMAP
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Education
          </h2>
        </div>

        {/* Clean Vertical Timeline */}
        <div className="relative pl-8 sm:pl-10 space-y-12">
          
          {/* Continuous Left Vertical Line */}
          <div className="absolute left-3 sm:left-3.5 top-3 bottom-3 w-0.5 bg-gradient-to-b from-[#EF4444] via-slate-700 to-emerald-500" />

          {educationTimeline.map((item) => (
            <div key={item.id} className="relative flex flex-col items-start group" data-aos="fade-up">
              
              {/* Timeline Node Icon */}
              <div className="absolute -left-8 sm:-left-10 top-0 flex items-center justify-center">
                {item.active ? (
                  <div className="relative flex items-center justify-center w-7 h-7 rounded-full border-2 border-[#EF4444] bg-[#0B0F17]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] animate-pulse" />
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 bg-[#0B0F17]">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Date Header */}
              <span className="font-mono text-xs sm:text-sm font-semibold text-[#EF4444] mb-1">
                {item.period}
              </span>

              {/* Degree Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 group-hover:text-[#EF4444] transition-colors">
                {item.degree}
              </h3>

              {/* Institution & Location */}
              <p className="text-sm font-semibold text-slate-400 mb-3">
                {item.institution} <span className="text-slate-500">• {item.location}</span>
              </p>

              {/* Summary Description */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4 max-w-2xl">
                {item.description}
              </p>

              {/* Status Badge & Modules */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-block font-mono text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded border ${
                    item.active
                      ? 'bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/30'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  }`}
                >
                  {item.badge}
                </span>

                {item.modules && item.modules.map((m) => (
                  <span key={m} className="font-mono text-xs text-slate-400 bg-[#111827] px-2.5 py-1 rounded border border-white/10">
                    {m}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
