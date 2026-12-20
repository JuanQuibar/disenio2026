"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { HomeStory } from "@/app/content/home-editorial-samples";
import { CardPrincipales } from "./card-principales";

export function CarruselSwiper({
  stories,
}: {
  stories: readonly HomeStory[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="news-principales-carousel relative mb-6">
      <Swiper
        modules={[Grid, Pagination]}
        spaceBetween={16}
        slidesPerView={1}
        grid={{ rows: 1 }}
        breakpoints={{
          1024: {
            slidesPerView: 2,
            spaceBetween: 24,
            grid: { rows: 3, fill: "row" },
          },
        }}
        pagination={false}
        loop={false}
        simulateTouch={true}
        grabCursor={true}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.activeIndex);
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {stories.map((story, index) => (
          <SwiperSlide key={index}>
            <CardPrincipales story={story} priority={index === 0} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div
        className="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal -mb-8"
        role="group"
        aria-label="Paginación de Principales"
      >
        {stories.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Mostrar noticia ${index + 1} de ${stories.length}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className={`
              swiper-pagination-bullet
              ${index === activeIndex ? "swiper-pagination-bullet-active" : ""}
            `}
            onClick={() => swiperRef.current?.slideTo(index)}
          />
        ))}
      </div>
    </div>
  );
}
