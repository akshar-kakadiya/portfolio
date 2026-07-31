export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#0B0F17] text-white pt-32 pb-24 md:pt-40 md:pb-36 overflow-hidden flex items-center min-h-[88vh]"
    >
      {/* Ambient Crimson Radial Glows */}
      <div className="ambient-glow glow-top-left" />
      <div className="ambient-glow glow-top-right" />

      {/* Subtle Tech Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Greeting, Role, Description, CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left" data-aos="fade-right" data-aos-duration="800">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111827] border border-white/10 text-xs font-mono text-slate-300 w-fit mb-6 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
              <span>Available for SDE-1 & Full Stack Roles</span>
            </div>

            <span className="text-xl sm:text-2xl font-medium text-slate-300 mb-2">
              Hi, I'm a
            </span>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
              <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent block">
                Full-Stack
              </span>
              <span className="bg-gradient-to-r from-[#EF4444] via-[#F87171] to-[#DC2626] bg-clip-text text-transparent block">
                Developer.
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed mb-8">
              I build full-stack web and mobile applications using PHP, MySQL, JavaScript, and Firebase — currently completing an MCA at PES University.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#EF4444] to-[#DC2626] text-white font-bold text-sm sm:text-base hover:brightness-110 hover:shadow-xl hover:shadow-[#EF4444]/30 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg border border-white/20 inline-flex items-center gap-2 group"
              >
                <span>View My Work</span>
                <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>

              <a
                href="#contact"
                className="px-7 py-3.5 rounded-xl bg-[#111827]/80 backdrop-blur-md border border-white/15 text-white font-bold text-sm sm:text-base hover:bg-white/10 hover:border-white/30 hover:scale-105 active:scale-95 transition-all duration-200 inline-flex items-center gap-2"
              >
                <span>Contact Me</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

            {/* Tech Badges Row */}
            <div className="mt-10 pt-6 border-t border-white/10 flex items-center gap-4 text-xs font-mono text-slate-400">
              <span className="text-slate-500 uppercase tracking-wider">Stack:</span>
              <div className="flex flex-wrap gap-2">
                {['PHP', 'MySQL', 'JavaScript', 'Firebase', 'Flutter'].map((tech) => (
                  <span key={tech} className="px-2.5 py-1 rounded bg-[#111827] border border-white/10 text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Illustrated Avatar Placeholder */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end" data-aos="fade-left" data-aos-duration="800" data-aos-delay="200">
            {/* TODO: replace with custom illustrated avatar asset — commission or generate one matching this hero's proportions */}
            <div className="glass-card w-full max-w-md aspect-square rounded-3xl border-2 border-dashed border-[#EF4444]/40 bg-[#111827]/60 backdrop-blur-xl p-8 flex flex-col items-center justify-center text-center shadow-2xl relative group hover:border-[#EF4444]/70 transition-all duration-300">
              
              {/* Radial Accent Glow Behind Avatar */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#EF4444]/10 to-transparent rounded-3xl pointer-events-none" />

              {/* Vector Character Graphic Circle */}
              <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br from-[#EF4444]/20 to-[#111827] border-2 border-[#EF4444]/30 flex items-center justify-center mb-6 relative overflow-hidden shadow-inner group-hover:scale-105 transition-transform duration-300">
                <svg className="w-24 h-24 text-[#EF4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14c4.418 0 8 1.79 8 4v2H4v-2c0-2.21 3.582-4 8-4z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11a4 4 0 100-8 4 4 0 000 8z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 19h16M9 13a5 5 0 016 0" />
                </svg>
                {/* Headphones Arc Decorator */}
                <div className="absolute top-4 inset-x-0 flex justify-center pointer-events-none">
                  <div className="w-16 h-8 border-t-2 border-x-2 border-[#EF4444]/60 rounded-t-full" />
                </div>
              </div>

              <div className="space-y-1.5 relative z-10">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#EF4444] bg-[#EF4444]/10 px-3 py-1 rounded-full border border-[#EF4444]/30 inline-block mb-1">
                  Avatar Asset Slot
                </span>
                <h3 className="text-base font-bold text-white">
                  Illustrated Avatar Placeholder
                </h3>
                <p className="text-xs text-slate-400 font-mono max-w-xs leading-relaxed">
                  Proportioned for custom digital character with headphones leaning on laptop.
                </p>
              </div>

              {/* Glass Corner Bracket Ornaments */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#EF4444]/60" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#EF4444]/60" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#EF4444]/60" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#EF4444]/60" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
