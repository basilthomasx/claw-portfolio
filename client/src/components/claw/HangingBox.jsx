import React from 'react';

export default function HangingBox({
  section,
  index,
  isSelected,
  isTargeted,
  onSelect,
  disabled,
  liftOffset = 0,
}) {
  const isOrange = section.boxType === 'orange';

  return (
    <div
      id={`box-${section.id}`}
      className="relative flex flex-col items-center flex-shrink-0"
      style={{
        transform: `translateY(-${liftOffset}px)`,
        transition: 'transform 50ms linear',
        willChange: 'transform',
      }}
    >
      {/* ── 1. Grab Handle (claw grips here) ──────────────────────────────── */}
      <div
        className={`w-11 sm:w-12 h-5 sm:h-6 border-[3px] rounded-t-full transition-colors duration-200 ${
          isSelected || isTargeted
            ? 'border-claw-orange bg-claw-orange/10'
            : 'border-claw-black/60 bg-transparent'
        }`}
        aria-hidden="true"
      />

      {/* ── 2. Box Button ────────────────────────────────────────────────────── */}
      <button
        onClick={() => !disabled && onSelect(section.id)}
        disabled={disabled}
        aria-label={`Open ${section.fullTitle} section`}
        className={[
          'relative group text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-claw-orange rounded-b-xl',
          'w-36 sm:w-40 lg:w-28 xl:w-[140px] 2xl:w-[168px]',
          isSelected
            ? 'scale-105 drop-shadow-2xl'
            : isTargeted
            ? 'drop-shadow-xl'
            : 'hover:-translate-y-1.5 hover:drop-shadow-lg',
          disabled && !isSelected ? 'opacity-80 cursor-not-allowed' : '',
          'transition-all duration-300',
        ].join(' ')}
      >
        {/* Top Folded Flaps (3-D carton effect) */}
        <div className="relative w-full h-7 sm:h-8 flex justify-between z-10 px-2 -mb-1.5 pointer-events-none" aria-hidden="true">
          <div
            className={`w-10 sm:w-12 h-5 sm:h-6 rounded-t-sm origin-bottom-left -rotate-12 border-t border-l border-black/10 ${
              isOrange ? 'bg-[#FF6D1E]' : 'bg-[#F2ECE4]'
            }`}
          />
          <div
            className={`flex-1 h-3.5 sm:h-4 mx-1 rounded-t ${
              isOrange ? 'bg-[#C44300]' : 'bg-[#D6CFC4]'
            }`}
          />
          <div
            className={`w-10 sm:w-12 h-5 sm:h-6 rounded-t-sm origin-bottom-right rotate-12 border-t border-r border-black/10 ${
              isOrange ? 'bg-[#FF6D1E]' : 'bg-[#F2ECE4]'
            }`}
          />
        </div>

        {/* Main Carton Body */}
        <div
          className={`relative rounded-b-xl rounded-t-sm px-3.5 sm:px-4 pt-3.5 sm:pt-4 pb-4 sm:pb-5 border border-black/10 shadow-md ${
            isOrange ? 'bg-[#F85A00]' : 'bg-white'
          }`}
        >
          {/* Status Dot */}
          <span
            className="absolute top-2.5 sm:top-3 right-2.5 sm:right-3 w-2.5 h-2.5 rounded-full border border-black/15"
            style={{ backgroundColor: section.dotColor || '#FF5400' }}
            aria-hidden="true"
          />

          {/* Side moniker tag */}
          <span
            className="writing-vertical absolute right-1.5 bottom-4 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-black/45 select-none"
            aria-hidden="true"
          >
            BT·26
          </span>

          {/* Large Two-Line Section Title */}
          <div
            className="font-display font-black text-xl sm:text-2xl lg:text-lg xl:text-2xl 2xl:text-[26px] leading-none tracking-tight text-claw-black uppercase pr-3"
            aria-hidden="true"
          >
            <div>{section.titleLine1}</div>
            <div>{section.titleLine2}</div>
          </div>

          {/* Tagline */}
          <div className="mt-2.5 font-mono text-[9px] sm:text-[10px] tracking-wider font-semibold text-black/65 uppercase">
            {section.tag}
          </div>

          {/* Targeted / selected ring overlay */}
          {(isTargeted || isSelected) && (
            <div
              className="absolute inset-0 rounded-b-xl rounded-t-sm ring-2 ring-claw-orange pointer-events-none"
              aria-hidden="true"
            />
          )}
        </div>
      </button>

      {/* ── 3. Ground shadow (shrinks as box lifts) ─────────────────────────── */}
      <div
        className="mt-1.5 rounded-full bg-black/10 blur-sm"
        style={{
          width: '7rem',
          height: '6px',
          transform: `scale(${Math.max(0.3, 1 - liftOffset / 180)})`,
          opacity: Math.max(0.1, 1 - liftOffset / 130),
        }}
        aria-hidden="true"
      />
    </div>
  );
}
