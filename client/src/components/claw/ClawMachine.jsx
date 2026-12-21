import React, { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import ClawRig from './ClawRig';
import HangingBox from './HangingBox';
import BoxContentModal from '../modals/BoxContentModal';
import AiAssistantModal from '../modals/AiAssistantModal';
import { soundFX } from '../../utils/soundEffects';
import { ArrowLeft, ArrowRight, Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function ClawMachine({ sections, clawState, setClawState }) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  // Mechanical coordinate state
  const [clawX, setClawX] = useState(200);
  const [cableHeight, setCableHeight] = useState(28);
  const [isClawOpen, setIsClawOpen] = useState(true);
  const [liftedBoxId, setLiftedBoxId] = useState(null);
  const [boxLiftOffset, setBoxLiftOffset] = useState(0);
  const [soundMuted, setSoundMuted] = useState(false);

  // Active target index — default to '04 / PROJECTS' (index 3)
  const [targetIndex, setTargetIndex] = useState(3);
  const [modalSection, setModalSection] = useState(null);
  const [aiOpen, setAiOpen] = useState(false);

  // Track active GSAP timelines so we can kill them on unmount
  const activeTimelines = useRef([]);

  const isOperating = clawState !== 'idle';
  const currentSection = sections[targetIndex] || sections[0];

  // ─── Helpers ────────────────────────────────────────────────────────────────

  /** Returns the horizontal center of a box element relative to containerRef. */
  const getBoxCenterX = useCallback((boxId) => {
    if (!containerRef.current) return 200;
    const boxEl = document.getElementById(`box-${boxId}`);
    if (!boxEl) return 200;
    const boxRect = boxEl.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    return boxRect.left + boxRect.width / 2 - containerRect.left;
  }, []);

  /**
   * Returns the descent depth (cable length) so the claw tip lands just on
   * the top of the box grab-handle.  Accounts for grab-handle height (~24px).
   */
  const getDescentDepth = useCallback((boxId) => {
    const boxEl = document.getElementById(`box-${boxId}`);
    if (!boxEl || !containerRef.current) return 210;
    const boxRect = boxEl.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    // Target: top of grab handle (which is 24px above the top of the button)
    const handleTop = boxRect.top - containerRect.top - 24;
    return Math.max(80, Math.min(handleTop, containerRect.height - 100));
  }, []);

  // ─── Sync claw position on resize / target change (idle only) ───────────────
  useEffect(() => {
    const updatePosition = () => {
      if (clawState === 'idle' && !liftedBoxId && sections[targetIndex]) {
        const x = getBoxCenterX(sections[targetIndex].id);
        setClawX(x);
      }
    };

    // Small delay so the DOM has painted the boxes
    const timer = setTimeout(updatePosition, 150);
    window.addEventListener('resize', updatePosition);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updatePosition);
    };
  }, [targetIndex, sections, clawState, liftedBoxId, getBoxCenterX]);

  // ─── Kill all timelines on unmount ──────────────────────────────────────────
  useEffect(() => {
    return () => {
      activeTimelines.current.forEach((tl) => tl.kill());
    };
  }, []);

  // ─── Main Mechanical Grab Sequence ──────────────────────────────────────────
  const executeClawGrab = useCallback((targetSection) => {
    if (isOperating || !targetSection) return;

    const startX = clawX; // snapshot at call time
    const endX = getBoxCenterX(targetSection.id);
    const descentDepth = getDescentDepth(targetSection.id);
    const startCable = cableHeight; // snapshot at call time

    setClawState('moving-x');
    soundFX.playMotorMove();

    const tl = gsap.timeline();
    activeTimelines.current.push(tl);

    // 1. Traverse horizontally — use a proxy object for clean lerp
    const xProxy = { value: startX };
    tl.to(xProxy, {
      value: endX,
      duration: 0.75,
      ease: 'power2.inOut',
      onUpdate: () => setClawX(xProxy.value),
      onComplete: () => {
        setClawX(endX);
        setClawState('targeting');
      },
    });

    // 2. Brief pause — claw centres above box
    tl.to({}, {
      duration: 0.25,
      onComplete: () => {
        setClawState('descending');
        setIsClawOpen(true);
        soundFX.playCableWinch();
      },
    });

    // 3. Lower cable to box handle
    const cableProxy = { value: startCable };
    tl.to(cableProxy, {
      value: descentDepth,
      duration: 0.9,
      ease: 'power1.in',
      onUpdate: () => setCableHeight(cableProxy.value),
      onComplete: () => {
        setCableHeight(descentDepth);
        setClawState('clamping');
        setIsClawOpen(false);
        soundFX.playClawClamp();
      },
    });

    // 4. Grip dwell
    tl.to({}, {
      duration: 0.32,
      onComplete: () => {
        setClawState('lifting');
        setLiftedBoxId(targetSection.id);
        soundFX.playCableWinch();
      },
    });

    // 5. Hoist box upward
    const liftTarget = descentDepth - 60; // how many px the box rises
    const hoistProxy = { cable: descentDepth, lift: 0 };
    tl.to(hoistProxy, {
      cable: 60,
      lift: liftTarget,
      duration: 0.85,
      ease: 'power2.out',
      onUpdate: () => {
        setCableHeight(hoistProxy.cable);
        setBoxLiftOffset(hoistProxy.lift);
      },
      onComplete: () => {
        setCableHeight(60);
        setBoxLiftOffset(liftTarget);
        setClawState('inspecting');
        soundFX.playRevealChime();
        setModalSection(targetSection);
      },
    });

  }, [isOperating, clawX, cableHeight, getBoxCenterX, getDescentDepth, setClawState]);

  // ─── Return & Lower Sequence (on modal close) ────────────────────────────────
  const handleCloseModal = useCallback(() => {
    if (!liftedBoxId) {
      setModalSection(null);
      setClawState('idle');
      return;
    }

    setModalSection(null);
    setClawState('returning');
    soundFX.playCableWinch();

    const currentOffset = boxLiftOffset;
    const returnDepth = 60 + currentOffset;

    const tl = gsap.timeline();
    activeTimelines.current.push(tl);

    // 1. Lower box back to its rest position
    const lowerProxy = { cable: 60, lift: currentOffset };
    tl.to(lowerProxy, {
      cable: returnDepth,
      lift: 0,
      duration: 0.75,
      ease: 'power1.in',
      onUpdate: () => {
        setCableHeight(lowerProxy.cable);
        setBoxLiftOffset(lowerProxy.lift);
      },
      onComplete: () => {
        setCableHeight(returnDepth);
        setBoxLiftOffset(0);
        setLiftedBoxId(null);
        setIsClawOpen(true);
        soundFX.playClawClamp();
      },
    });

    // 2. Retract cable to travel height
    const retractProxy = { value: returnDepth };
    tl.to(retractProxy, {
      value: 32,
      duration: 0.65,
      ease: 'power2.out',
      delay: 0.1,
      onUpdate: () => setCableHeight(retractProxy.value),
      onComplete: () => {
        setCableHeight(32);
        setClawState('idle');
      },
    });

  }, [liftedBoxId, boxLiftOffset, setClawState]);

  // ─── Box Selection ───────────────────────────────────────────────────────────
  const handleSelectBox = useCallback((sectionId) => {
    if (isOperating) return;
    const idx = sections.findIndex((s) => s.id === sectionId);
    if (idx === -1) return;
    // Avoid re-grabbing the already lifted box
    if (sectionId === liftedBoxId) return;
    setTargetIndex(idx);
    executeClawGrab(sections[idx]);
  }, [sections, executeClawGrab, isOperating, liftedBoxId]);

  // ─── Jog Left / Right ────────────────────────────────────────────────────────
  const handleJogLeft = useCallback(() => {
    if (isOperating) return;
    const newIdx = (targetIndex - 1 + sections.length) % sections.length;
    setTargetIndex(newIdx);
    const newX = getBoxCenterX(sections[newIdx].id);
    soundFX.playMotorMove();
    const proxy = { value: clawX };
    gsap.to(proxy, {
      value: newX,
      duration: 0.32,
      ease: 'power1.out',
      onUpdate: () => setClawX(proxy.value),
      onComplete: () => setClawX(newX),
    });
  }, [isOperating, targetIndex, sections, clawX, getBoxCenterX]);

  const handleJogRight = useCallback(() => {
    if (isOperating) return;
    const newIdx = (targetIndex + 1) % sections.length;
    setTargetIndex(newIdx);
    const newX = getBoxCenterX(sections[newIdx].id);
    soundFX.playMotorMove();
    const proxy = { value: clawX };
    gsap.to(proxy, {
      value: newX,
      duration: 0.32,
      ease: 'power1.out',
      onUpdate: () => setClawX(proxy.value),
      onComplete: () => setClawX(newX),
    });
  }, [isOperating, targetIndex, sections, clawX, getBoxCenterX]);

  const handleDropClaw = useCallback(() => {
    if (isOperating) return;
    const cur = sections[targetIndex];
    if (cur) executeClawGrab(cur);
  }, [isOperating, sections, targetIndex, executeClawGrab]);

  // ─── Sound toggle ────────────────────────────────────────────────────────────
  const handleToggleSound = () => {
    const muted = soundFX.toggleMute();
    setSoundMuted(muted);
  };

  // ─── Keyboard navigation ─────────────────────────────────────────────────────
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Allow typing in form inputs
      const tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (modalSection) {
        if (e.key === 'Escape') handleCloseModal();
        return;
      }
      if (aiOpen) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleJogLeft();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleJogRight();
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleDropClaw();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalSection, aiOpen, handleCloseModal, handleJogLeft, handleJogRight, handleDropClaw]);

  // ─── Mousemove Glowing Blob CSS Variables ────────────────────────────────────
  const handleMouseMove = useCallback((e) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  }, []);

  // ─── Render ──────────────────────────────────────────────────────────────────
  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="w-screen h-[100svh] min-h-[100svh] bg-[#EFECE6] text-claw-black flex flex-col overflow-hidden relative select-none"
      style={{ '--mx': '50%', '--my': '50%' }}
    >
      {/* ─── 1. HEADER ─────────────────────────────────────────────────────────── */}
      <header className="relative z-30 flex items-center justify-between w-full px-5 sm:px-10 pt-4 sm:pt-5 pb-2 flex-shrink-0">
        {/* Brand */}
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-claw-black lowercase leading-none">
            basil
          </h1>
        </div>

        {/* Desktop nav (lg+) */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 font-sans text-sm xl:text-[15px] font-semibold" aria-label="Section navigation">
          {sections.map((sec) => {
            const isActive = currentSection.id === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => handleSelectBox(sec.id)}
                disabled={isOperating}
                aria-label={`Navigate to ${sec.fullTitle}`}
                className={`transition-colors cursor-pointer hover:text-claw-orange capitalize disabled:cursor-not-allowed disabled:opacity-60 ${
                  isActive ? 'text-claw-orange underline decoration-2 underline-offset-4' : 'text-claw-black'
                }`}
              >
                {sec.fullTitle.toLowerCase()}
              </button>
            );
          })}
        </nav>

        {/* Right-side controls */}
        <div className="flex items-center gap-2.5">
          {/* Mobile section select */}
          <div className="lg:hidden">
            <select
              value={currentSection.id}
              onChange={(e) => {
                if (e.target.value !== currentSection.id) {
                  handleSelectBox(e.target.value);
                }
              }}
              disabled={isOperating}
              aria-label="Navigate to section"
              className="text-sm font-mono py-1 px-2.5 rounded-lg bg-white/90 border border-[#DDD8D0] text-claw-black focus:outline-none focus:ring-1 focus:ring-claw-orange"
            >
              {sections.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.fullTitle}
                </option>
              ))}
            </select>
          </div>

          {/* AI Evaluator button */}
          <button
            onClick={() => setAiOpen(true)}
            aria-label="Open AI portfolio market evaluator"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-claw-black hover:bg-claw-orange text-white text-xs font-mono font-semibold transition-colors cursor-pointer shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-claw-orange group-hover:text-white" />
            <span>AI EVALUATOR</span>
          </button>

          {/* Sound toggle */}
          <button
            onClick={handleToggleSound}
            aria-label={soundMuted ? 'Unmute mechanical sound' : 'Mute mechanical sound'}
            title={soundMuted ? 'Unmute' : 'Mute'}
            className="p-2 rounded-full hover:bg-black/5 text-claw-black transition-colors"
          >
            {soundMuted
              ? <VolumeX className="w-4 h-4 text-claw-steel" />
              : <Volume2 className="w-4 h-4 text-claw-orange" />
            }
          </button>
        </div>
      </header>

      {/* ─── 2. CLAW RIG (positioned absolutely from container top) ───────────── */}
      <ClawRig
        clawX={clawX}
        cableHeight={cableHeight}
        isOpen={isClawOpen}
      />

      {/* ─── 3. BACKGROUND "PORTFOLIO" TYPOGRAPHY + GLOWING BLOB EFFECT ────────── */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Subtle CSS grid + mouse-tracked glowing blob */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(18,18,20,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,18,20,0.06) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage:
              'radial-gradient(380px circle at var(--mx) var(--my), black 0%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(380px circle at var(--mx) var(--my), black 0%, transparent 75%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(320px circle at var(--mx) var(--my), rgba(255, 84, 0, 0.22), rgba(204, 164, 59, 0.16) 45%, transparent 75%)',
            filter: 'blur(36px)',
          }}
        />
        <span
          className="relative font-display font-black leading-none select-none"
          style={{
            fontSize: 'clamp(5rem, 20vw, 20rem)',
            letterSpacing: '-0.04em',
            opacity: 0.94,
            backgroundImage:
              'radial-gradient(240px circle at var(--mx) var(--my), #FF5400 0%, #CCA43B 38%, #121214 78%)',
            backgroundAttachment: 'fixed',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          PORTFOLIO
        </span>
      </div>

      {/* ─── 4. HANGING BOXES TRACK ────────────────────────────────────────────── */}
      <div
        ref={trackRef}
        className="relative z-10 flex-1 w-full flex items-end justify-start lg:justify-center gap-3 sm:gap-4 lg:gap-2.5 xl:gap-3 2xl:gap-4 overflow-x-auto overflow-y-hidden py-6 sm:py-8 px-4 sm:px-6 lg:px-4 2xl:px-6 scrollbar-none"
      >
        {sections.map((sec, idx) => {
          const isSelected = liftedBoxId === sec.id;
          const isTargeted = idx === targetIndex;
          const liftOffset = isSelected ? boxLiftOffset : 0;

          return (
            <HangingBox
              key={sec.id}
              section={sec}
              index={idx}
              isSelected={isSelected}
              isTargeted={isTargeted}
              onSelect={handleSelectBox}
              disabled={isOperating}
              liftOffset={liftOffset}
            />
          );
        })}
      </div>

      {/* ─── 5. FOOTER HUD ─────────────────────────────────────────────────────── */}
      <footer
        className="relative z-20 flex flex-col items-center w-full pb-3 sm:pb-5 px-4 flex-shrink-0"
        aria-label="Crane controls"
      >
        {/* "PICK A BOX" prompt */}
        <div className="mb-2.5">
          <button
            onClick={handleDropClaw}
            disabled={isOperating}
            aria-label="Grab current target box"
            className="px-4 py-1.5 rounded-full bg-white/90 hover:bg-white border border-[#DDD8D0] shadow-sm text-xs sm:text-sm font-mono font-semibold tracking-wider text-claw-black transition-all hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
          >
            <span>PICK A BOX</span>
            <span className="text-claw-orange font-bold">↑</span>
          </button>
        </div>

        {/* Capsule HUD */}
        <div className="w-full max-w-2xl">
          <div className="flex items-center justify-between rounded-full bg-claw-black/95 border border-white/10 px-4 sm:px-6 py-2 shadow-2xl text-white">
            {/* Current section label */}
            <div className="flex items-center gap-2 sm:gap-3 overflow-hidden min-w-0">
              <span className="flex-shrink-0 px-2 py-0.5 rounded-full bg-claw-orange text-white font-mono font-black text-xs">
                {currentSection.num || '01'}
              </span>
              <span className="font-display font-black text-xs sm:text-sm tracking-wide uppercase whitespace-nowrap text-white">
                {currentSection.fullTitle}
              </span>
              <span className="text-white/30 hidden sm:inline" aria-hidden="true">|</span>
              <span className="font-mono text-xs sm:text-sm text-white/75 truncate hidden sm:inline">
                {currentSection.subtitle}
              </span>
            </div>

            {/* Jog + grab controls */}
            <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
              <button
                onClick={handleJogLeft}
                disabled={isOperating}
                aria-label="Aim crane left"
                className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white disabled:opacity-40 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleJogRight}
                disabled={isOperating}
                aria-label="Aim crane right"
                className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white disabled:opacity-40 transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={handleDropClaw}
                disabled={isOperating}
                aria-label={isOperating ? 'Crane is busy' : 'Drop claw and grab box'}
                className="ml-1 px-3.5 py-1 rounded-full bg-claw-orange hover:bg-claw-orangeHover text-white text-xs font-mono font-bold uppercase transition-all shadow-sm active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isOperating ? 'BUSY' : 'GRAB'}
              </button>
            </div>
          </div>

          {/* Keyboard hint */}
          <p className="text-center font-mono text-[11px] sm:text-xs text-claw-steel mt-2" aria-hidden="true">
            USE{' '}
            <kbd className="px-1 py-px rounded bg-black/10 text-claw-black font-semibold border border-black/10">←</kbd>{' '}
            <kbd className="px-1 py-px rounded bg-black/10 text-claw-black font-semibold border border-black/10">→</kbd>{' '}
            TO AIM · PRESS{' '}
            <kbd className="px-1.5 py-px rounded bg-black/10 text-claw-black font-semibold border border-black/10">SPACE</kbd>{' '}
            TO DROP CLAW · CLICK ANY BOX
          </p>
        </div>
      </footer>

      {/* ─── MODAL ─────────────────────────────────────────────────────────────── */}
      <BoxContentModal
        section={modalSection}
        isOpen={Boolean(modalSection)}
        onClose={handleCloseModal}
      />

      {/* ─── AI EVALUATOR MODAL ────────────────────────────────────────────────── */}
      <AiAssistantModal
        isOpen={aiOpen}
        onClose={() => setAiOpen(false)}
      />
    </div>
  );
}
