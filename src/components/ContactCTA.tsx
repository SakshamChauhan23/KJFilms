export default function ContactCTA() {
  return (
    <section id="contact" className="py-32 px-8">
      <div className="max-w-[1440px] mx-auto bg-[#111] p-24 relative overflow-hidden group cursor-pointer">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-24">
            <h2 className="text-8xl font-bold uppercase tracking-tighter leading-none">
              Let's work<br />together
            </h2>
            <span className="material-symbols-outlined text-6xl group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500">
              north_east
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-4">
                Email
              </span>
              <a className="text-sm font-bold uppercase hover:text-white transition-colors" href="mailto:contact@play.com">
                contact@play.com
              </a>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-4">
                Phone
              </span>
              <span className="text-sm font-bold uppercase">(471) 587 - 5046</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-4">
                Address
              </span>
              <span className="text-sm font-bold uppercase">95 Harbormaster Rd South, Los Angeles, CA</span>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
    </section>
  );
}
