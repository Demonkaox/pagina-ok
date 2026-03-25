import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      style={{
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
      }}
    >
      <h1
        className="text-6xl sm:text-8xl font-bold mb-4"
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        404
      </h1>
      <h2 className="text-white text-xl sm:text-2xl font-semibold mb-3">
        Página no encontrada
      </h2>
      <p className="text-[#aaa] text-base mb-8 max-w-md">
        Lo sentimos, la página que buscas no existe o ha sido movida.
      </p>
      <a
        href="/"
        className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_24px_rgba(102,126,234,0.3)]"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </a>
    </div>
  );
}
