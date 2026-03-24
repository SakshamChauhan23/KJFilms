export default function FeaturedSections() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
        <div className="bg-black py-24 px-12 flex flex-col justify-center">
          <h2 className="text-6xl font-bold uppercase tracking-tighter mb-8 leading-none">
            We're a production agency
          </h2>
          <p className="text-xs text-gray-400 max-w-xs font-light mb-12">
            Dedicated to crafting exceptional visual content that tells your story with impact and authenticity.
          </p>
          <a className="flex items-center gap-2 group text-xs font-bold uppercase tracking-widest" href="#">
            About Us
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">north_east</span>
          </a>
        </div>
        <div className="bg-black overflow-hidden min-h-[300px] md:min-h-0">
          <img
            alt="Production"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            src="https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=1200&q=80"
          />
        </div>
        <div className="bg-black overflow-hidden min-h-[300px] md:min-h-0">
          <img
            alt="Ads"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=80"
          />
        </div>
        <div className="bg-black py-24 px-12 flex flex-col justify-center text-right items-end">
          <h2 className="text-6xl font-bold uppercase tracking-tighter mb-8 leading-none">
            We create amazing visual ads
          </h2>
          <p className="text-xs text-gray-400 max-w-xs font-light mb-12">
            Transforming ideas into compelling visual narratives that captivate audiences and drive results.
          </p>
          <a className="flex items-center gap-2 group text-xs font-bold uppercase tracking-widest" href="#">
            Our Services
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">north_east</span>
          </a>
        </div>
      </div>
    </section>
  );
}
