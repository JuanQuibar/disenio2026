import { editorialPhotos } from "./editorial-photos";
import type { HomeStory } from "./home-editorial-samples";
import {
  getCalibrationSummary,
  getCalibrationTitle,
} from "./typography-calibration";

export type LeadListItem = Pick<HomeStory, "foto" | "title"> & {
  category: string;
  author?: string;
};

export type CrimenLeadStory = HomeStory & { href: string };

function createLead(foto: HomeStory["foto"], author: string): HomeStory {
  return {
    foto,
    author,
    title: getCalibrationTitle(0),
    summary: getCalibrationSummary(0),
  };
}

export function createLeadListSamples(
  photos: readonly HomeStory["foto"][],
  metadata: readonly Pick<LeadListItem, "category" | "author">[],
  firstTitleIndex: number,
): LeadListItem[] {
  return metadata.map((item, index) => ({
    ...item,
    foto: photos[index],
    title: getCalibrationTitle(firstTitleIndex + index),
  }));
}

export const politicaSample = {
  lead: createLead(editorialPhotos.politica, "Analía Doña"),
  list: createLeadListSamples(
    editorialPhotos.politicaListado,
    [
      { category: "Coparticipación" },
      { category: "Congreso Nacional", author: "Julián Imazio" },
      { category: "Poder Judicial" },
      { category: "Municipios", author: "Rosana Villegas" },
    ],
    1,
  ),
};

export const sociedadSample = {
  lead: createLead(editorialPhotos.sociedad, "Soledad Segade"),
  list: createLeadListSamples(
    editorialPhotos.sociedadListado,
    [
      { category: "Salud Pública", author: "Daniel Calivares" },
      { category: "Biodiversidad" },
      { category: "Educación", author: "Miguel Guayama" },
      { category: "Patrimonio" },
    ],
    1,
  ),
};

export const crimenSample = {
  lead: {
    ...createLead(editorialPhotos.crimen, "Analía Doña"),
    href: "/detalle-nota",
  } satisfies CrimenLeadStory,
  list: createLeadListSamples(
    editorialPhotos.crimenListado,
    [
      { category: "Polo Judicial" },
      { category: "Operativo Regional", author: "Julián Imazio" },
      { category: "Peritajes Forenses" },
      { category: "Poder Judicial", author: "Rosana Villegas" },
    ],
    1,
  ),
};
