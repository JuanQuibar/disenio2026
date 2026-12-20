import type { OpinionStory } from "@/app/content/home-section-samples";
import { OpinionCard } from "./opinion-card";

export function OpinionListado({ opinions }: { opinions: readonly OpinionStory[] }) {
  return (
    <div className="opinion-grid grid grid-cols-2 md:grid-cols-4 gap-4">
      {opinions.map((opinion) => (
        <OpinionCard key={opinion.author} {...opinion} />
      ))}
    </div>
  );
}
