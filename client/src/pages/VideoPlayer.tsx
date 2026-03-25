/*
 * DESIGN: Dark Grid Industrial
 * - Página de reproducción de video individual
 * - Sistema de monetización optimizado:
 *   1. Al hacer clic en PLAY → se abre popunder de publicidad + se reproduce el video
 *   2. Al terminar el video → se abre otra publicidad + se reinicia el video
 *   3. El usuario puede navegar el video sin problema
 *   4. Al hacer clic en video relacionado → publicidad + navegar
 * - Fondo oscuro consistente con el resto del sitio
 */

import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowLeft, Play, Share2, Pause, Volume2, VolumeX, Maximize } from "lucide-react";
import { videos, AD_URL, SITE_CONFIG } from "@/lib/videoData";
import FloatingButtons from "@/components/FloatingButtons";

export default function VideoPlayer() {
  const pathParts = window.location.pathname.split("/");
  const videoId = parseInt(pathParts[pathParts.length - 1], 10);
  const video = videos.find((v) => v.id === videoId);

  const [isPlaying, setIsPlaying] = useState(false);
  const [adShownOnPlay, setAdShownOnPlay] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const videoEndAdShown = useRef(false);
  const progressInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const controlsTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const relatedVideos = videos
    .filter((v) => v.id !== videoId)
    .sort(() => Math.random() - 0.5)
    .slice(0, 6);

  // Simular progreso del video (en producción, esto vendría del reproductor real)
  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            handleVideoEnd();
            return 0;
          }
          return prev + 0.5;
        });
      }, 300);
    } else {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    }
    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, [isPlaying]);

  // Auto-ocultar controles
  const resetControlsTimer = useCallback(() => {
    setShowControls(true);
    if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
    if (isPlaying) {
      controlsTimeout.current = setTimeout(() => setShowControls(false), 3000);
    }
  }, [isPlaying]);

  const handlePlayClick = useCallback(() => {
    if (!adShownOnPlay) {
      window.open(AD_URL, "_blank");
      setAdShownOnPlay(true);
    }
    setIsPlaying(true);
    resetControlsTimer();
  }, [adShownOnPlay, resetControlsTimer]);

  const handlePauseClick = useCallback(() => {
    setIsPlaying(false);
    setShowControls(true);
  }, []);

  const handleVideoEnd = useCallback(() => {
    if (!videoEndAdShown.current) {
      window.open(AD_URL, "_blank");
      videoEndAdShown.current = true;
    }
    setProgress(0);
    setIsPlaying(true);
  }, []);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setProgress(Math.max(0, Math.min(100, percentage)));
  };

  const handleRelatedClick = (relatedId: number) => {
    window.open(AD_URL, "_blank");
    window.location.href = `/video/${relatedId}`;
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: video?.title || SITE_CONFIG.name, url });
    } else {
      navigator.clipboard.writeText(url);
      const toast = document.createElement("div");
      toast.textContent = "Enlace copiado";
      toast.className = "fixed top-5 left-1/2 -translate-x-1/2 bg-[#667eea] text-white px-6 py-3 rounded-lg shadow-lg z-[9999] text-sm font-medium";
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2000);
    }
  };

  const formatTime = (pct: number) => {
    const totalSeconds = Math.floor((pct / 100) * 600);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    setAdShownOnPlay(false);
    setIsPlaying(false);
    setProgress(0);
    videoEndAdShown.current = false;
  }, [videoId]);

  if (!video) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4"
        style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)" }}
      >
        <h1 className="text-white text-2xl font-bold mb-4">Video no encontrado</h1>
        <a
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white rounded-lg font-medium transition-all duration-300 hover:scale-105"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </a>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen px-4 sm:px-5 py-5 overflow-x-hidden"
      style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)" }}
    >
      <div className="max-w-[1100px] mx-auto py-5">
        {/* Botón volver */}
        <a
          href="/"
          className="inline-flex items-center gap-2 text-[#aaa] hover:text-white transition-colors duration-300 mb-6 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a la galería
        </a>

        {/* Reproductor de video */}
        <div
          className="relative w-full rounded-xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.5)] mb-6 select-none"
          style={{ aspectRatio: "16/9", background: "#000" }}
          onMouseMove={resetControlsTimer}
          onTouchStart={resetControlsTimer}
        >
          {/* Thumbnail / Video */}
          <img
            src={video.thumbnail}
            alt={video.title}
            className={`w-full h-full object-cover transition-all duration-300 ${!isPlaying ? "brightness-[0.6]" : "brightness-100"}`}
          />

          {/* Overlay de play grande (solo cuando no está reproduciendo) */}
          {!isPlaying && (
            <div
              className="absolute inset-0 flex items-center justify-center cursor-pointer group z-10"
              onClick={handlePlayClick}
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-white/95 to-white/85 rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-[10px] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_12px_48px_rgba(102,126,234,0.4)]">
                <Play className="w-10 h-10 sm:w-12 sm:h-12 text-black fill-black ml-1.5" />
              </div>
              <div className="absolute bottom-6 text-white/70 text-sm font-medium">
                Haz clic para reproducir
              </div>
            </div>
          )}

          {/* Controles del reproductor (cuando está reproduciendo) */}
          {isPlaying && (
            <div
              className={`absolute inset-0 flex flex-col justify-end transition-opacity duration-300 z-10 ${showControls ? "opacity-100" : "opacity-0"}`}
              onClick={(e) => {
                if (e.target === e.currentTarget) handlePauseClick();
              }}
            >
              {/* Gradiente inferior para controles */}
              <div className="bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-12">
                {/* Barra de progreso */}
                <div
                  className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden mb-3 cursor-pointer group/progress hover:h-2.5 transition-all duration-200"
                  onClick={handleProgressClick}
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full relative transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-md opacity-0 group-hover/progress:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Controles inferiores */}
                <div className="flex items-center justify-between text-white">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handlePauseClick}
                      className="w-9 h-9 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                    >
                      <Pause className="w-5 h-5 fill-white" />
                    </button>
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="w-9 h-9 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                    >
                      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>
                    <span className="text-xs text-white/70">
                      {formatTime(progress)} / 10:00
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleShare}
                      className="w-9 h-9 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button className="w-9 h-9 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors">
                      <Maximize className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Info del video */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h1 className="text-white text-xl sm:text-2xl font-bold leading-tight">
              {video.title}
            </h1>
            <button
              onClick={handleShare}
              className="flex-shrink-0 w-10 h-10 rounded-full bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#aaa] hover:text-white hover:bg-[#2a2a2a] transition-all duration-300"
              title="Compartir"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[#aaa] text-sm">
            {SITE_CONFIG.name} &middot; Video #{video.id}
          </p>
        </div>

        {/* Separador */}
        <div className="h-px bg-white/10 mb-8" />

        {/* Videos relacionados */}
        <div className="mb-10">
          <h2
            className="text-xl font-bold mb-6"
            style={{
              background: "linear-gradient(135deg, #fff 0%, #ccc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Videos relacionados
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedVideos.map((rv) => (
              <div
                key={rv.id}
                onClick={() => handleRelatedClick(rv.id)}
                className="group relative overflow-hidden rounded-xl cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
                style={{ aspectRatio: "16/9", background: "#1a1a1a" }}
              >
                <img
                  src={rv.thumbnail}
                  alt={rv.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-[center_22%] transition-all duration-500 brightness-[0.85] group-hover:scale-110 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-white/95 to-white/85 rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                    <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                  <h3 className="text-white text-sm font-semibold leading-tight mb-1">
                    {rv.title}
                  </h3>
                  <p className="text-[#aaa] text-xs">Ver video</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Botón volver al inicio */}
        <div className="text-center mb-10">
          <a
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_24px_rgba(102,126,234,0.3)]"
          >
            <ArrowLeft className="w-4 h-4" />
            Ver todos los videos
          </a>
        </div>
      </div>

      {/* Botones flotantes */}
      <FloatingButtons />
    </div>
  );
}
