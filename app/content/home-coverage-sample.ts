import type { HomeStory } from "./home-editorial-samples";
import {
  getCalibrationSummary,
  getCalibrationTitle,
} from "./typography-calibration";

type CoverageRelatedStory = Pick<HomeStory, "title" | "summary"> & {
  mobileCategory: string;
  desktopCategory: string;
  author?: string;
};

export type CoverageStory = Pick<HomeStory, "title" | "summary" | "author"> & {
  live: { mobileLabel: string; desktopLabel: string };
  coverageLabel: string;
  transmissionLabel: string;
  editionLabel: string;
  videoDescription: string;
  related: readonly CoverageRelatedStory[];
};

export const coverageSample = {
  pexelsVideoId: 34634812,
  story: {
    title: getCalibrationTitle(0),
    summary: getCalibrationSummary(0),
    author: "Natalia Sosa Abagianos",
    live: { mobileLabel: "LIVE", desktopLabel: "EN VIVO" },
    coverageLabel: "COBERTURA EXTRAORDINARIA • URGENCIA REGIONAL",
    transmissionLabel: "Mendoza • Transmisión Simultánea HD",
    editionLabel: "EDICIÓN ESPECIAL",
    videoDescription: "Ejercicio de entrenamiento militar en un bosque denso",
    related: [
      {
        mobileCategory: "Oqua pronobis",
        desktopCategory: "Vialidad Provincial",
        title: getCalibrationTitle(1),
        summary: getCalibrationSummary(1),
      },
      {
        mobileCategory: "Pectrom dicta",
        desktopCategory: "Mendoza & Región",
        title: getCalibrationTitle(2),
        summary: getCalibrationSummary(2),
        author: "Facundo García",
      },
    ],
  } satisfies CoverageStory,
};
