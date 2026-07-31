import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    email: '',
    message: '',
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.message || !formData.consent) return;

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      // Use FormData to submit directly to Web3Forms without CORS JSON preflight
      const submitData = new FormData();
      submitData.append('access_key', 'b1198dc8-5037-4f18-99aa-b83ff1f4f588');
      submitData.append('email', formData.email);
      submitData.append('message', formData.message);
      submitData.append('subject', `New Portfolio Inquiry from ${formData.email}`);
      submitData.append('from_name', 'Akshar Portfolio Contact Form');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: submitData,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(data.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setErrorMsg('Something went wrong. Please check your internet connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#0B0F17] text-[#F9FAFB] border-b border-white/5 relative">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center max-w-2xl mx-auto" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-0.5 w-6 bg-[#EF4444]"></span>
            <span className="font-mono text-xs font-bold tracking-widest text-[#EF4444] uppercase">
              Direct Communication
            </span>
            <span className="h-0.5 w-6 bg-[#EF4444]"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Available for Software Engineer, Full Stack Developer, and SDE-1 opportunities. Feel free to drop a message or reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-right" data-aos-delay="100">
            <div className="glass-card rounded-2xl p-8 sm:p-10 space-y-8 relative overflow-hidden">
              
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">
                Contact Information
              </h3>

              {/* Email */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-[#EF4444]/10 text-[#EF4444] flex items-center justify-center shrink-0 border border-[#EF4444]/20 group-hover:bg-[#EF4444] group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">
                    Email Address
                  </span>
                  <a
                    href="mailto:aksharkakadiya437@gmail.com"
                    className="text-white hover:text-[#EF4444] font-medium transition-colors text-sm sm:text-base break-all"
                  >
                    aksharkakadiya437@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-[#EF4444]/10 text-[#EF4444] flex items-center justify-center shrink-0 border border-[#EF4444]/20 group-hover:bg-[#EF4444] group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">
                    Location
                  </span>
                  <span className="text-white font-medium text-sm sm:text-base">
                    Bangalore, India
                  </span>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-4">
                <a
                  href="https://github.com/akshar-kakadiya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#111827] border border-white/10 hover:border-[#EF4444]/50 hover:bg-[#EF4444]/10 text-slate-200 hover:text-white text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <svg className="w-4 h-4 text-[#EF4444]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.93 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.8c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.59.67.5A10.02 10.02 0 0022 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/akshar-kakadiya-16a5b4273/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#111827] border border-white/10 hover:border-[#EF4444]/50 hover:bg-[#EF4444]/10 text-slate-200 hover:text-white text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <svg className="w-4 h-4 text-[#EF4444]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7" data-aos="fade-left" data-aos-delay="200">
            <div className="glass-card rounded-2xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Sent Successfully</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out! Your message has been routed to my email inbox, and I will get back to <span className="text-[#EF4444] font-semibold">{formData.email}</span> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ email: '', message: '', consent: false });
                    }}
                    className="text-xs font-mono text-[#EF4444] hover:underline pt-2 inline-block font-semibold"
                  >
                    ← Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {errorMsg && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
                      {errorMsg}
                    </div>
                  )}

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-200 mb-2">
                      Email Address <span className="text-[#EF4444]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0B0F17]/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-[#EF4444] focus:ring-1 focus:ring-[#EF4444] transition-all text-sm font-sans"
                    />
                  </div>

                  {/* Message Area */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-200 mb-2">
                      Message <span className="text-[#EF4444]">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      placeholder="Discuss a role, project, or inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0B0F17]/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-[#EF4444] focus:ring-1 focus:ring-[#EF4444] transition-all text-sm font-sans resize-y"
                    />
                  </div>

                  {/* Consent Checkbox */}
                  <div className="flex items-start gap-3 pt-1">
                    <input
                      type="checkbox"
                      id="consent"
                      required
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded bg-[#0B0F17] border-white/20 text-[#EF4444] focus:ring-[#EF4444] cursor-pointer"
                    />
                    <label htmlFor="consent" className="text-xs sm:text-sm text-slate-300 cursor-pointer leading-tight">
                      I give permission to contact me at this email address.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#EF4444] to-[#DC2626] hover:brightness-110 text-white font-bold text-sm shadow-xl hover:shadow-[#EF4444]/30 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border border-white/20 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="w-4 h-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>

                  {/* Privacy Notice Line */}
                  <p className="text-xs text-slate-500 text-center font-mono pt-1">
                    This site is protected by reCAPTCHA and standard privacy guidelines apply for contact communications.
                  </p>

                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
