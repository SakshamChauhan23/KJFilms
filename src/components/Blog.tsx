export default function ContactWhatsApp() {
  const phone = "12095928275";
  const message = encodeURIComponent("Hi KJFilms! I'd like to discuss a video project with your team.");
  const whatsappUrl = `https://wa.me/${phone}?text=${message}`;

  return (
    <section id="contact-form" className="py-32 px-8 bg-black">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-2xl">
            <h2 className="text-5xl font-bold uppercase tracking-tighter mb-8">Contact Us</h2>
            <p className="text-sm text-gray-400 max-w-lg font-light">
              Ready to tell your story? Reach out and let's create something extraordinary together.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {/* Left — info */}
          <div className="bg-black p-16 flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold uppercase tracking-tighter leading-none mb-8">
                Let's talk about<br />your project
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm mb-16">
                We respond fast. Send us a message on WhatsApp and our team will get back to you right away to discuss your vision.
              </p>
              <div className="flex flex-col gap-6">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-2">Email</span>
                  <a href="mailto:Kjfilmssales@gmail.com" className="text-sm font-bold uppercase hover:text-gray-300 transition-colors">
                    Kjfilmssales@gmail.com
                  </a>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-2">Location</span>
                  <span className="text-sm font-bold uppercase">San Francisco Bay Area</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right — WhatsApp CTA */}
          <div className="bg-black p-16 flex flex-col items-center justify-center gap-8 text-center">
            <div className="w-24 h-24 rounded-full bg-[#25D366]/10 flex items-center justify-center">
              <svg viewBox="0 0 32 32" className="w-12 h-12 fill-[#25D366]" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 0C7.163 0 0 7.163 0 16c0 2.823.737 5.47 2.027 7.77L0 32l8.43-2.01A15.94 15.94 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.07 22.29c-.34.95-1.99 1.82-2.73 1.93-.74.11-1.66.16-2.68-.17a24.6 24.6 0 01-2.43-.9c-4.27-1.85-7.06-6.14-7.28-6.42-.22-.28-1.77-2.36-1.77-4.5s1.12-3.19 1.52-3.63c.4-.44.87-.55 1.16-.55.29 0 .58.003.83.015.27.013.63-.103.99.755.37.87 1.25 3.01 1.36 3.23.11.22.18.48.04.77-.14.29-.21.47-.42.72-.21.25-.44.56-.63.75-.21.21-.43.44-.18.86.25.42 1.1 1.82 2.36 2.95 1.62 1.45 2.99 1.9 3.41 2.11.42.21.67.18.91-.11.25-.29 1.05-1.23 1.33-1.65.28-.42.56-.35.94-.21.38.14 2.42 1.14 2.84 1.35.42.21.7.32.8.5.11.18.11 1.03-.23 1.98z"/>
              </svg>
            </div>

            <div>
              <h4 className="text-2xl font-bold uppercase tracking-tighter mb-3">Message us on WhatsApp</h4>
              <p className="text-xs text-gray-400 font-light leading-relaxed max-w-xs">
                Tap the button below to start a conversation. We typically reply within minutes.
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] text-black font-bold text-xs uppercase tracking-widest px-10 py-4 hover:bg-[#20c45e] transition-colors"
            >
              <svg viewBox="0 0 32 32" className="w-4 h-4 fill-black" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 0C7.163 0 0 7.163 0 16c0 2.823.737 5.47 2.027 7.77L0 32l8.43-2.01A15.94 15.94 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.07 22.29c-.34.95-1.99 1.82-2.73 1.93-.74.11-1.66.16-2.68-.17a24.6 24.6 0 01-2.43-.9c-4.27-1.85-7.06-6.14-7.28-6.42-.22-.28-1.77-2.36-1.77-4.5s1.12-3.19 1.52-3.63c.4-.44.87-.55 1.16-.55.29 0 .58.003.83.015.27.013.63-.103.99.755.37.87 1.25 3.01 1.36 3.23.11.22.18.48.04.77-.14.29-.21.47-.42.72-.21.25-.44.56-.63.75-.21.21-.43.44-.18.86.25.42 1.1 1.82 2.36 2.95 1.62 1.45 2.99 1.9 3.41 2.11.42.21.67.18.91-.11.25-.29 1.05-1.23 1.33-1.65.28-.42.56-.35.94-.21.38.14 2.42 1.14 2.84 1.35.42.21.7.32.8.5.11.18.11 1.03-.23 1.98z"/>
              </svg>
              Chat on WhatsApp
            </a>

            <p className="text-[10px] uppercase tracking-widest text-gray-600">
              +1 (209) 592-8275
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
