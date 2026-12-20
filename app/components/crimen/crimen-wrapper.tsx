import { CrimenPrincipal } from "./crimen-principal";
import { CrimenListado } from "./crimen-listado";
import { crimenSample } from "@/app/content/home-lead-list-samples";
import { EditorialLeadListLayout } from "@/app/components/news-shared/editorial-lead-list-layout";

export function CrimenWrapper() {
  return (
    <EditorialLeadListLayout
      id="crimen"
      moduleName="crimen"
      mobileTitle="Crimen"
      desktopTitle="Crimen & Policiales"
      desktopMeta="Investigación y Justicia"
      tone="crime"
      lead={<CrimenPrincipal story={crimenSample.lead} />}
      list={<CrimenListado stories={crimenSample.list} />}
    />
  );
}
