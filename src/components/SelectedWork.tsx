const projects = [
  {
    title: "The digital nomads: how remote work is changing people's lives",
    client: "Company",
    type: "Documentary",
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=1200&q=80"
  },
  {
    title: "Spotify platform ad: helping creators",
    client: "Organization",
    type: "Advertise",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&q=80"
  },
  {
    title: "Meta connect 2023 conference",
    client: "Agency",
    type: "Streaming",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=80"
  },
  {
    title: "Google maps ad: improving everyday life",
    client: "Enterprise",
    type: "Advertising",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1200&q=80"
  },
  {
    title: "Cinematic Storytelling: Brand Heritage",
    client: "Heritage Co.",
    type: "Commercial",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&q=80"
  },
  {
    title: "Underground Sessions: Live Recording",
    client: "Vibe Records",
    type: "Music Video",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&q=80"
  }
];

export default function SelectedWork() {
  return (
    <section id="work" className="py-32 px-8 bg-black">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-7xl md:text-[10rem] font-bold uppercase tracking-tighter leading-none mb-32">
          Selected Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="aspect-[16/9] overflow-hidden mb-8">
                <img
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  src={project.image}
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold uppercase tracking-tighter leading-tight max-w-md mb-4">
                    {project.title}
                  </h3>
                  <div className="flex gap-8">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">
                        Client
                      </span>
                      <span className="text-xs uppercase font-bold">{project.client}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">
                        Type
                      </span>
                      <span className="text-xs uppercase font-bold">{project.type}</span>
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-4xl group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  north_east
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
