const industries = [
  {
    icon: "restaurant",
    name: "Restaurants & Food Businesses",
    description: "From taco stands to full-service restaurants — we make food look irresistible on screen."
  },
  {
    icon: "celebration",
    name: "Events & Community Gatherings",
    description: "Capturing the energy and emotion of live events, festivals, and community moments."
  },
  {
    icon: "nightlife",
    name: "Nightlife & Entertainment",
    description: "High-energy visuals for bars, clubs, performers, and entertainment brands."
  },
  {
    icon: "construction",
    name: "Construction & Real Estate",
    description: "Showcasing craftsmanship, projects, and properties with cinematic precision."
  },
  {
    icon: "storefront",
    name: "Retail Stores & Local Shops",
    description: "Helping local businesses build brand presence and drive foot traffic through video."
  },
  {
    icon: "person_play",
    name: "Personal Brands & Creators",
    description: "Elevating individual creators and personal brands with compelling content strategies."
  }
];

export default function Clients() {
  return (
    <section id="clients" className="py-32 px-8 bg-black">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <h2 className="text-5xl font-bold uppercase tracking-tighter mb-4">Industries We Serve</h2>
            <p className="text-xs text-gray-400 max-w-lg font-light mt-4">
              We've partnered with businesses across a wide range of industries throughout California and beyond.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-black p-10 flex flex-col gap-4 group hover:bg-white/5 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-3xl text-gray-400 group-hover:text-white transition-colors">
                {industry.icon}
              </span>
              <h3 className="text-sm font-bold uppercase tracking-tighter leading-tight group-hover:text-white transition-colors">
                {industry.name}
              </h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed group-hover:text-gray-400 transition-colors">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
