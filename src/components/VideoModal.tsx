"use client";

import { useEffect } from "react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
}

export default function VideoModal({ isOpen, onClose, videoUrl }: VideoModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Extract video ID from various URL formats
  const getVideoId = (url: string) => {
    // YouTube
    const youtubeMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    if (youtubeMatch) return { type: 'youtube', id: youtubeMatch[1] };
    
    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) return { type: 'vimeo', id: vimeoMatch[1] };
    
    return null;
  };

  const videoInfo = getVideoId(videoUrl);

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gray-400 transition-colors z-10"
        >
          <span className="material-symbols-outlined text-4xl">close</span>
        </button>
        
        <div className="bg-black rounded-lg overflow-hidden aspect-video">
          {videoInfo?.type === 'youtube' && (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${videoInfo.id}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
          {videoInfo?.type === 'vimeo' && (
            <iframe
              className="w-full h-full"
              src={`https://player.vimeo.com/video/${videoInfo.id}?autoplay=1`}
              title="Vimeo video player"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          )}
          {!videoInfo && (
            <div className="w-full h-full flex items-center justify-center text-white">
              <p className="text-sm">Invalid video URL</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
