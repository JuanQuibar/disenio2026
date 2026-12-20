import { EditorialImage } from "@/app/components/editorial-image";
import { PencilIcon } from "@heroicons/react/16/solid";
import type { HomeStory } from "@/app/content/home-editorial-samples";

interface CardPrincipalesProps {
  story: HomeStory;
  priority?: boolean;
}

export function CardPrincipales({
  story,
  priority = false,
}: CardPrincipalesProps) {
  return (
    <article className="news-principales-card rounded-card bg-white aspect-square border border-gray-300 shadow-editorial-panel hover:shadow-editorial-raised transition-shadow duration-300 pb-6">
      <div className="news-principales-card-media">
        <EditorialImage
          desktopSizes="(max-width: 1360px) 45vw, 570px"
          src={story.foto.src}
          alt={story.foto.alt}
          width={525}
          height={350}
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="w-full h-auto rounded-t-card overflow-hidden object-cover aspect-4/3"
        />
      </div>
      <div className="news-principales-card-body px-2 pt-2">
        <h2 className="font-serif text-headline-grid-mobile">
          {story.title}
        </h2>
        <p className="news-principales-card-summary pt-2 bajada font-sans">
          {story.summary}
        </p>
        <div className="news-principales-card-byline flex items-center gap-1 pt-2">
          <PencilIcon className="w-3 h-3 text-gray-500" />
          <p className="font-sans text-byline-compact text-gray-500 uppercase">
            {story.author}
          </p>
        </div>
      </div>
    </article>
  );
}
