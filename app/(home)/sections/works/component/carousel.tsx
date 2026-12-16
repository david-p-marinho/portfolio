"use client";

import { type ReactNode, useMemo } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

interface CarouselProps {
  items: ReactNode[];
}

export function Carousel({ items }: CarouselProps) {
  const plugins = useMemo(
    () => [
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
      }),
    ],
    []
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: items.length > 1,
      align: "start",
    },
    plugins
  );

  return (
    <div className="w-full overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {items.map((item, index) => (
          <div
            key={index}
            className="min-w-0 flex-[0_0_100%]"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}