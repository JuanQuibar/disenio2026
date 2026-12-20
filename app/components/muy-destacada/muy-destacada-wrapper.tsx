import { coverageSample } from "@/app/content/home-coverage-sample";
import { fetchPexelsVideoById } from "@/app/services/fetchs";
import { MuyDestacada } from "./muy-destacada";

export async function MuyDestacadaWrapper() {
  const [videoUrl] = await fetchPexelsVideoById(coverageSample.pexelsVideoId);
  if (!videoUrl) {
    return null;
  }

  return <MuyDestacada story={coverageSample.story} videoUrl={videoUrl} />;
}
