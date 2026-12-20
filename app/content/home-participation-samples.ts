import { editorialPhotos } from "./editorial-photos";
import type { HomeStory } from "./home-editorial-samples";
import {
  getCalibrationSummary,
  getCalibrationTitle,
} from "./typography-calibration";

export type SenatusStory = Pick<HomeStory, "title" | "summary" | "author">;

export const senatusSample = {
  videoStory: {
    title: getCalibrationTitle(5),
    summary: getCalibrationSummary(5),
    author: "Marcus Aurelius",
  },
  imageStory: {
    title: getCalibrationTitle(6),
    summary: getCalibrationSummary(6),
    author: "Marcus Aurelius",
  },
  videoFallback: editorialPhotos.senatusVideoFallback,
  photo: editorialPhotos.senatus,
};

export type PollResults = {
  question: string;
  totalVotes: number;
  options: readonly { text: string; percentage: number }[];
};

export const pollSample: PollResults = {
  question: "Quaestio de opinione publica: Lorem ipsum dolor sit amet?",
  totalVotes: 1245,
  options: [
    { text: "Optio Prima: Consectetur adipiscing elit", percentage: 45 },
    { text: "Optio Secunda: Sed do eiusmod tempor", percentage: 25 },
    { text: "Optio Tertia: Ut labore et dolore magna", percentage: 20 },
    { text: "Optio Quarta: Ut enim ad minim veniam", percentage: 10 },
  ],
};
