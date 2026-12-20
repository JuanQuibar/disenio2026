import { editorialPhotos } from "./editorial-photos";
import {
  getCalibrationSummary,
  getCalibrationTitle,
} from "./typography-calibration";

export type HomeStory = {
  foto: { src: string; alt: string };
  title: string;
  summary: string;
  author: string;
};

export type AperturaStory = HomeStory & {
  desktopCategory: string;
  desktopTag: string;
  keyPoints: { title: string; items: readonly string[] };
};

export const aperturaSample: AperturaStory = {
  foto: editorialPhotos.apertura,
  title: getCalibrationTitle(3),
  summary: getCalibrationSummary(3),
  author: "Gustavo de Marinis",
  desktopCategory: "DECISIÓN ESTRATÉGICA REGIONAL",
  desktopTag: "INFORME ESPECIAL",
  keyPoints: {
    title: "Claves de la resolución ministerial:",
    items: [
      "Licitación pública de 14 compuertas automatizadas telemétricas en mayo",
      "Incentivos fiscales a fincas con tecnificación de riego por goteo certificado",
      "Monitoreo de glaciares satelital conjunto con IANIGLA-CONICET",
    ],
  },
};

export function createPrincipalesSample(
  { src, alt }: HomeStory["foto"],
  index: number,
): HomeStory {
  return {
    foto: { src, alt },
    title: getCalibrationTitle(index + 4),
    summary: getCalibrationSummary(index + 4),
    author: "Sara González",
  };
}

export const principalesSamples = editorialPhotos.principales.map(
  createPrincipalesSample,
);
