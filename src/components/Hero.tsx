export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center pt-20 px-8 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          alt="Background"
          className="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&q=80"
        />
        <div className="absolute inset-0 hero-overlay"></div>
      </div>
      <div className="relative z-10 max-w-[1440px] mx-auto w-full">
        <h1 className="text-[clamp(2.5rem,8vw,10rem)] font-bold leading-[0.85] tracking-tighter uppercase max-w-[1200px] mb-12">
          WE'RE A VIDEO AGENCY IN LOS ANGELES, CA
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl border-t border-white/20 pt-12">
          <a href="#work" className="group cursor-pointer">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest">Our Projects</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">north_east</span>
            </div>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              Explore our portfolio of cinematic storytelling and creative productions.
            </p>
          </a>
          <a href="#contact-form" className="group cursor-pointer">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest">Contact Us</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">north_east</span>
            </div>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              Get in touch to discuss your next video project with our team.
            </p>
          </a>
          <a href="#services" className="group cursor-pointer">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest">Our Services</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">north_east</span>
            </div>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              Learn more about what we offer and how we can help your brand grow.
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
