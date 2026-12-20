import { editorialPhotos } from "./editorial-photos";
import type { HomeStory } from "./home-editorial-samples";
import { createLeadListSamples } from "./home-lead-list-samples";
import {
  getCalibrationSummary,
  getCalibrationTitle,
  getOpinionCalibrationTitles,
} from "./typography-calibration";

export type GenteStory = Pick<HomeStory, "foto" | "title">;

export type OpinionStory = {
  author: string;
  imageSrc: string;
  title: string;
  desktopKicker: string;
  desktopTitle: string;
};

export type OvacionLeadStory = HomeStory & { kicker: string };

export const genteSamples: readonly GenteStory[] = editorialPhotos.gente.map(
  (foto, index) => ({ foto, title: getCalibrationTitle(index + 4) }),
);

export const opinionSamples: readonly OpinionStory[] = [
  {
    author: "Juan Quibar",
    imageSrc: "/cara1.png",
    desktopKicker: "Panorama Político",
  },
  {
    author: "Paola Alé",
    imageSrc: "/cara3.png",
    desktopKicker: "Sociedad & Derechos",
  },
  {
    author: "Pablo Philippens",
    imageSrc: "/cara2.png",
    desktopKicker: "Economía & Negocios",
  },
  {
    author: "Paola Piquer",
    imageSrc: "/cara4.png",
    desktopKicker: "Cultura Cuyo",
  },
].map((sample, index) => ({ ...sample, ...getOpinionCalibrationTitles(index) }));

export const ovacionSample = {
  lead: {
    foto: editorialPhotos.ovacion,
    title: getCalibrationTitle(8),
    summary: getCalibrationSummary(8),
    author: "Analía Doña",
    kicker: "INDEPENDIENTE RIVADAVIA",
  } satisfies OvacionLeadStory,
  list: createLeadListSamples(
    editorialPhotos.ovacionListado,
    [
      { category: "COPA ARGENTINA" },
      { category: "MERCADO DE PASES", author: "Julián Imazio" },
      { category: "LIGA PROFESIONAL" },
      { category: "FÚTBOL INTERNACIONAL", author: "Rosana Villegas" },
    ],
    9,
  ),
  ticker: [
    {
      kicker: "INDEPENDIENTE RIVADAVIA",
      text: "prepara su próximo desafío",
    },
    {
      kicker: "COPA ARGENTINA",
      text: "se define el cuadro de la nueva ronda",
    },
    {
      kicker: "MERCADO DE PASES",
      text: "últimas novedades de los equipos mendocinos",
    },
    {
      kicker: "LIGA PROFESIONAL",
      text: "resultados y posiciones actualizadas",
    },
  ],
};

export const ultimasSamples = createLeadListSamples(
  editorialPhotos.ultimas,
  [
    { category: "LOREM IPSUM" },
    { category: "DOLOR SIT" },
    { category: "AMET CONSECTETUR", author: "María González" },
    { category: "ADIPISCING ELIT" },
    { category: "SED EIUSMOD", author: "Carlos Pérez" },
    { category: "TEMPOR INCIDIDUNT" },
    { category: "UT LABORE" },
    { category: "DOLORE MAGNA", author: "Laura Martínez" },
    { category: "ALIQUA ENIM" },
    { category: "MINIM VENIAM", author: "Diego Sánchez" },
  ],
  0,
);
