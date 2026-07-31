export default function Footer() {
  return (
    <footer className="py-10 bg-[#0D1117] text-slate-400 text-xs sm:text-sm border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-white">&lt;AK/&gt;</span>
          <span>© {new Date().getFullYear()} Akshar Kakadiya. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6 text-xs font-mono">
          <a href="#home" className="hover:text-white transition-colors">Back to Top ↑</a>
          <a href="https://github.com/akshar-kakadiya" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/akshar-kakadiya-16a5b4273/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
        </div>

      </div>
    </footer>
  );
}
