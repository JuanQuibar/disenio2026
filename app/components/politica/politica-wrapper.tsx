import { PoliticaPrincipal } from "./politica-principal";
import { PoliticaListado } from "./politica-listado";
import { politicaSample } from "@/app/content/home-lead-list-samples";
import { EditorialLeadListLayout } from "@/app/components/news-shared/editorial-lead-list-layout";

export function PoliticaWrapper() {
  return (
    <EditorialLeadListLayout
      id="politica"
      moduleName="politica"
      mobileTitle="Política"
      desktopTitle="Política & Gobierno"
      desktopMeta="Legislatura y Poder Ejecutivo"
      lead={<PoliticaPrincipal story={politicaSample.lead} />}
      list={<PoliticaListado stories={politicaSample.list} />}
    />
  );
}
