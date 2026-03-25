/*
 * DESIGN: Dark Grid Industrial
 * - Fondo: degradado oscuro #0a0a0a → #1a1a1a
 * - Grid: 3 columnas desktop, 2 tablet, 1 móvil
 * - Header centrado con título gradiente blanco
 * - Footer con copyright y enlaces
 */

import { useState, useEffect } from "react";
import { Film } from "lucide-react";
import VideoCard from "@/components/VideoCard";
import Pagination from "@/components/Pagination";
import FloatingButtons from "@/components/FloatingButtons";
import { videos, SITE_CONFIG, SOCIAL_LINKS } from "@/lib/videoData";

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const videosPerPage = SITE_CONFIG.videosPerPage;
  const totalPages = Math.ceil(videos.length / videosPerPage);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const page = parseInt(params.get("page") || "1", 10);
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  }, [totalPages]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
    const url = new URL(window.location.href);
    if (page === 1) {
      url.searchParams.delete("page");
    } else {
      url.searchParams.set("page", page.toString());
    }
    window.history.pushState({}, "", url.toString());
  };

  const startIndex = (currentPage - 1) * videosPerPage;
  const currentVideos = videos.slice(startIndex, startIndex + videosPerPage);

  return (
    <div
      className="min-h-screen flex flex-col overflow-x-hidden"
      style={{
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
      }}
    >
      {/* Header */}
      <header className="w-full py-8 sm:py-12 px-4 sm:px-5">
        <div className="max-w-[1400px] mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center shadow-[0_4px_20px_rgba(102,126,234,0.3)]">
              <Film className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            </div>
            <h1
              className="text-3xl sm:text-4xl lg:text-[2.8rem] font-extrabold tracking-tight"
              style={{
                background: "linear-gradient(135deg, #fff 0%, #ccc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {SITE_CONFIG.name}
            </h1>
          </div>
          <p className="text-[#888] text-base sm:text-lg max-w-xl mx-auto">
            {SITE_CONFIG.subtitle}
          </p>
          <div className="mt-4 w-20 h-1 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full mx-auto" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-5 pb-5">
        <div className="max-w-[1400px] mx-auto">
          {/* Grid de videos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {currentVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>

          {/* Paginación */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalVideos={videos.length}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 px-4 sm:px-5 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
                <Film className="w-4 h-4 text-white" />
              </div>
              <span className="text-white/60 text-sm font-medium">
                {SITE_CONFIG.name}
              </span>
            </div>

            <div className="flex items-center gap-5">
              <a
                href={SOCIAL_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-[#0088cc] transition-colors text-sm"
              >
                Telegram
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-[#25D366] transition-colors text-sm"
              >
                WhatsApp
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-[#1877F2] transition-colors text-sm"
              >
                Facebook
              </a>
            </div>

            <p className="text-white/30 text-xs">
              &copy; {new Date().getFullYear()} {SITE_CONFIG.name}
            </p>
          </div>
        </div>
      </footer>

      {/* Botones flotantes de redes sociales */}
      <FloatingButtons />
    </div>
  );
}
