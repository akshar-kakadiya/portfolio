export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#0B0F17] text-[#F9FAFB] relative border-b border-white/5">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="mb-14" data-aos="fade-up">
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
            I build software end-to-end — from database design through backend logic to a working interface. I completed my BCA before starting my MCA at PES University, where I've focused on deepening my understanding of full-stack systems: backend development with PHP and MySQL, frontend work with JavaScript, HTML, and CSS, and Firebase for applications needing real-time data and authentication.
          </p>

          <p className="relative z-10">
            My current project, Chhatralay ERP, involves designing role-based access, authentication, and real-time data across student, staff, and admin roles. I also completed an SEO internship, working with technical SEO, keyword research, and site performance — experience that shaped how I think about software that needs to be usable and discoverable, not just functional.
          </p>

          <p className="relative z-10">
            I use modern engineering tools, including AI-assisted development, to work efficiently — but I stay responsible for the architecture, debugging, and the quality of what ships.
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
              <span>MCA Candidate @ PES Univ</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
