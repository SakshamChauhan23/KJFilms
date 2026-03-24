"use client";

export default function ContactCTA() {
  return (
    <section id="contact" className="py-32 px-8">
      <div className="max-w-[1440px] mx-auto bg-[#111] p-24 relative overflow-hidden group cursor-pointer">
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-24">
            <h2 className="text-8xl font-bold uppercase tracking-tighter leading-none">
              Let's work<br />together
            </h2>
            <div className="flex flex-col items-end gap-6">
              <span className="material-symbols-outlined text-6xl group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500">
                north_east
              </span>
              <a
                href={`https://wa.me/12095928275?text=${encodeURIComponent("Hi KJFilms! I'd like to discuss a video project with your team.")}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
                className="flex items-center gap-3 bg-[#25D366] text-black font-bold text-xs uppercase tracking-widest px-8 py-4 hover:bg-[#20c45e] transition-colors"
              >
                <svg viewBox="0 0 32 32" className="w-4 h-4 fill-black flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 0C7.163 0 0 7.163 0 16c0 2.823.737 5.47 2.027 7.77L0 32l8.43-2.01A15.94 15.94 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.07 22.29c-.34.95-1.99 1.82-2.73 1.93-.74.11-1.66.16-2.68-.17a24.6 24.6 0 01-2.43-.9c-4.27-1.85-7.06-6.14-7.28-6.42-.22-.28-1.77-2.36-1.77-4.5s1.12-3.19 1.52-3.63c.4-.44.87-.55 1.16-.55.29 0 .58.003.83.015.27.013.63-.103.99.755.37.87 1.25 3.01 1.36 3.23.11.22.18.48.04.77-.14.29-.21.47-.42.72-.21.25-.44.56-.63.75-.21.21-.43.44-.18.86.25.42 1.1 1.82 2.36 2.95 1.62 1.45 2.99 1.9 3.41 2.11.42.21.67.18.91-.11.25-.29 1.05-1.23 1.33-1.65.28-.42.56-.35.94-.21.38.14 2.42 1.14 2.84 1.35.42.21.7.32.8.5.11.18.11 1.03-.23 1.98z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-4">
                Email
              </span>
              <a className="text-sm font-bold uppercase hover:text-white transition-colors" href="mailto:Kjfilmssales@gmail.com">
                Kjfilmssales@gmail.com
              </a>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-4">
                Phone
              </span>
              <span className="text-sm font-bold uppercase">+1 (209) 592-8275</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-4">
                Address
              </span>
              <span className="text-sm font-bold uppercase">San Francisco Bay Area, CA</span>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
    </section>
  );
}
