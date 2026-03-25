/*
 * DESIGN: Dark Grid Industrial
 * - Paginación con botones oscuros y acento violeta-azul
 * - Hover con elevación sutil
 * - Botón activo con gradiente #667eea → #764ba2
 */

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalVideos: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  totalVideos,
  onPageChange,
}: PaginationProps) {
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);

      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="mt-10 mb-10 w-full">
      <div className="flex justify-center items-center gap-2 flex-wrap mb-5">
        {/* Botón Anterior */}
        {currentPage > 1 && (
          <button
            onClick={() => onPageChange(currentPage - 1)}
            className="inline-flex items-center justify-center gap-1 px-4 h-11 min-w-[44px] bg-[#1a1a1a] text-white rounded-lg font-medium transition-all duration-300 border border-white/10 hover:bg-[#2a2a2a] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0 active:bg-[#333]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Anterior</span>
          </button>
        )}

        {/* Números de página */}
        <div className="flex gap-2 items-center flex-wrap justify-center">
          {getPageNumbers().map((page, idx) =>
            page === "..." ? (
              <span key={`dots-${idx}`} className="text-[#aaa] px-2">
                ...
              </span>
            ) : (
              <button
                key={page}
                onClick={() => onPageChange(page as number)}
                className={`inline-flex items-center justify-center px-4 h-11 min-w-[44px] rounded-lg font-medium transition-all duration-300 border select-none ${
                  currentPage === page
                    ? "bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white border-transparent cursor-default"
                    : "bg-[#1a1a1a] text-white border-white/10 hover:bg-[#2a2a2a] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0 active:bg-[#333] cursor-pointer"
                }`}
              >
                {page}
              </button>
            )
          )}
        </div>

        {/* Botón Siguiente */}
        {currentPage < totalPages && (
          <button
            onClick={() => onPageChange(currentPage + 1)}
            className="inline-flex items-center justify-center gap-1 px-4 h-11 min-w-[44px] bg-[#1a1a1a] text-white rounded-lg font-medium transition-all duration-300 border border-white/10 hover:bg-[#2a2a2a] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0 active:bg-[#333]"
          >
            <span className="hidden sm:inline">Siguiente</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Info de paginación */}
      <div className="text-center text-[#aaa] text-sm">
        <p>
          Página {currentPage} de {totalPages} ({totalVideos} videos)
        </p>
      </div>
    </div>
  );
}
