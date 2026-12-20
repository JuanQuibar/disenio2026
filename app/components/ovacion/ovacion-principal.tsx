import { EditorialImage } from "@/app/components/editorial-image";
import { PencilIcon } from "@heroicons/react/16/solid";
import type { OvacionLeadStory } from "@/app/content/home-section-samples";

export function OvacionPrincipal({ story }: { story: OvacionLeadStory }) {
  return (
    <div className="news-ovacion-principal mb-2">
      <div className="news-ovacion-main-image relative aspect-[4/3] w-full overflow-hidden rounded-md mb-2">
        <EditorialImage
          desktopSizes="(max-width: 1360px) 65vw, 840px"
          src={story.foto.src}
          alt={story.foto.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="">
        <p className="news-ovacion-kicker hidden lg:block">
          {story.kicker}
        </p>
        <h2 className="font-sans text-headline-sports-mobile text-gray-900 mb-1">
          {story.title}
        </h2>

        <p className="news-ovacion-summary font-sans bajada mb-2">
          {story.summary}
        </p>

        <div className="news-ovacion-byline flex items-center gap-1">
          <PencilIcon className="w-3 h-3 text-gray-500" />
          <p className="font-sans text-byline-compact text-gray-500 uppercase">
            {story.author}
          </p>
        </div>
      </div>
    </div>
  );
}
