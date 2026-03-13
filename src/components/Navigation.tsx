import Image from "next/image";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-8 h-20 flex items-center justify-between">
        <Image 
          src="/logo.png" 
          alt="KJ Films" 
          width={240} 
          height={80}
          className="h-16 w-auto"
          priority
        />
        <div className="flex items-center gap-8">
          <a 
            className="text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity cursor-pointer" 
            href="#services"
          >
            Services
          </a>
          <a 
            className="text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity cursor-pointer" 
            href="#work"
          >
            Work
          </a>
          <a 
            className="text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity cursor-pointer" 
            href="#clients"
          >
            Clients
          </a>
          <a 
            className="text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity cursor-pointer" 
            href="#testimonials"
          >
            Testimonials
          </a>
          <a 
            className="text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity cursor-pointer" 
            href="#blog"
          >
            Blog
          </a>
          <a 
            className="text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity cursor-pointer" 
            href="#contact"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
