export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-8 h-20 flex items-center justify-between">
        <span className="text-xl font-bold tracking-tighter uppercase">PLAY X</span>
        <div className="flex items-center gap-8">
          <a className="text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity" href="#">
            Cart (0)
          </a>
          <button className="material-symbols-outlined text-2xl">grid_view</button>
        </div>
      </div>
    </nav>
  );
}
