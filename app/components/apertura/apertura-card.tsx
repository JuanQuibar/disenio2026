import { EditorialImage } from "@/app/components/editorial-image";
import { PencilIcon } from "@heroicons/react/16/solid";
import type { AperturaStory } from "@/app/content/home-editorial-samples";

interface AperturaCardProps {
  story: AperturaStory;
}

export function AperturaCard({ story }: AperturaCardProps) {
  return (
    <article className="news-opening-content rounded-card bg-white aspect-square border border-gray-300 shadow-editorial-panel hover:shadow-editorial-raised transition-shadow duration-300 pb-6">
      <div className="news-opening-media">
        <EditorialImage
          src={story.foto.src}
          alt={story.foto.alt}
          width={525}
          height={350}
          sizes="(max-width: 1023px) 100vw, (max-width: 1360px) 58vw, 794px"
          desktopSizes="(max-width: 1360px) 65vw, 900px"
          className="w-full h-auto rounded-t-card overflow-hidden object-cover aspect-4/3"
        />
      </div>
      <div className="news-opening-copy px-2 pt-2">
        <div className="news-opening-mobile-byline flex gap-1">
          <PencilIcon className="w-3 h-3 text-gray-500" />
          <p className="font-sans text-byline-compact text-gray-500 uppercase">
            {story.author}
          </p>
        </div>

        <p className="news-opening-desktop-category">
          {story.desktopCategory}
        </p>

        <h2 className="font-serif text-headline-opening-mobile">
          {story.title}
        </h2>
        <p className="pt-2 bajada font-sans">{story.summary}</p>

        <div className="news-opening-desktop-keys">
          <p>{story.keyPoints.title}</p>
          <ul>
            {story.keyPoints.items.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="news-opening-desktop-meta">
          <span className="news-opening-desktop-author uppercase">
            <PencilIcon aria-hidden="true" />
            {story.author}
          </span>
          <span>{story.desktopTag}</span>
        </div>
      </div>
    </article>
  );
}
