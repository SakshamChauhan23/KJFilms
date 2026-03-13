const services = [
  {
    title: "Documentary\nFilmmaking",
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800&q=80",
    description: "Capturing real stories with authentic emotion and compelling narratives that resonate."
  },
  {
    title: "Advertising\nProduction",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&q=80",
    description: "Creating impactful commercial content that drives engagement and brand awareness."
  },
  {
    title: "Music Videos\nProduction",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80",
    description: "Bringing musical visions to life with creative visuals and dynamic storytelling."
  },
  {
    title: "Streaming\nProduction",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
    description: "Professional live streaming and digital content for modern audiences."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-8 bg-black">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-2xl">
            <h2 className="text-5xl font-bold uppercase tracking-tighter mb-8">Our Services</h2>
            <p className="text-sm text-gray-400 max-w-lg font-light">
              We offer comprehensive video production services tailored to bring your vision to life with creativity and precision.
            </p>
          </div>
          <a className="flex items-center gap-2 group text-xs font-bold uppercase tracking-widest pb-2 border-b border-transparent hover:border-white transition-all" href="#">
            More Services
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">north_east</span>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-8">
                <img
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={service.image}
                />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-tighter mb-4 leading-none whitespace-pre-line">
                {service.title}
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
