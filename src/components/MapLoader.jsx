// MapLoader.jsx

import React from "react";
import MapaSvg from "../assets/svg/mapa.svg?react";

export default function MapLoader() {
  return (
    // MUDANÇA AQUI: de "fixed inset-0 z-[9999]" para "absolute inset-0 z-30"
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#050B14] overflow-hidden">
      {/* Fundo estilizado (Grid de fundo) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"></div>

      {/* Efeito de Radar (Ondas expandindo) */}
      <div className="absolute flex items-center justify-center">
        <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border border-cyan-500/30 animate-[ping_6s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
        <div className="absolute w-[200px] h-[200px] md:w-[350px] md:h-[350px] rounded-full border border-blue-500/40 animate-[ping_5s_cubic-bezier(0,0,0.2,1)_infinite_1.5s]"></div>
        <div className="absolute w-[100px] h-[100px] md:w-[200px] md:h-[200px] rounded-full border border-indigo-400/50 animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite_3s]"></div>
      </div>

      {/* Container do Mapa (Flutuando e com Brilho) */}
      <div className="relative z-10 animate-[float_6s_ease-in-out_infinite] flex flex-col items-center">
        {/* Glow atrás do mapa */}
        <div className="absolute inset-0 bg-cyan-500 blur-[60px] opacity-40 animate-pulse rounded-full"></div>

        {/* O SVG do Mapa como Componente React */}
        <MapaSvg
          className="w-48 md:w-72 drop-shadow-[0_0_25px_rgba(34,211,238,0.8)] relative z-10 map-svg-container"
          aria-label="Carregando Mapa"
        />

        {/* Efeito de Scanline */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent w-full h-1/2 animate-[scan_4s_linear_infinite] pointer-events-none mix-blend-overlay"></div>
      </div>

      {/* Textos e Loading */}
      <div className="mt-16 z-10 flex flex-col items-center gap-4">
        <h1 className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 tracking-[0.2em] uppercase drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
          Mapa Epidemiológico
        </h1>

        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full backdrop-blur-md">
          <svg
            className="animate-spin h-5 w-5 text-cyan-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <p className="text-cyan-200/80 text-xs md:text-sm font-mono tracking-widest uppercase animate-pulse">
            Sincronizando dados territoriais...
          </p>
        </div>
      </div>

      {/* Keyframes CSS */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.03); }
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        .map-svg-container path {
          fill: none;
          stroke: #22d3ee;
          stroke-width: 2.5;
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: draw 4s ease-in-out forwards;
        }
        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}
