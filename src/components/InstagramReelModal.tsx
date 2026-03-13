"use client";

import { useEffect } from "react";

interface InstagramReelModalProps {
  isOpen: boolean;
  onClose: () => void;
  reelUrl: string;
}

export default function InstagramReelModal({ isOpen, onClose, reelUrl }: InstagramReelModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      
      // Load Instagram embed script
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Extract the embed URL from the reel URL
  const embedUrl = reelUrl.replace(/\/$/, "") + "/embed";

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-md mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gray-400 transition-colors"
        >
          <span className="material-symbols-outlined text-4xl">close</span>
        </button>
        
        <div className="bg-black rounded-lg overflow-hidden">
          <iframe
            src={embedUrl}
            className="w-full h-[600px]"
            frameBorder="0"
            scrolling="no"
            allowTransparency={true}
            allow="encrypted-media"
          />
        </div>
        
        <div className="mt-4 text-center">
          <a
            href={reelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-widest text-white hover:text-gray-400 transition-colors inline-flex items-center gap-2"
          >
            View on Instagram
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </a>
        </div>
      </div>
    </div>
  );
}

// Extend Window interface for Instagram embed
declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}
