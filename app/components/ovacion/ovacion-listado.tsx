import { EditorialImage } from "@/app/components/editorial-image";
import type { LeadListItem } from "@/app/content/home-lead-list-samples";

export function OvacionListado({ stories }: { stories: readonly LeadListItem[] }) {
  return (
    <div className="news-story-list flex flex-col">
      {stories.map((story, index) => (
        <article
          key={index}
          className={`news-story-item flex gap-3 py-3 ${
            index !== stories.length - 1 ? "border-b border-gray-200" : ""
          }`}
        >
          <div className="news-ovacion-list-image relative w-30 aspect-[3/2] flex-shrink-0 overflow-hidden rounded-md">
            <EditorialImage
              desktopSizes="260px"
              src={story.foto.src}
              alt={story.foto.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1023px) 120px, 240px"
            />
          </div>
          <div className="news-ovacion-list-copy flex flex-col justify-center">
            <p className="news-ovacion-kicker hidden lg:block">
              {story.category}
            </p>
            <h3 className="font-sans text-headline-sports-list-mobile text-gray-900 mb-1">
              {story.title}
            </h3>

            {story.author && (
              <div className="flex items-center gap-1 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3 text-gray-500">
                  <path fillRule="evenodd" d="M11.013 2.513a1.75 1.75 0 0 1 2.475 2.474L6.226 12.25a2.751 2.751 0 0 1-.892.596l-2.047.848a.75.75 0 0 1-.98-.98l.848-2.047a2.75 2.75 0 0 1 .596-.892l7.262-7.261Z" clipRule="evenodd" />
                </svg>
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
