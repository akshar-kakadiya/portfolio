import resumePdf from '../assets/Ak_resume-3.pdf';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#0B0F17] text-white pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden flex items-center min-h-[75vh]"
    >
      {/* Ambient Crimson Radial Glows */}
      <div className="ambient-glow glow-top-left" />
      <div className="ambient-glow glow-top-right" />

      {/* Subtle Tech Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 w-full relative z-10 text-center flex flex-col items-center">
        
        {/* Status Pill */}
        <div
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#111827] border border-white/10 text-xs font-mono text-slate-300 mb-6 shadow-lg"
          data-aos="fade-down"
        >
          <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
          <span>Available for SDE-1 & Full Stack Roles</span>
        </div>

        {/* Greeting Subheading */}
        <span className="text-xl sm:text-2xl font-medium text-slate-300 mb-2 block" data-aos="fade-up">
          Hi, I'm
        </span>
        
        {/* Single Unified H1 Header for SEO & Clean Typography */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.15]" data-aos="fade-up" data-aos-delay="100">
          <span className="bg-gradient-to-r from-[#EF4444] via-[#F87171] to-[#DC2626] bg-clip-text text-transparent block mb-1">
            Akshar Kakadiya.
          </span>
          <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent block">
            Full-Stack Developer
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed mb-8" data-aos="fade-up" data-aos-delay="150">
          I build full-stack web and mobile applications using PHP, MySQL, JavaScript, and Firebase — currently completing an MCA at PES University.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10" data-aos="fade-up" data-aos-delay="200">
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
            href={resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            download="Akshar_Kakadiya_Resume.pdf"
            className="px-7 py-3.5 rounded-xl bg-[#111827]/80 backdrop-blur-md border border-[#EF4444]/40 text-white font-bold text-sm sm:text-base hover:bg-[#EF4444]/10 hover:border-[#EF4444] hover:scale-105 active:scale-95 transition-all duration-200 inline-flex items-center gap-2"
          >
            <svg className="w-4 h-4 text-[#EF4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download Resume</span>
          </a>

          <a
            href="#contact"
            className="px-7 py-3.5 rounded-xl bg-[#111827]/80 backdrop-blur-md border border-white/15 text-slate-300 font-bold text-sm sm:text-base hover:bg-white/10 hover:text-white hover:scale-105 active:scale-95 transition-all duration-200 inline-flex items-center gap-2"
          >
            <span>Contact Me</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        {/* Tech Badges Row */}
        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 w-full max-w-xl" data-aos="fade-up" data-aos-delay="250">
          <span className="text-slate-500 uppercase tracking-wider">Stack:</span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['PHP', 'MySQL', 'JavaScript', 'Firebase', 'Flutter'].map((tech) => (
              <span key={tech} className="px-2.5 py-1 rounded bg-[#111827] border border-white/10 text-slate-300">
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
