import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black pt-40 pb-20 px-8 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
          <div className="md:col-span-2">
            <Image 
              src="/logo.png" 
              alt="KJ Films" 
              width={600} 
              height={200}
              className="h-48 w-auto mb-12"
            />
            <div className="flex gap-4 mb-12">
              <a className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all" href="#">
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all" href="#">
                <span className="material-symbols-outlined text-sm">videocam</span>
              </a>
              <a className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all" href="#">
                <span className="material-symbols-outlined text-sm">groups</span>
              </a>
            </div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
              Copyright © KJ Films | Designed with passion
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-8">Menu</h4>
            <ul className="flex flex-col gap-4 text-xs font-medium uppercase tracking-widest text-gray-400">
              <li><a className="hover:text-white transition-colors" href="#">Home (Sales)</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Home</a></li>
              <li><a className="hover:text-white transition-colors" href="#">About</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Team Member</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Portfolio</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Portfolio Single</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-8">Utility Pages</h4>
            <ul className="flex flex-col gap-4 text-xs font-medium uppercase tracking-widest text-gray-400">
              <li><a className="hover:text-white transition-colors" href="#">Coming Soon</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Start Here</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Style Guide</a></li>
              <li><a className="hover:text-white transition-colors" href="#">404 Not Found</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Password Protected</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Licenses</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 border-t border-white/10 pt-20">
          <div className="max-w-md w-full">
            <h4 className="text-2xl font-bold uppercase tracking-tighter mb-8">Let's work together</h4>
            <div className="relative">
              <input
                className="w-full bg-transparent border-b border-white/20 py-4 text-xs uppercase tracking-widest font-bold focus:outline-none focus:border-white transition-colors pr-12"
                placeholder="HELLO@YOUREMAIL.COM"
                type="email"
              />
              <button className="absolute right-0 bottom-4 material-symbols-outlined text-xl hover:translate-x-1 transition-transform">
                north_east
              </button>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-30">Auteur Focus v2.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
