"use client";

import { useState, useEffect } from "react";
import InstagramReelModal from "./InstagramReelModal";

const projects = [
  {
    title: "The digital nomads: how remote work is changing people's lives",
    client: "Company",
    type: "Documentary",
    instagramUrl: "https://www.instagram.com/reel/DQACXVECTFs/",
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=600&h=1067&q=80&fit=crop"
  },
  {
    title: "Spotify platform ad: helping creators",
    client: "Organization",
    type: "Advertise",
    instagramUrl: "https://www.instagram.com/reel/DQACXVECTFs/",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&h=1067&q=80&fit=crop"
  },
  {
    title: "Meta connect 2023 conference",
    client: "Agency",
    type: "Streaming",
    instagramUrl: "https://www.instagram.com/reel/DQACXVECTFs/",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=1067&q=80&fit=crop"
  },
  {
    title: "Google maps ad: improving everyday life",
    client: "Enterprise",
    type: "Advertising",
    instagramUrl: "https://www.instagram.com/reel/DQACXVECTFs/",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&h=1067&q=80&fit=crop"
  },
  {
    title: "Cinematic Storytelling: Brand Heritage",
    client: "Heritage Co.",
    type: "Commercial",
    instagramUrl: "https://www.instagram.com/reel/DQACXVECTFs/",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=1067&q=80&fit=crop"
  },
  {
    title: "Underground Sessions: Live Recording",
    client: "Vibe Records",
    type: "Music Video",
    instagramUrl: "https://www.instagram.com/reel/DQACXVECTFs/",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&h=1067&q=80&fit=crop"
  }
];

export default function SelectedWork() {
  const [selectedReel, setSelectedReel] = useState<string | null>(null);

  useEffect(() => {
    // Load Instagram embed script
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <>
      <section id="work" className="py-32 px-8 bg-black">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-7xl md:text-[10rem] font-bold uppercase tracking-tighter leading-none mb-32">
            Selected Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group cursor-pointer">
                <div 
                  className="aspect-[9/16] overflow-hidden mb-6 relative rounded-lg"
                  onClick={() => setSelectedReel(project.instagramUrl)}
                >
                  <img
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    src={project.image}
                  />
                  {/* Instagram Reel Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2">
                      <span className="material-symbols-outlined text-6xl text-white">play_circle</span>
                      <span className="text-xs uppercase tracking-widest text-white font-bold">Watch Reel</span>
                    </div>
                  </div>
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

      <InstagramReelModal
        isOpen={selectedReel !== null}
        onClose={() => setSelectedReel(null)}
        reelUrl={selectedReel || ""}
      />
    </>
  );
}
