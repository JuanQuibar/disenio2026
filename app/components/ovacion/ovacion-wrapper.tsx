import Image from "next/image";
import { OvacionPrincipal } from "./ovacion-principal";
import { OvacionListado } from "./ovacion-listado";
import { OvacionAgenda } from "./ovacion-agenda";
import { ovacionSample } from "@/app/content/home-section-samples";

export function OvacionWrapper() {
  return (
    <section
      id="ovacion"
      data-home-module="ovacion"
      className="news-module ovacion-integrated mb-4 border-t-2 separadores pb-2 pt-2"
    >
      <div className="news-section-heading flex items-center justify-between pb-2 pr-2 relative">
        {/* Logo Ovación a la izquierda */}
        <div className="news-ovacion-logo w-20 md:w-48">
          <Image
            src="/LOGO-OVACION.svg"
            alt="Ovación"
            width={193}
            height={40}
            className="object-contain object-left w-full h-auto"
            style={{ width: "auto", height: "auto" }}
          />
        </div>

        <aside
          className="news-ovacion-ticker"
          aria-label="Actualidad deportiva"
        >
          <div className="news-ovacion-ticker-track">
            {[false, true].map((duplicate) => (
              <span
                key={duplicate ? "ticker-copy" : "ticker-original"}
                className="news-ovacion-ticker-group"
                aria-hidden={duplicate || undefined}
              >
                {ovacionSample.ticker.map((item) => (
                  <span
                    key={`${duplicate ? "copy" : "original"}-${item.kicker}`}
                    className="news-ovacion-ticker-item"
                  >
                    <span className="news-ovacion-ticker-dot" />
                    <strong>{item.kicker}</strong>
                    <span>{item.text}</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </aside>
      </div>

      <div className="news-ovacion-card p-2 mt-2 bg-white rounded-panel shadow-editorial-panel">
        <OvacionAgenda />
        <div className="news-ovacion-content">
          <div className="news-ovacion-main">
            <OvacionPrincipal story={ovacionSample.lead} />
          </div>
          <div className="news-ovacion-divider my-2 border-t border-gray-200"></div>
          <div className="news-ovacion-list">
            <OvacionListado stories={ovacionSample.list} />
          </div>
        </div>
      </div>
    </section>
  );
}
