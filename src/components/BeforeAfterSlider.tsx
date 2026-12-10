import React, { useCallback, useRef, useState } from 'react';
import { ResilientImage } from '@/src/components/ResilientImage';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  title: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeSrc,
  afterSrc,
  title,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [position, setPosition] = useState(50);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const clamped = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((clamped / rect.width) * 100);
  }, []);

  return (
    <div
      ref={containerRef}
      role="slider"
      aria-label={`Before and after comparison for ${title}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 5));
        if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 5));
      }}
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) {
          updateFromClientX(e.clientX);
        }
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      className="relative w-full aspect-[4/3] overflow-hidden cursor-col-resize select-none touch-none bg-[#2B2723]"
    >
      <ResilientImage
        src={afterSrc}
        alt={`${title} — completed Sahacarah Interior transformation`}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <ResilientImage
          src={beforeSrc}
          alt={`${title} — before renovation`}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div
        className="absolute top-0 bottom-0 z-10 pointer-events-none"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <div className="w-[1.5px] h-full bg-[#FAF8F4]/90" />
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#1C1A17] border border-[#B88B58] text-[#FAF8F4] flex items-center justify-center text-xs font-mono shadow-md">
          ↔
        </div>
      </div>

      <span className="absolute top-3 left-3 bg-[#1C1A17]/85 text-[#FAF8F4] text-[11px] font-medium px-2.5 py-1 tracking-wide">
        Before
      </span>
      <span className="absolute top-3 right-3 bg-[#9A7448]/95 text-[#FAF8F4] text-[11px] font-medium px-2.5 py-1 tracking-wide">
        After
      </span>
    </div>
  );
};
