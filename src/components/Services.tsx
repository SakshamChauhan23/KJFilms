"use client";

const services = [
  {
    title: "Content\nProduction",
    instagramUrl: "https://www.instagram.com/reel/DCFXsuMSG-D/",
    description: "Capturing real stories with authentic emotion and compelling narratives that resonate."
  },
  {
    title: "Event & Experience\nCoverage",
    instagramUrl: "https://www.instagram.com/reel/DLYqB7bp5a9/",
    description: "Dynamic event filming that captures the energy and essence of every live experience."
  },
  {
    title: "Brand Marketing\nVideos",
    instagramUrl: "https://www.instagram.com/reel/DLLE-1LJ12t/",
    description: "Creating impactful commercial content that drives engagement and brand awareness."
  },
  {
    title: "Content Strategy\n& Growth",
    instagramUrl: "https://www.instagram.com/reel/DMN_6OUxk8m/",
    description: "Strategic video content planning designed to grow your audience and maximize reach."
  },
  {
    title: "On-Site Shooting\n& Production",
    instagramUrl: "https://www.instagram.com/reel/DI1WTkQPoZX/",
    description: "Full on-location production with professional crew, equipment, and direction."
  },
  {
    title: "Behind the\nScene Shoot",
    instagramUrl: "https://www.instagram.com/reel/C9jIpFHuoHV/",
    description: "Exclusive behind-the-scenes coverage that adds depth and authenticity to your brand story."
  }
];

function ServiceCard({ service }: { service: typeof services[0] }) {
  return (
    <div className="flex-shrink-0 px-3" style={{ width: "300px" }}>
      {/* Container clips the Instagram footer (likes/comments) */}
      <div
        className="rounded-lg bg-[#111] relative overflow-hidden mb-6"
        style={{ height: "480px" }}
      >
        <iframe
          src={`${service.instagramUrl}embed/?autoplay=1&muted=1`}
          allowtransparency="true"
          allow="encrypted-media; autoplay; clipboard-write"
          loading="lazy"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "700px",
            border: "none",
            overflow: "hidden",
          }}
        />
      </div>
      <h3 className="text-lg font-bold uppercase tracking-tighter mb-3 leading-none whitespace-pre-line">
        {service.title}
      </h3>
      <p className="text-xs text-gray-400 font-light leading-relaxed">
        {service.description}
      </p>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-32 bg-black">
      <div className="max-w-[1440px] mx-auto px-8">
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
      </div>

      {/* Infinite loop carousel */}
      <style>{`
        @keyframes services-marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .services-track {
          animation: services-marquee 40s linear infinite;
        }
        .services-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div style={{ overflow: "hidden" }}>
        <div
          className="services-track"
          style={{ display: "flex", width: "max-content" }}
        >
          {[...services, ...services].map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
