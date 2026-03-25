/*
 * DESIGN: Dark Grid Industrial
 * - Tarjeta oscura con hover elevación + escala
 * - Overlay gradiente con icono de play
 * - Transiciones cubic-bezier suaves
 */

import { useState } from "react";
import { Play } from "lucide-react";
import type { Video } from "@/lib/videoData";
import { AD_URL } from "@/lib/videoData";

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    // Abre la publicidad en una nueva pestaña
    window.open(AD_URL, "_blank");
    // Navega a la página del video
    window.location.href = `/video/${video.id}`;
  };

  return (
    <div
      onClick={handleClick}
      className="group relative overflow-hidden rounded-xl cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-all duration-400 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
      style={{ aspectRatio: "16/9", background: "#1a1a1a" }}
    >
      {/* Skeleton loader */}
      {!imageLoaded && !imageError && (
        <div className="absolute inset-0 animate-shimmer" />
      )}

      {/* Thumbnail */}
      <img
        src={video.thumbnail}
        alt={video.title}
        loading="lazy"
        decoding="async"
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageError(true)}
        className="w-full h-full object-cover object-[center_22%] transition-all duration-500 brightness-[0.85] group-hover:scale-110 group-hover:brightness-100"
        style={{ display: imageError ? "none" : "block" }}
      />

      {/* Error placeholder */}
      {imageError && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#1a1a1a]">
          <Play className="w-12 h-12 text-[#444]" />
        </div>
      )}

      {/* Hover overlay con play icon */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-[70px] h-[70px] bg-gradient-to-br from-white/95 to-white/85 rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-[10px] transition-all duration-300 group-hover:scale-115">
          <Play className="w-7 h-7 text-black fill-black ml-1" />
        </div>
      </div>

      {/* Info del video */}
      <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/90 to-transparent">
        <h3 className="text-white text-[1.1rem] font-semibold leading-tight mb-1">
          {video.title}
        </h3>
        <p className="text-[#aaa] text-[0.85rem]">Ver video</p>
      </div>
    </div>
  );
}
