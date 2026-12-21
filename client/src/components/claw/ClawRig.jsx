import React, { forwardRef } from 'react';

/**
 * ClawRig — the mechanical gantry carriage, dual suspension cables,
 * and articulated pincer assembly.
 *
 * Positioned absolutely inside ClawMachine (which must be position:relative).
 * clawX is the pixel offset from the left of the container.
 */
const ClawRig = forwardRef(({ clawX, cableHeight, isOpen }, ref) => {
  return (
    <div
      ref={ref}
      className="absolute top-0 left-0 pointer-events-none z-30"
      style={{
        transform: `translateX(${clawX}px)`,
        willChange: 'transform',
      }}
      aria-hidden="true"
    >
      {/* Offset wrapper to centre the rig on clawX */}
      <div className="relative -ml-10 w-20 flex flex-col items-center">

        {/* ── 1. Rail Attachment Block (sits on the gantry rail) ──────────── */}
        <div className="w-8 h-4 rounded-b-md bg-claw-black border-x border-b border-claw-steel flex items-center justify-center shadow-md">
          <div className="w-3 h-1.5 rounded-full bg-claw-orange" />
        </div>

        {/* ── 2. Dual Braided Suspension Cable ────────────────────────────── */}
        <div
          className="relative flex justify-between w-3.5"
          style={{ height: `${Math.max(cableHeight, 28)}px` }}
        >
          {/* Orange-tinted left strand */}
          <div
            className="w-0.5 h-full"
            style={{ background: 'linear-gradient(to bottom, #121214, #E04800 50%, #121214)' }}
          />
          {/* Mustard-tinted right strand */}
          <div
            className="w-0.5 h-full"
            style={{ background: 'linear-gradient(to bottom, #121214, #CCA43B 50%, #121214)' }}
          />
        </div>

        {/* ── 3. Claw Assembly ────────────────────────────────────────────── */}
        <div className="relative flex flex-col items-center -mt-0.5">

          {/* Swivel Ring Sleeve (cable-to-claw coupler) */}
          <div className="w-4 h-3 bg-claw-black rounded-sm border border-claw-steel flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#DDD8D0]" />
          </div>

          {/* Central Hub Ring */}
          <div className="w-7 h-7 rounded-full border-2 border-claw-black bg-[#EFECE6] flex items-center justify-center shadow-sm my-0.5">
            <div className="w-2.5 h-2.5 rounded-full bg-claw-black" />
          </div>

          {/* Dual Curved Pincers */}
          <div className="relative w-16 h-12 flex justify-between -mt-1">

            {/* Left pincer */}
            <div
              className="origin-top-right"
              style={{
                transform: isOpen ? 'rotate(-24deg)' : 'rotate(10deg)',
                transition: 'transform 0.28s ease-out',
              }}
            >
              <svg width="32" height="48" viewBox="0 0 32 48" fill="none" aria-hidden="true">
                <path
                  d="M 24 2 C 18 12, 4 20, 6 36 C 7 42, 14 46, 20 44"
                  stroke="#121214"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="20" cy="44" r="2.5" fill="#FF5400" />
              </svg>
            </div>

            {/* Right pincer */}
            <div
              className="origin-top-left"
              style={{
                transform: isOpen ? 'rotate(24deg)' : 'rotate(-10deg)',
                transition: 'transform 0.28s ease-out',
              }}
            >
              <svg width="32" height="48" viewBox="0 0 32 48" fill="none" aria-hidden="true">
                <path
                  d="M 8 2 C 14 12, 28 20, 26 36 C 25 42, 18 46, 12 44"
                  stroke="#121214"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="44" r="2.5" fill="#FF5400" />
              </svg>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
});

ClawRig.displayName = 'ClawRig';
export default ClawRig;
