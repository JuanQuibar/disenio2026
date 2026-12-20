import { EditorialImage } from "@/app/components/editorial-image";
import { PencilIcon } from "@heroicons/react/16/solid";
import Link from "next/link";
import type { CrimenLeadStory } from "@/app/content/home-lead-list-samples";

export function CrimenPrincipal({ story }: { story: CrimenLeadStory }) {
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
        <Link href={story.href}>
          <h2 className="editorial-lead-story-title font-serif text-headline-lead-mobile text-gray-900 mb-1 transition-colors">
            {story.title}
          </h2>
        </Link>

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
