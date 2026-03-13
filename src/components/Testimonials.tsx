const testimonials = [
  {
    quote: "KJ Films transformed our vision into something more cinematic than we ever imagined. Their eye for detail is unmatched in the industry.",
    author: "Marcus Reed",
    role: "CMO, TechGlobal",
    featured: true
  },
  {
    quote: "The efficiency and creative output of this agency is extraordinary. They are our go-to partner for all global campaigns.",
    author: "Sara Jenkins",
    role: "Producer, Pulse Media",
    featured: false
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 px-8 bg-black">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-bold uppercase tracking-tighter mb-4">
            What our clients<br />say about us
          </h2>
          <p className="text-xs text-gray-400 max-w-lg mx-auto font-light">
            Hear from the brands and creators we've partnered with to bring their stories to life.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="grid grid-cols-1 gap-6">
            <div className="aspect-video bg-[#111] overflow-hidden">
              <img
                alt="Testimonial"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                src="https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=1200&q=80"
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="aspect-square bg-[#111] overflow-hidden">
                <img
                  alt="Testimonial"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  src="https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&q=80"
                />
              </div>
              <div className="aspect-square bg-[#111] overflow-hidden">
                <img
                  alt="Testimonial"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-16 py-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`border-l border-white/20 pl-12 ${!testimonial.featured ? 'opacity-50 hover:opacity-100' : ''} transition-opacity`}
              >
                <p className={`${testimonial.featured ? 'text-2xl' : 'text-xl'} font-light italic leading-relaxed mb-8`}>
                  "{testimonial.quote}"
                </p>
                <div>
                  <span className="text-sm font-bold uppercase tracking-widest block mb-1">
                    {testimonial.author}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
