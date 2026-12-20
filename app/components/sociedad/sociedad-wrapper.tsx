import { SociedadListado, SociedadPrincipal } from "./sociedad-card";
import { sociedadSample } from "@/app/content/home-lead-list-samples";
import { EditorialLeadListLayout } from "@/app/components/news-shared/editorial-lead-list-layout";

export function SociedadWrapper() {
  return (
    <EditorialLeadListLayout
      id="sociedad"
      moduleName="sociedad"
      mobileTitle="Sociedad"
      desktopTitle="Sociedad & Comunidad"
      desktopMeta="Educación, Salud y Ciudad"
      lead={<SociedadPrincipal story={sociedadSample.lead} />}
      list={<SociedadListado stories={sociedadSample.list} />}
    />
  );
}
