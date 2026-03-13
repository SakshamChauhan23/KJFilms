const clients = [
  { icon: "brightness_7", name: "agency" },
  { icon: "cloud", name: "application" },
  { icon: "business_center", name: "business" },
  { icon: "corporate_fare", name: "organization" },
  { icon: "trending_up", name: "startup" },
  { icon: "rocket_launch", name: "venture" }
];

export default function Clients() {
  return (
    <section id="clients" className="py-32 px-8 bg-black">
      <div className="max-w-[1440px] mx-auto text-center">
        <h2 className="text-5xl font-bold uppercase tracking-tighter mb-4">Our Clients</h2>
        <p className="text-xs text-gray-400 max-w-lg mx-auto font-light mb-20">
          We've had the privilege of working with amazing brands and organizations across various industries.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-[#111] py-12 flex items-center justify-center gap-3 opacity-60 hover:opacity-100 transition-all cursor-pointer group"
            >
              <span className="material-symbols-outlined text-2xl group-hover:text-white transition-colors">{client.icon}</span>
              <span className="text-xl font-bold tracking-tighter uppercase group-hover:text-white transition-colors">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
