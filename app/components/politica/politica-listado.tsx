import { EditorialImage } from "@/app/components/editorial-image";
import type { LeadListItem } from "@/app/content/home-lead-list-samples";

export function PoliticaListado({ stories }: { stories: readonly LeadListItem[] }) {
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
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="w-3 h-3 text-gray-500"
                >
                  <path
                    fillRule="evenodd"
                    d="M11.013 2.513a1.75 1.75 0 0 1 2.475 2.474L6.226 12.25a2.751 2.751 0 0 1-.892.596l-2.047.848a.75.75 0 0 1-.98-.98l.848-2.047a2.75 2.75 0 0 1 .596-.892l7.262-7.261Z"
                    clipRule="evenodd"
                  />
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
