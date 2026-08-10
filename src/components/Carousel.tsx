import { useState, useRef, useEffect } from 'react';
import type { ProjectMedia } from '../data/projects';
import './Carousel.css';

export default function Carousel({ media }: { media: ProjectMedia[] }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const go = (next: number) => {
    const total = media.length;
    setIndex(((next % total) + total) % total);
  };

  useEffect(() => {
    if (media.length <= 1) return;
    const timer = setInterval(() => go(index + 1), 5500);
    return () => clearInterval(timer);
  }, [index, media.length]);

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50) go(index - 1);
    if (delta < -50) go(index + 1);
    touchStartX.current = null;
  }

  const current = media[index];

  return (
    <div className="carousel">
      <div
        className="carousel__viewport"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {current.type === 'video' ? (
          <video key={current.src} className="carousel__media" src={current.src} controls playsInline />
        ) : (
          <img key={current.src} className="carousel__media" src={current.src} alt={current.alt} />
        )}

        {media.length > 1 && (
          <>
            <button className="carousel__arrow carousel__arrow--left" onClick={() => go(index - 1)} aria-label="Anterior">
              ‹
            </button>
            <button className="carousel__arrow carousel__arrow--right" onClick={() => go(index + 1)} aria-label="Siguiente">
              ›
            </button>
          </>
        )}

        <span className="carousel__counter mono-tag">
          {String(index + 1).padStart(2, '0')} / {String(media.length).padStart(2, '0')}
        </span>
      </div>

      {media.length > 1 && (
        <div className="carousel__dots">
          {media.map((_, i) => (
            <button
              key={i}
              className={`carousel__dot ${i === index ? 'is-active' : ''}`}
              onClick={() => go(i)}
              aria-label={`Ir al elemento ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
