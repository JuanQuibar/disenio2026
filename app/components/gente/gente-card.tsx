import { EditorialImage } from "@/app/components/editorial-image";
import type { GenteStory } from "@/app/content/home-section-samples";

export function GenteListado({ stories }: { stories: readonly GenteStory[] }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {stories.map((story, index) => (
        <article
          key={index}
          className="news-portrait-card flex flex-col gap-2 rounded-md"
        >
          <div className="gente-card-media border border-gray-300 w-full aspect-[3/4] overflow-hidden object-cover rounded-md">
            <EditorialImage
              desktopSizes="(max-width: 1360px) 70vw, 900px"
              src={story.foto.src}
              alt={story.foto.alt}
              width={525}
              height={350}
              sizes="(max-width: 768px) 50vw, 33vw"
              className="gente-card-image w-full h-full object-cover"
            />
            <div aria-hidden="true" className="gente-card-gradient" />
          </div>
          <div className="gente-card-copy flex flex-col justify-center py-2">
            <h3 className="gente-card-title mb-1 font-serif text-headline-secondary-mobile text-gray-900">
              {story.title}
            </h3>
          </div>
        </article>
      ))}
    </div>
  );
}
