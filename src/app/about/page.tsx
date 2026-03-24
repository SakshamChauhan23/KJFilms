import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Us — KJFilms",
  description: "Learn about KJFilms, a video production agency based in the San Francisco Bay Area.",
};

export default function AboutPage() {
  const whatsappUrl = `https://wa.me/12095928275?text=${encodeURIComponent("Hi KJFilms! I'd like to learn more about working with your team.")}`;

  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-center pt-20 px-8 overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img
            alt="KJFilms Behind the Scenes"
            className="w-full h-full object-cover opacity-30"
            src="https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=1920&q=80"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.9) 100%)" }} />
        </div>
        <div className="relative z-10 max-w-[1440px] mx-auto w-full py-32">
          <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-8">About KJFilms</p>
          <h1 className="text-[clamp(2.5rem,6vw,8rem)] font-bold leading-[0.85] tracking-tighter uppercase max-w-[900px] mb-12">
            We Turn Brands Into Stories People Remember
          </h1>
          <p className="text-sm text-gray-300 max-w-xl font-light leading-relaxed">
            KJFilms is a video production agency based in the San Francisco Bay Area. We specialize in creating high-impact short-form content that builds audiences, drives sales, and makes brands unforgettable.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-32 px-8 bg-black">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-6">Our Story</p>
            <h2 className="text-4xl font-bold uppercase tracking-tighter leading-none mb-10">
              Built in the San Francisco Bay Area
            </h2>
            <div className="flex flex-col gap-6 text-sm text-gray-400 font-light leading-relaxed">
              <p>
                KJFilms was founded with one mission: to give every business — big or small — access to cinematic-quality video content that actually converts. We grew up watching brands with massive budgets dominate social media, and we decided to change that.
              </p>
              <p>
                Starting with local restaurants, barbers, and builders in California, we quickly built a reputation for showing up, understanding the brand, and delivering content that resonates. Today we work across industries — from food and nightlife to construction and personal brands.
              </p>
              <p>
                Every reel we shoot, every edit we make, is driven by one question: <em className="text-white">will this make someone stop scrolling?</em>
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg overflow-hidden relative" style={{ height: "480px" }}>
              <iframe
                src="https://www.instagram.com/reel/DTwRFW0j12U/embed/?autoplay=1&muted=1"
                allowtransparency="true"
                allow="encrypted-media; autoplay; clipboard-write"
                loading="lazy"
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "700px", border: "none", overflow: "hidden" }}
              />
            </div>
            <div className="rounded-lg overflow-hidden relative mt-8" style={{ height: "480px" }}>
              <iframe
                src="https://www.instagram.com/reel/DVmwoh1D0uz/embed/?autoplay=1&muted=1"
                allowtransparency="true"
                allow="encrypted-media; autoplay; clipboard-write"
                loading="lazy"
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "700px", border: "none", overflow: "hidden" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 px-8 bg-black border-t border-white/10">
        <div className="max-w-[1440px] mx-auto">
          <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-6">What Drives Us</p>
          <h2 className="text-4xl font-bold uppercase tracking-tighter leading-none mb-20">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {[
              { icon: "visibility", title: "Authenticity First", body: "We don't manufacture moments. We capture them. Every project is rooted in the real story of the brand we're working with." },
              { icon: "bolt", title: "Speed & Quality", body: "Fast turnarounds without sacrificing craft. We understand that social media moves fast — and so do we." },
              { icon: "handshake", title: "Long-Term Partnership", body: "We're not a one-and-done service. We build ongoing relationships with clients and grow with their brands over time." },
            ].map((value, i) => (
              <div key={i} className="bg-black p-12 flex flex-col gap-6">
                <span className="material-symbols-outlined text-3xl text-gray-400">{value.icon}</span>
                <h3 className="text-lg font-bold uppercase tracking-tighter">{value.title}</h3>
                <p className="text-xs text-gray-400 font-light leading-relaxed">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-32 px-8 bg-black border-t border-white/10">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {[
            { number: "50+", label: "Projects Completed" },
            { number: "20+", label: "Brands Served" },
            { number: "6", label: "Industries Covered" },
            { number: "SF", label: "Bay Area Based" },
          ].map((stat, i) => (
            <div key={i} className="bg-black p-12 text-center">
              <div className="text-5xl font-bold tracking-tighter mb-3">{stat.number}</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-8 bg-black border-t border-white/10">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div>
            <h2 className="text-4xl font-bold uppercase tracking-tighter leading-none mb-4">Ready to work with us?</h2>
            <p className="text-sm text-gray-400 font-light">Drop us a message on WhatsApp and let's get started.</p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#25D366] text-black font-bold text-xs uppercase tracking-widest px-10 py-5 hover:bg-[#20c45e] transition-colors flex-shrink-0"
          >
            <svg viewBox="0 0 32 32" className="w-4 h-4 fill-black" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 0C7.163 0 0 7.163 0 16c0 2.823.737 5.47 2.027 7.77L0 32l8.43-2.01A15.94 15.94 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.07 22.29c-.34.95-1.99 1.82-2.73 1.93-.74.11-1.66.16-2.68-.17a24.6 24.6 0 01-2.43-.9c-4.27-1.85-7.06-6.14-7.28-6.42-.22-.28-1.77-2.36-1.77-4.5s1.12-3.19 1.52-3.63c.4-.44.87-.55 1.16-.55.29 0 .58.003.83.015.27.013.63-.103.99.755.37.87 1.25 3.01 1.36 3.23.11.22.18.48.04.77-.14.29-.21.47-.42.72-.21.25-.44.56-.63.75-.21.21-.43.44-.18.86.25.42 1.1 1.82 2.36 2.95 1.62 1.45 2.99 1.9 3.41 2.11.42.21.67.18.91-.11.25-.29 1.05-1.23 1.33-1.65.28-.42.56-.35.94-.21.38.14 2.42 1.14 2.84 1.35.42.21.7.32.8.5.11.18.11 1.03-.23 1.98z"/>
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
