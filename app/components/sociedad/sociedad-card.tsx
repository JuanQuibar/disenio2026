import { EditorialImage } from "@/app/components/editorial-image";
import { PencilIcon } from "@heroicons/react/16/solid";
import type { HomeStory } from "@/app/content/home-editorial-samples";
import type { LeadListItem } from "@/app/content/home-lead-list-samples";

export function SociedadPrincipal({ story }: { story: HomeStory }) {
  return (
    <article className="editorial-lead-story mb-2">
      <div className="editorial-lead-story-media relative aspect-[3/2] w-full overflow-hidden rounded-card mb-2">
        <EditorialImage
          desktopSizes="(max-width: 1360px) 65vw, 760px"
          src={story.foto.src}
          alt={story.foto.alt}
          fill
          className="object-cover transition-transform duration-300"
          sizes="(max-width: 1023px) 100vw, (max-width: 1360px) 58vw, 730px"
        />
      </div>
      <div className="editorial-lead-story-body">
        <h2 className="editorial-lead-story-title font-serif text-headline-lead-mobile text-gray-900 mb-1 transition-colors">
          {story.title}
        </h2>
        <p className="editorial-lead-story-summary font-sans bajada mb-2">
          {story.summary}
        </p>
        <div className="editorial-story-author flex items-center gap-1">
          <PencilIcon className="w-3 h-3 text-gray-500" />
          <p className="font-sans text-byline-compact text-gray-500 uppercase">
            {story.author}
          </p>
        </div>
      </div>
    </article>
  );
}

export function SociedadListado({ stories }: { stories: readonly LeadListItem[] }) {
  return (
    <div className="editorial-side-list news-story-list flex flex-col">
      {stories.map((story, index) => (
        <article
          key={index}
          className={`editorial-side-card news-story-item flex gap-3 py-3 transition-colors ${
            index !== stories.length - 1 ? "border-b border-gray-200" : ""
          }`}
        >
          <div className="editorial-side-card-media relative w-24 h-24 flex-shrink-0 overflow-hidden rounded-card">
            <EditorialImage
              desktopSizes="200px"
              src={story.foto.src}
              alt={story.foto.alt}
              fill
              className="object-cover transition-transform duration-300"
              sizes="(max-width: 1023px) 96px, 112px"
            />
          </div>
          <div className="editorial-side-card-content flex min-w-0 flex-col justify-center">
            <span className="editorial-side-card-category hidden lg:block">
              {story.category}
            </span>
            <h3 className="editorial-side-card-title font-serif text-headline-secondary-mobile text-gray-900 mb-1 transition-colors">
              {story.title}
            </h3>
            {story.author && (
              <div className="editorial-story-author flex items-center gap-1 mt-1">
                <PencilIcon className="w-3 h-3 text-gray-500" />
                <p className="font-sans text-byline-compact text-gray-500 uppercase">
                  {story.author}
                </p>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
