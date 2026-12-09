import React from "react";
import MapaSvg from "../assets/svg/mapa.svg?react";

export default function MapLoader() {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#050B14]/95 backdrop-blur-sm overflow-hidden px-4">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30"></div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="w-[150vmax] h-[150vmax] rounded-full border border-cyan-500/10 animate-[ping_6s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
        <div className="absolute w-[100vmax] h-[100vmax] rounded-full border border-blue-500/10 animate-[ping_5s_cubic-bezier(0,0,0.2,1)_infinite_1.5s]"></div>
        <div className="absolute w-[50vmax] h-[50vmax] rounded-full border border-indigo-400/10 animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite_3s]"></div>
      </div>

      <div className="absolute inset-0 pointer-events-none mix-blend-overlay overflow-hidden">
        <div className="w-full h-[20%] bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent animate-[scan_5s_linear_infinite]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center gap-6 md:gap-10 w-full max-w-4xl">
        <div className="relative animate-[float_6s_ease-in-out_infinite] flex items-center justify-center w-full">
          <div className="absolute inset-0 bg-cyan-500 blur-[60px] opacity-20 animate-pulse rounded-full w-1/2 h-1/2 m-auto"></div>

          <MapaSvg
            className="w-auto h-auto max-w-[280px] md:max-w-[350px] max-h-[40vh] drop-shadow-[0_0_25px_rgba(34,211,238,0.6)] relative z-10 map-svg-container"
            aria-label="Carregando Mapa"
          />
        </div>

        <div className="flex flex-col items-center gap-4 text-center w-full">
          <h1 className="text-xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 tracking-[0.2em] uppercase drop-shadow-[0_0_10px_rgba(34,211,238,0.5)] leading-tight">
            Mapa Epidemiológico
          </h1>

          <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 md:px-6 md:py-3 rounded-full backdrop-blur-md">
            <svg
              className="animate-spin h-4 w-4 md:h-5 md:w-5 text-cyan-400"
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
            <p className="text-cyan-200/80 text-[10px] md:text-sm font-mono tracking-widest uppercase animate-pulse">
              Sincronizando dados...
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-15px) scale(1.02); }
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(500%); }
        }
        @keyframes fadeInMap {
          from { opacity: 0; transform: scale(0.9) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .map-svg-container {
          animation: fadeInMap 2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .map-svg-container .faixa1 polygon { fill: #67e8f9 !important; stroke: #67e8f9 !important; }
        .map-svg-container .faixa2 polygon { fill: #22d3ee !important; stroke: #22d3ee !important; }
        .map-svg-container .faixa3 polygon { fill: #0ea5e9 !important; stroke: #0ea5e9 !important; }
        .map-svg-container .faixa4 polygon { fill: #0284c7 !important; stroke: #0284c7 !important; }
        .map-svg-container #marcador path:first-child {
          fill: #f43f5e !important;
          stroke: #f43f5e !important;
        }
        .map-svg-container #marcador path:last-child {
          fill: #ffffff !important;
          stroke: #ffffff !important;
        }
      `}</style>
    </div>
  );
}
