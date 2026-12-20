import type { PollResults } from "@/app/content/home-participation-samples";

export function EncuestaCard({ results }: { results: PollResults }) {
  return (
    <div className="encuesta-card bg-white rounded-panel shadow-editorial-panel p-6 border border-gray-200">
      <div className="participacion-desktop-header encuesta-desktop-header">
        <div className="participacion-desktop-header-main">
          <svg
            aria-hidden="true"
            className="participacion-desktop-header-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M4 19V9m5 10V5m5 14v-7m5 7V3" />
            <path d="M2.5 21h19" />
          </svg>
          <h2>LA ENCUESTA DE HOY</h2>
        </div>
        <span>SONDEO EXCLUSIVO</span>
      </div>

      <h3 className="encuesta-question font-sans text-xl font-bold text-gray-900 mb-2 leading-tight">
        {results.question}
      </h3>
      <p className="encuesta-total encuesta-total-mobile text-xs text-gray-500 mb-6 uppercase tracking-wider font-sans">
        Total de votos: {results.totalVotes}
      </p>

      <div className="encuesta-options space-y-4">
        {results.options.map((option, index) => (
          <div
            key={index}
            className="encuesta-option relative group cursor-pointer"
          >
            {/* Label y Porcentaje */}
            <div className="flex justify-between items-end mb-1">
              <span className="text-sm font-medium font-sans text-gray-700 group-hover:text-[#1c69a8] transition-colors">
                {option.text}
              </span>
              <span className="text-sm font-sans font-bold text-gray-900">
                {option.percentage}%
              </span>
            </div>

            {/* Barra de progreso background */}
            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
              {/* Barra de progreso fill */}
              <div
                className="h-2.5 rounded-full bg-[#1c69a8] opacity-80 group-hover:opacity-100 transition-all duration-500"
                style={{ width: `${option.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="encuesta-footer mt-6 flex justify-end">
        <p className="encuesta-total encuesta-total-desktop">
          Total de votos: {results.totalVotes}
        </p>
        <button className="encuesta-history-button text-xs font-bold text-[#1c69a8] font-sans uppercase tracking-wider hover:underline">
          Ver resultados anteriores
        </button>
      </div>
    </div>
  );
}
