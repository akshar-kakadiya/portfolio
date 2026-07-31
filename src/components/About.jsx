export default function About() {
  return (
    <section id="about" className="py-12 md:py-16 bg-[#0B0F17] text-[#F9FAFB] relative border-b border-white/5">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="mb-8" data-aos="fade-up">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-0.5 w-10 bg-gradient-to-r from-[#EF4444] to-transparent"></span>
            <span className="font-mono text-xs font-bold tracking-widest text-[#EF4444] uppercase">
              Engineering Mindset
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            About Me
          </h2>
        </div>

        {/* Content Container */}
        <div
          className="glass-card rounded-2xl p-8 sm:p-12 space-y-6 text-slate-300 text-base sm:text-lg leading-relaxed relative overflow-hidden"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Subtle Accent Glow Corner */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#EF4444]/5 blur-3xl rounded-full pointer-events-none" />

          <p className="relative z-10">
            I don't believe software starts with code. It starts with a problem worth solving.
          </p>

          <p className="relative z-10">
            Technology changes. Frameworks come and go. What stays constant is the ability to understand a problem, question assumptions, and build something people can actually use. That's how I approach every project.
          </p>
          
          <p className="relative z-10">
            I'm Akshar Kakadiya, a Software Engineer and MCA student at PES University, Bengaluru. I enjoy building systems that solve practical problems, from ERP platforms to management applications, with a focus on clean architecture, reliability, and long-term maintainability.
          </p>
          <p className="relative z-10">
            For me, code isn't the goal. It's simply the tool that turns good thinking into useful software.
          </p>

          {/* Quick Highlight Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
              <span>Full-Stack Architecture</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
              <span>Role-Based Access Systems</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
              <span>MCA @ PES University</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
