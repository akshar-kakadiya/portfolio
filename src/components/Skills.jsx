export default function Skills() {
  const coreSkills = [
    'PHP',
    'MySQL',
    'JavaScript',
    'HTML/CSS',
    'Firebase',
    'Git',
    'REST APIs',
    'SQL',
    'OOP',
    'Data Structures',
  ];

  const secondarySkills = ['Flutter', 'Dart', 'Java', 'Python'];

  return (
    <section id="skills" className="py-24 md:py-32 bg-[#0B0F17] text-[#F9FAFB] border-b border-white/5 relative">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="mb-14" data-aos="fade-up">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-0.5 w-10 bg-gradient-to-r from-[#EF4444] to-transparent"></span>
            <span className="font-mono text-xs font-bold tracking-widest text-[#EF4444] uppercase">
              Technical Stack
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Skills & Stack
          </h2>
        </div>

        {/* Grouped Skills Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Core Skills Group */}
          <div
            className="lg:col-span-7 glass-card rounded-2xl p-8 sm:p-10 relative overflow-hidden"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
              <h3 className="text-xl font-bold text-white flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#EF4444] shadow-md shadow-[#EF4444]/50"></span>
                Core Production Stack
              </h3>
              <span className="font-mono text-xs text-slate-400">Primary Focus</span>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {coreSkills.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-sm px-4 py-2.5 rounded-xl bg-[#111827] text-slate-200 border border-white/15 hover:border-[#EF4444] hover:text-white hover:bg-[#EF4444]/10 transition-all duration-200 shadow-sm cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Secondary Skills Group */}
          <div
            className="lg:col-span-5 glass-card rounded-2xl p-8 sm:p-10 relative overflow-hidden"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
              <h3 className="text-xl font-bold text-white flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-slate-400"></span>
                Also Worked With
              </h3>
              <span className="font-mono text-xs text-slate-400">Secondary</span>
            </div>

            <div className="flex flex-wrap gap-3">
              {secondarySkills.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-sm px-4 py-2.5 rounded-xl bg-[#111827] text-slate-300 border border-white/15 hover:border-slate-400 hover:text-white transition-all duration-200 shadow-sm cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
