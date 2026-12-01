"use client";

import { Children, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MobileTiltCardStackProps {
  children: ReactNode;
  label: string;
}

export default function MobileTiltCardStack({ children, label }: MobileTiltCardStackProps) {
  const cards = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const currentIndex = cards.length > 0 ? activeIndex % cards.length : 0;

  const moveCard = (direction: number) => {
    const track = trackRef.current;
    if (!track || cards.length < 2) return;

    const nextIndex = (currentIndex + direction + cards.length) % cards.length;
    const nextCard = track.children[nextIndex] as HTMLElement | undefined;
    if (!nextCard) return;

    const trackBounds = track.getBoundingClientRect();
    const cardBounds = nextCard.getBoundingClientRect();
    const trackCenter = trackBounds.left + track.clientWidth / 2;
    const cardCenter = cardBounds.left + cardBounds.width / 2;
    track.scrollBy({ left: cardCenter - trackCenter, behavior: "smooth" });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const trackBounds = track.getBoundingClientRect();
    const trackCenter = trackBounds.left + track.clientWidth / 2;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, index) => {
      const card = child as HTMLElement;
      const cardBounds = card.getBoundingClientRect();
      const cardCenter = cardBounds.left + cardBounds.width / 2;
      const distance = Math.abs(trackCenter - cardCenter);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    setActiveIndex((index) => (index === nearestIndex ? index : nearestIndex));
  };

  if (cards.length === 0) return null;

  return (
    <div
      className="sm:hidden mb-8"
      role="region"
      aria-label={label}
      aria-roledescription="carousel"
    >
      <div className="mb-3 flex items-center justify-between gap-3 px-1">
        <p className="text-sm font-medium text-gray-600">Geser kartu untuk melihat menu lain</p>
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-sm tabular-nums text-gray-500" aria-live="polite">
            {currentIndex + 1} / {cards.length}
          </span>
          <button
            type="button"
            aria-label="Kartu sebelumnya"
            onClick={() => moveCard(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Kartu berikutnya"
            onClick={() => moveCard(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm active:scale-95"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="-mx-4 relative flex w-[calc(100%+2rem)] snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-5 pb-6 [&::-webkit-scrollbar]:hidden"
        onScroll={handleScroll}
      >
        {cards.map((card, index) => {
          const offset = (index - currentIndex + cards.length) % cards.length;
          const transform =
            offset === 0
              ? "rotate(-1deg)"
              : offset === 1
                ? "rotate(3deg) scale(.96)"
                : "rotate(-4deg) scale(.92)";

          return (
            <div
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`Kartu ${index + 1} dari ${cards.length}`}
              aria-hidden={index !== currentIndex}
              className={`relative w-[82vw] max-w-104 shrink-0 snap-center origin-center transition-transform duration-300 ${
                index === 0 ? "" : "-ml-12"
              }`}
              style={{ transform, zIndex: cards.length - offset }}
            >
              {card}
            </div>
          );
        })}
      </div>
    </div>
  );
}
