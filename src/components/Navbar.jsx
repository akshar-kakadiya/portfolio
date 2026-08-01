import { useState, useEffect } from 'react';
import resumePdf from '../assets/Ak_resume-3.pdf';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0F17]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        
        {/* Logo / Brand Mark */}
        <a
          href="#home"
          className="group flex items-center gap-3 transition-transform hover:scale-105"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#EF4444] to-[#B91C1C] flex items-center justify-center text-white font-mono font-bold text-sm shadow-lg shadow-[#EF4444]/25 border border-white/20">
            &lt;AK/&gt;
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-bold text-base text-white tracking-tight leading-none group-hover:text-[#EF4444] transition-colors">
              Akshar Kakadiya
            </span>
            <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
              Full-Stack Developer
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#111827]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-inner">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold px-4 py-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button Far Right */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://github.com/akshar-kakadiya"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
            aria-label="GitHub Profile"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.93 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.8c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.59.67.5A10.02 10.02 0 0022 12c0-5.523-4.477-10-10-10z" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/akshar-kakadiya-16a5b4273/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-[#0A66C2] p-2 rounded-lg hover:bg-white/5 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>

          <a
            href={resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            download="Akshar_Kakadiya_Resume.pdf"
            className="text-xs font-semibold px-4 py-2 rounded-full border border-[#EF4444]/40 text-[#EF4444] bg-[#EF4444]/10 hover:bg-[#EF4444] hover:text-white transition-all duration-200"
          >
            Resume ↗
          </a>

          <a
            href="#contact"
            className="text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full bg-gradient-to-r from-[#EF4444] to-[#DC2626] text-white hover:brightness-110 hover:shadow-lg hover:shadow-[#EF4444]/30 active:scale-95 transition-all duration-200 border border-white/20"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-300 hover:text-white p-2 rounded-xl bg-white/5 border border-white/10"
          aria-label="Toggle Navigation Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0F17]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-slate-300 hover:text-white transition-colors py-1"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
            <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
              <a
                href="https://github.com/akshar-kakadiya"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/akshar-kakadiya-16a5b4273/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0A66C2] transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
            <div className="flex justify-between items-center pt-1">
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                download="Akshar_Kakadiya_Resume.pdf"
                className="text-xs font-semibold px-4 py-2 rounded-full border border-[#EF4444] text-[#EF4444]"
              >
                Resume ↗
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full bg-[#EF4444] text-white hover:bg-red-600 transition-colors shadow-md"
              >
                Hire Me
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
