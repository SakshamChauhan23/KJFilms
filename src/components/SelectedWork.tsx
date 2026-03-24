"use client";

const projects = [
  {
    title: "DELABAY: The Art of the Cut",
    client: "DELABAY",
    type: "Promotional",
    instagramUrl: "https://www.instagram.com/reel/DVmwoh1D0uz/",
  },
  {
    title: "KJFilms: Behind the Lens",
    client: "KJFilms",
    type: "Brand Film",
    instagramUrl: "https://www.instagram.com/reel/DTwRFW0j12U/",
  },
  {
    title: "Tostadas: Authentic Flavors",
    client: "Tostadas SJ",
    type: "Advertising",
    instagramUrl: "https://www.instagram.com/reel/DNY6i5QODGL/",
  },
  {
    title: "Tostadas: A Taste of Tradition",
    client: "Tostadas SJ",
    type: "Advertising",
    instagramUrl: "https://www.instagram.com/reel/DMmbjdCt-f2/",
  },
  {
    title: "Grasshopper Builders: Building Dreams",
    client: "Grasshopper Builders",
    type: "Commercial",
    instagramUrl: "https://www.instagram.com/reel/DMS5kQhRt6-/",
  },
  {
    title: "Grasshopper Builders: Craftsmanship",
    client: "Grasshopper Builders",
    type: "Commercial",
    instagramUrl: "https://www.instagram.com/reel/DCkPKdTykTq/",
  },
];

export default function SelectedWork() {
  return (
    <section id="work" className="py-32 px-8 bg-black">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-[clamp(2.5rem,8vw,10rem)] font-bold uppercase tracking-tighter leading-none mb-32">
          Selected Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index}>
              <div className="mb-6 rounded-lg overflow-hidden bg-[#111] relative" style={{ height: "540px" }}>
                <iframe
                  src={`${project.instagramUrl}embed/?autoplay=1&muted=1`}
                  allowtransparency="true"
                  allow="encrypted-media; autoplay; clipboard-write"
                  loading="lazy"
                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "740px", border: "none" }}
                />
              </div>
              <div>
                <h3 className="text-lg font-bold uppercase tracking-tighter leading-tight mb-3">
                  {project.title}
                </h3>
                <div className="flex gap-6 text-xs">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">
                      Client
                    </span>
                    <span className="uppercase font-bold">{project.client}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">
                      Type
                    </span>
                    <span className="uppercase font-bold">{project.type}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
