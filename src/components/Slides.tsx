import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { CountUp, Reveal, useSlideAnimation } from './MotionPrimitives';
import { MediaDropZone } from './MediaContext';

/* ============================================================================
   SLIDE 01 — VIDEOGUARD: 2026 VIDEO MODELS VS. LEGACY DEEPFAKES
   ============================================================================ */
function Slide01Cover() {
  const { isStatic } = useSlideAnimation();
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col justify-between px-6 pt-6 pb-14 md:px-12 md:pt-8 md:pb-16">
        {/* Clean Masthead: Brand + 1-Line 2026 vs Legacy Contrast + Reveal */}
        <div className="flex flex-col @3xl:flex-row @3xl:items-end justify-between gap-4">
          <div>
            <Reveal i={0}>
              <h1
                className="swiss-hero text-paper"
                style={{ fontSize: 'clamp(42px, 5.4cqw, 86px)' }}
              >
                VIDEO<span className="text-accent">GUARD</span>
              </h1>
            </Reveal>
            <Reveal i={1}>
              <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-[14px] @3xl:text-[16px]">
                <span className="font-semibold text-paper">
                  Detecting 2026 AI Video Models
                </span>
                <span className="text-rule">|</span>
                <span className="mono text-[12px] text-muted line-through decoration-accent/60">
                  2019–2023: Face-Swap Patches
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-accent shrink-0" />
                <span className="mono text-[12px] font-bold text-accent">
                  2026: Full-Scene Photorealistic Humans
                </span>
              </div>
            </Reveal>
          </div>

          {!isStatic && (
            <Reveal i={2}>
              <button
                type="button"
                onClick={() => setRevealed((r) => !r)}
                className={`rounded-md border-2 border-paper px-5 py-2.5 mono text-[12px] font-bold uppercase tracking-[0.14em] transition-all cursor-pointer shadow-[4px_4px_0_rgb(var(--paper))] shrink-0 ${
                  revealed
                    ? 'bg-paper text-surface'
                    : 'bg-accent text-surface hover:bg-accent-deep'
                }`}
              >
                {revealed ? 'HIDE ANSWER' : 'REVEAL REAL VS AI'}
              </button>
            </Reveal>
          )}
        </div>

        {/* Two Massive Visual Contrast Plates */}
        <div className="my-auto grid grid-cols-1 @xl:grid-cols-2 gap-6 py-4">
          <Reveal i={1}>
            <div className="paper-card overflow-hidden">
              <div className="relative aspect-video w-full bg-paper/5 overflow-hidden">
                <MediaDropZone
                  slotId="cover-real"
                  accept="image/*"
                  defaultSrc="./media/cover_real.jpg"
                  defaultAlt="Specimen A"
                  isStatic={isStatic}
                  className="h-full w-full"
                  placeholder={<div className="h-full w-full bg-raised" />}
                />
                <span className="pointer-events-none absolute top-3 left-3 bg-surface/95 border border-paper px-2.5 py-1 mono text-[11px] font-bold text-paper">
                  A
                </span>
                {revealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute bottom-3 left-3 bg-croquet px-4 py-2 text-surface shadow-md"
                  >
                    <div className="mono text-[13px] font-extrabold uppercase tracking-[0.12em]">
                      REAL · 1080p CAMERA
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal i={2}>
            <div className="paper-card overflow-hidden">
              <div className="relative aspect-video w-full bg-paper/5 overflow-hidden">
                <MediaDropZone
                  slotId="cover-ai"
                  accept="image/*"
                  defaultSrc="./media/cover_ai.jpg"
                  defaultAlt="Specimen B"
                  isStatic={isStatic}
                  className="h-full w-full"
                  placeholder={<div className="h-full w-full bg-raised" />}
                />
                <span className="pointer-events-none absolute top-3 left-3 bg-surface/95 border border-paper px-2.5 py-1 mono text-[11px] font-bold text-paper">
                  B
                </span>
                {revealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute bottom-3 left-3 bg-accent px-4 py-2 text-surface shadow-md"
                  >
                    <div className="mono text-[13px] font-extrabold uppercase tracking-[0.12em]">
                      2026 AI · OMNI 1.2 FLASH
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="h-1" aria-hidden="true" />
      </div>
    </div>
  );
}

/* ============================================================================
   SHARED LIVE WORKSTATION RECORDING STAGE (SLIDES 02, 03, 04)
   ============================================================================ */
function LiveRecordingSlide({
  title,
  subtitle,
  badge,
  badgeTone,
  slotId,
  videoSrc,
  posterSrc,
}: {
  title: string;
  subtitle: string;
  badge: string;
  badgeTone: 'accent' | 'amber' | 'croquet';
  slotId: string;
  videoSrc: string;
  posterSrc: string;
}) {
  const { isStatic } = useSlideAnimation();
  const badgeClass =
    badgeTone === 'accent'
      ? 'bg-accent text-surface'
      : badgeTone === 'amber'
        ? 'bg-amber text-surface'
        : 'bg-croquet text-surface';

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col justify-between px-6 pt-5 pb-14 md:px-12 md:pt-6 md:pb-14">
        <Reveal i={0} className="flex items-baseline justify-between gap-4 shrink-0">
          <div className="flex items-baseline gap-4">
            <h2
              className="swiss-title text-paper"
              style={{ fontSize: 'clamp(32px, 4.4cqw, 68px)' }}
            >
              {title}
            </h2>
            <span className="font-display italic text-[22px] @3xl:text-[32px] text-muted">
              {subtitle}
            </span>
          </div>
          <span className={`px-3 py-1 mono text-[12px] font-bold uppercase tracking-[0.12em] ${badgeClass}`}>
            {badge}
          </span>
        </Reveal>

        <Reveal i={1} className="flex-1 min-h-0 flex items-center justify-center py-3">
          <div className="paper-card relative h-full max-h-[650px] aspect-[16/10] max-w-full overflow-hidden bg-surface">
            <MediaDropZone
              slotId={slotId}
              accept="video/*"
              defaultSrc={videoSrc}
              defaultPoster={posterSrc}
              defaultAlt={`${title} live VideoGuard workstation playback`}
              isStatic={isStatic}
              className="h-full w-full"
              mediaClassName="h-full w-full object-contain bg-surface"
              placeholder={<div className="h-full w-full bg-raised" />}
            />
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function Slide02Omni() {
  return (
    <LiveRecordingSlide
      title="OMNI"
      subtitle="Gemini Omni 1.2 Flash"
      badge="90.3% RISK"
      badgeTone="accent"
      slotId="live-omni-rec"
      videoSrc="./media/live_omni.mp4"
      posterSrc="./media/live_omni_poster.jpg"
    />
  );
}

function Slide03Veo() {
  return (
    <LiveRecordingSlide
      title="VEO"
      subtitle="Google Veo 3.1"
      badge="54.7% REVIEW"
      badgeTone="amber"
      slotId="live-veo-rec"
      videoSrc="./media/live_veo.mp4"
      posterSrc="./media/live_veo_poster.jpg"
    />
  );
}

function Slide04Wan21() {
  return (
    <LiveRecordingSlide
      title="WAN2.1-14B"
      subtitle="Open-Source 14B"
      badge="86.4% RISK · OPEN WEIGHTS"
      badgeTone="croquet"
      slotId="live-wan21-rec"
      videoSrc="./media/live_wan21.mp4"
      posterSrc="./media/live_wan21_poster.jpg"
    />
  );
}

/* ============================================================================
   SLIDE 05 — INSIDE VIDEOGUARD (EXTERNAL CALLOUT PILLS + ARROWS + INITIAL SHAKE)
   ============================================================================ */
interface HotspotSpec {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  desc: string;
  metric: string;
  tone: 'croquet' | 'accent' | 'amber';
  box: { left: number; top: number; width: number; height: number };
  popSide: 'bottom' | 'top' | 'left';
  order: number;
}

const WORKSTATION_HOTSPOTS: HotspotSpec[] = [
  {
    id: 'original',
    code: '01',
    shortLabel: 'Original RGB',
    title: 'Original RGB + Face Lock',
    desc: '478-point MediaPipe Kalman tracker locking face & eye ROIs across every frame.',
    metric: 'Kalman ROI Lock',
    tone: 'croquet',
    box: { left: 0.69, top: 6.89, width: 36.88, height: 35.0 },
    popSide: 'bottom',
    order: 0,
  },
  {
    id: 'srm',
    code: '02',
    shortLabel: 'SRM Noise',
    title: 'SRM Noise Residual Map',
    desc: '3-kernel high-pass filters exposing synthetic smoothing vs. real camera sensor grain.',
    metric: 'Face / Halo Sharpness',
    tone: 'accent',
    box: { left: 38.26, top: 6.89, width: 36.88, height: 35.0 },
    popSide: 'bottom',
    order: 1,
  },
  {
    id: 'fft',
    code: '03',
    shortLabel: '2D FFT',
    title: '2D FFT Frequency Spectrum',
    desc: 'Radial high-frequency roll-off & periodic Moiré spikes for GAN / screen-replay detection.',
    metric: 'Radial Power + Moiré',
    tone: 'croquet',
    box: { left: 0.69, top: 43.0, width: 36.88, height: 35.0 },
    popSide: 'top',
    order: 2,
  },
  {
    id: 'flow',
    code: '04',
    shortLabel: 'Optical Flow',
    title: 'Optical Flow Slippage',
    desc: 'Dense pixel motion vectors comparing face movement vs. background for boundary shear.',
    metric: 'Face / Outer Motion',
    tone: 'amber',
    box: { left: 38.26, top: 43.0, width: 36.88, height: 35.0 },
    popSide: 'top',
    order: 3,
  },
  {
    id: 'eye',
    code: '05',
    shortLabel: 'Eye Forensics',
    title: 'Eye Forensics Lab',
    desc: 'Affine-stabilized eyes measuring cross-frame texture flicker, corneal glint sync & blinks.',
    metric: 'Flicker · Glint · EAR',
    tone: 'accent',
    box: { left: 77.01, top: 39.28, width: 21.88, height: 25.33 },
    popSide: 'left',
    order: 4,
  },
  {
    id: 'rppg',
    code: '06',
    shortLabel: 'Skin Pulse',
    title: 'Skin Pulse (CHROM rPPG)',
    desc: 'Extracts cardiac blood-volume pulse across forehead & cheeks; synthetic skin breaks sync.',
    metric: 'BPM · Coherence · SNR',
    tone: 'croquet',
    box: { left: 77.01, top: 66.83, width: 21.88, height: 16.78 },
    popSide: 'left',
    order: 5,
  },
];

function ExternalCalloutPill({
  spot,
  activeId,
  onEnter,
  onToggle,
  arrow,
  isStatic,
  active,
  runKey,
}: {
  spot: HotspotSpec;
  activeId: string | null;
  onEnter: (id: string) => void;
  onToggle: (id: string) => void;
  arrow: 'right' | 'left' | 'down' | 'up';
  isStatic: boolean;
  active: boolean;
  runKey: number;
}) {
  const isHovered = activeId === spot.id;
  const accentBg =
    spot.tone === 'accent'
      ? 'bg-accent text-surface'
      : spot.tone === 'amber'
        ? 'bg-amber text-surface'
        : 'bg-croquet text-surface';
  const activeBorder =
    spot.tone === 'accent'
      ? 'border-accent ring-2 ring-accent/25'
      : spot.tone === 'amber'
        ? 'border-amber ring-2 ring-amber/25'
        : 'border-croquet ring-2 ring-croquet/25';

  const ArrowIcon =
    arrow === 'right'
      ? ArrowRight
      : arrow === 'left'
        ? ArrowLeft
        : arrow === 'down'
          ? ArrowDown
          : ArrowUp;

  const content = (
    <div
      className={`flex items-center gap-2 rounded-md border-[1.5px] px-2.5 py-1.5 transition-all select-none ${
        isHovered
          ? `${activeBorder} bg-surface shadow-[4px_4px_0_rgb(var(--paper))] scale-[1.03]`
          : 'border-paper/65 bg-surface/95 shadow-[2px_2px_0_rgb(var(--wine))] hover:border-paper'
      }`}
    >
      {arrow === 'left' && <ArrowIcon className="h-3.5 w-3.5 text-paper shrink-0" />}
      <span className={`px-1.5 py-0.5 mono text-[10px] font-extrabold ${accentBg}`}>
        {spot.code}
      </span>
      <span className="mono text-[11px] font-bold text-paper whitespace-nowrap">
        {spot.shortLabel}
      </span>
      {arrow !== 'left' && <ArrowIcon className="h-3.5 w-3.5 text-paper shrink-0" />}
    </div>
  );

  if (isStatic) {
    return <div>{content}</div>;
  }

  // Subtle attention nudge/shake shortly after entering Slide 05 so Prof immediately sees they are interactive
  const nudgeAxis = arrow === 'left' || arrow === 'right' ? 'x' : 'y';

  return (
    <motion.div
      key={`${runKey}-${spot.id}`}
      role="button"
      tabIndex={0}
      aria-label={`Inspect ${spot.title}`}
      onMouseEnter={() => onEnter(spot.id)}
      onFocus={() => onEnter(spot.id)}
      onClick={() => onToggle(spot.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle(spot.id);
        }
      }}
      className="cursor-pointer focus-visible:outline-none"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={
        active
          ? nudgeAxis === 'x'
            ? {
                opacity: 1,
                scale: [1, 1, 1.05, 1, 1.04, 1],
                x: [0, 0, -5, 5, -3, 3, 0],
              }
            : {
                opacity: 1,
                scale: [1, 1, 1.05, 1, 1.04, 1],
                y: [0, 0, -4, 4, -2, 2, 0],
              }
          : { opacity: 0 }
      }
      transition={{
        opacity: { duration: 0.3, delay: 0.12 + spot.order * 0.05 },
        x: { duration: 0.55, delay: 0.55 + spot.order * 0.09, ease: 'easeInOut' },
        y: { duration: 0.55, delay: 0.55 + spot.order * 0.09, ease: 'easeInOut' },
        scale: { duration: 0.55, delay: 0.55 + spot.order * 0.09, ease: 'easeInOut' },
      }}
    >
      {content}
    </motion.div>
  );
}

function Slide05WorkstationHover() {
  const { active, isStatic, runKey } = useSlideAnimation();
  const [activeId, setActiveId] = useState<string | null>(null);

  const byId = Object.fromEntries(WORKSTATION_HOTSPOTS.map((h) => [h.id, h])) as Record<
    string,
    HotspotSpec
  >;
  const activeSpot = activeId ? byId[activeId] : null;
  const handleToggle = (id: string) => setActiveId((prev) => (prev === id ? null : id));

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col justify-between px-4 pt-4 pb-12 md:px-8 md:pt-5 md:pb-14">
        <Reveal i={0} className="flex items-baseline justify-between gap-4 shrink-0 px-2">
          <h2
            className="swiss-title text-paper"
            style={{ fontSize: 'clamp(26px, 3.6cqw, 52px)' }}
          >
            INSIDE VIDEOGUARD
          </h2>
          <span className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-croquet">
            HOVER 01–06 OR ANY PANEL
          </span>
        </Reveal>

        {/* Interactive Stage: External Callout Pills (Outside Screenshot) + Arrows Pointing Inward */}
        <div
          className="flex-1 min-h-0 flex flex-col items-center justify-center gap-0 py-1"
          onMouseLeave={() => setActiveId(null)}
        >
          {/* Top External Callout -> Arrow Down into 02 SRM Noise */}
          <div className="flex flex-col items-center w-full pl-[4%]">
            <ExternalCalloutPill
              spot={byId.srm}
              activeId={activeId}
              onEnter={setActiveId}
              onToggle={handleToggle}
              arrow="down"
              isStatic={isStatic}
              active={active}
              runKey={runKey}
            />
            <span className="w-[2px] h-3 bg-paper/50" aria-hidden="true" />
          </div>

          {/* Middle Row: [Left Rail 01 & 03 ->]  [Center Screenshot]  [<- Right Rail 05 & 06] */}
          <div className="flex items-stretch justify-center gap-2.5 w-full min-h-0 h-[495px] max-h-[62vh]">
            {/* Left External Rail — Exact Vertical % Locked to 01 (24.4%) and 03 (60.5%) */}
            <div className="hidden @xl:block relative w-[182px] shrink-0">
              <div
                className="absolute right-0 -translate-y-1/2 flex items-center gap-1.5"
                style={{ top: '24.4%' }}
              >
                <ExternalCalloutPill
                  spot={byId.original}
                  activeId={activeId}
                  onEnter={setActiveId}
                  onToggle={handleToggle}
                  arrow="right"
                  isStatic={isStatic}
                  active={active}
                  runKey={runKey}
                />
                <span className="h-[2px] w-4 bg-paper/50" aria-hidden="true" />
              </div>

              <div
                className="absolute right-0 -translate-y-1/2 flex items-center gap-1.5"
                style={{ top: '60.5%' }}
              >
                <ExternalCalloutPill
                  spot={byId.fft}
                  activeId={activeId}
                  onEnter={setActiveId}
                  onToggle={handleToggle}
                  arrow="right"
                  isStatic={isStatic}
                  active={active}
                  runKey={runKey}
                />
                <span className="h-[2px] w-4 bg-paper/50" aria-hidden="true" />
              </div>
            </div>

            {/* Center Crisp Unobstructed Screenshot */}
            <div className="paper-card relative h-full aspect-[16/10] max-w-full bg-surface select-none shrink">
              <img
                src="./media/workstation_live.png"
                alt="VideoGuard live workstation screenshot"
                className="h-full w-full object-fill block"
              />

              {/* Direct-Hover Regions (Unobstructed — ZERO badges covering the screenshot!) */}
              {!isStatic &&
                WORKSTATION_HOTSPOTS.map((spot) => {
                  const isHovered = activeId === spot.id;
                  const borderCol =
                    spot.tone === 'accent'
                      ? 'border-accent'
                      : spot.tone === 'amber'
                        ? 'border-amber'
                        : 'border-croquet';

                  return (
                    <div
                      key={spot.id}
                      role="region"
                      aria-label={spot.title}
                      onMouseEnter={() => setActiveId(spot.id)}
                      onClick={() => handleToggle(spot.id)}
                      style={{
                        left: `${spot.box.left}%`,
                        top: `${spot.box.top}%`,
                        width: `${spot.box.width}%`,
                        height: `${spot.box.height}%`,
                      }}
                      className={`absolute rounded-lg transition-all duration-150 cursor-pointer ${
                        isHovered
                          ? `border-[3px] ${borderCol} bg-surface/10 shadow-[0_0_0_4px_rgba(18,22,30,0.18)] z-20`
                          : activeId !== null
                            ? 'bg-paper/22 border border-transparent z-10'
                            : 'border border-transparent hover:border-paper/35 z-10'
                      }`}
                    />
                  );
                })}

              {/* Crisp Pop-Out Detail Card */}
              {!isStatic && (
                <AnimatePresence>
                  {activeSpot && (
                    <motion.div
                      key={activeSpot.id}
                      initial={{ opacity: 0, scale: 0.96, y: 6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      style={
                        activeSpot.popSide === 'left'
                          ? {
                              right: `${100 - activeSpot.box.left + 1.8}%`,
                              top: `${Math.min(activeSpot.box.top, 60)}%`,
                            }
                          : activeSpot.popSide === 'bottom'
                            ? {
                                left: `${activeSpot.box.left + 1}%`,
                                top: `${activeSpot.box.top + activeSpot.box.height + 1.8}%`,
                              }
                            : {
                                left: `${activeSpot.box.left + 1}%`,
                                bottom: `${100 - activeSpot.box.top + 1.8}%`,
                              }
                      }
                      className="pointer-events-none absolute z-30 w-[300px] max-w-[44%] border-2 border-paper bg-surface p-3.5 shadow-[6px_6px_0_rgb(var(--paper))]"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                          {activeSpot.code} · {activeSpot.shortLabel}
                        </span>
                        <span className="mono text-[10px] font-semibold text-croquet">
                          {activeSpot.metric}
                        </span>
                      </div>
                      <div className="text-[14.5px] font-extrabold text-paper leading-tight">
                        {activeSpot.title}
                      </div>
                      <p className="mt-1 text-[12px] text-muted leading-snug">
                        {activeSpot.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>

            {/* Right External Rail — Exact Vertical % Locked to 05 Eye Forensics (52.0%) & 06 rPPG ECG (75.2%) */}
            <div className="hidden @xl:block relative w-[186px] shrink-0">
              <div
                className="absolute left-0 -translate-y-1/2 flex items-center gap-1.5"
                style={{ top: '52.0%' }}
              >
                <span className="h-[2px] w-4 bg-paper/50" aria-hidden="true" />
                <ExternalCalloutPill
                  spot={byId.eye}
                  activeId={activeId}
                  onEnter={setActiveId}
                  onToggle={handleToggle}
                  arrow="left"
                  isStatic={isStatic}
                  active={active}
                  runKey={runKey}
                />
              </div>

              <div
                className="absolute left-0 -translate-y-1/2 flex items-center gap-1.5"
                style={{ top: '75.2%' }}
              >
                <span className="h-[2px] w-4 bg-paper/50" aria-hidden="true" />
                <ExternalCalloutPill
                  spot={byId.rppg}
                  activeId={activeId}
                  onEnter={setActiveId}
                  onToggle={handleToggle}
                  arrow="left"
                  isStatic={isStatic}
                  active={active}
                  runKey={runKey}
                />
              </div>
            </div>
          </div>

          {/* Bottom External Callout -> Arrow Up into 04 Optical Flow */}
          <div className="flex flex-col items-center w-full pl-[4%]">
            <span className="w-[2px] h-3 bg-paper/50" aria-hidden="true" />
            <ExternalCalloutPill
              spot={byId.flow}
              activeId={activeId}
              onEnter={setActiveId}
              onToggle={handleToggle}
              arrow="up"
              isStatic={isStatic}
              active={active}
              runKey={runKey}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 06 — 3-LAYER ML + LoRA (VISUAL NODE-AND-ARROW ARCHITECTURE DIAGRAM)
   ============================================================================ */
interface ArchNode {
  id: string;
  x: number;
  y: number;
  r: number;
  label: string;
  sub?: string;
  tip: string;
  tone: 'croquet' | 'paper' | 'accent';
  filled?: boolean;
}

const ARCH_NODES: ArchNode[] = [
  // Col 1 — Video Input Streams
  { id: 'crop',  x: 150, y: 235, r: 54, label: 'FACE',  sub: '35 / 65', tip: 'Dual-scale 1.5× tight (35%) + 2.6× wide (65%) face crops', tone: 'paper' },
  { id: 'frame', x: 150, y: 455, r: 54, label: 'FRAME', sub: 'RGB + ROI', tip: 'Full-frame RGB with 478-pt MediaPipe Kalman face lock', tone: 'paper' },

  // Col 2 — Layer 1 (Physical CV) + Layer 2 (Neural + LoRA) in parallel — ZERO skip-edge overlap!
  { id: 'lora',   x: 375, y: 120, r: 42, label: 'LoRA',       sub: 'r=8 · 1.2%', tip: 'Trainable low-rank adapter injected into ViT layers 6–11', tone: 'accent', filled: true },
  { id: 'cfvit',  x: 535, y: 155, r: 58, label: 'CF-ViT',     sub: 'Layer 2',    tip: 'Frozen CommunityForensics-ViT adapted to 2026 generators', tone: 'accent' },
  { id: 'swin',   x: 535, y: 295, r: 48, label: 'SWIN',       sub: 'Layer 2',    tip: 'Auxiliary AI-portrait neural expert', tone: 'croquet' },
  { id: 'bio',    x: 535, y: 425, r: 50, label: 'EYE · rPPG', sub: 'Layer 1',    tip: 'Eye texture flicker, blinks & CHROM skin blood-pulse sync', tone: 'croquet' },
  { id: 'phy',    x: 535, y: 555, r: 50, label: 'FLOW · FFT', sub: 'Layer 1',    tip: 'SRM noise, 2D FFT Moiré & face-to-background optical flow', tone: 'croquet' },

  // Col 3 — Layer 3: Monotonic 3-Head Bayesian Fusion
  { id: 'h1', x: 870, y: 185, r: 54, label: '2026 AI', sub: 'Head 1', tip: 'CF-ViT LoRA + Eye + rPPG unified deepfake head', tone: 'paper' },
  { id: 'h2', x: 870, y: 355, r: 54, label: 'REENACT', sub: 'Head 2', tip: 'Swin + optical flow frozen-torso reenactment head', tone: 'paper' },
  { id: 'h3', x: 870, y: 525, r: 54, label: 'SCREEN',  sub: 'Head 3', tip: '2D FFT periodic Moiré screen-replay PAD head', tone: 'paper' },

  // Col 4 — Calibrated Noisy-OR Output
  { id: 'out', x: 1150, y: 355, r: 66, label: 'RISK %', sub: 'Noisy-OR', tip: 'Calibrated manipulation risk + signed feature drivers', tone: 'accent', filled: true },
];

const ARCH_EDGES: Array<[string, string, 'accent' | 'croquet' | 'paper']> = [
  // Col 1 -> Col 2 (Adjacent columns only — ZERO crossings behind circles!)
  ['crop', 'cfvit', 'accent'],
  ['crop', 'swin', 'croquet'],
  ['frame', 'bio', 'croquet'],
  ['frame', 'phy', 'croquet'],
  // LoRA -> CF-ViT injection
  ['lora', 'cfvit', 'accent'],
  // Col 2 -> Col 3 (Adjacent columns only)
  ['cfvit', 'h1', 'accent'],
  ['bio', 'h1', 'croquet'],
  ['swin', 'h2', 'croquet'],
  ['phy', 'h2', 'croquet'],
  ['phy', 'h3', 'croquet'],
  // Col 3 -> Col 4
  ['h1', 'out', 'accent'],
  ['h2', 'out', 'paper'],
  ['h3', 'out', 'paper'],
];

function Slide06MLArchitecture() {
  const { active, isStatic, runKey } = useSlideAnimation();
  const [hoverId, setHoverId] = useState<string | null>(null);

  const nodeMap = Object.fromEntries(ARCH_NODES.map((n) => [n.id, n])) as Record<string, ArchNode>;
  const hovered = hoverId ? nodeMap[hoverId] : null;

  const strokeColor = (tone: 'croquet' | 'paper' | 'accent') =>
    tone === 'accent'
      ? 'rgb(var(--accent))'
      : tone === 'croquet'
        ? 'rgb(var(--croquet))'
        : 'rgb(var(--paper))';

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col justify-between px-6 pt-6 pb-14 md:px-12 md:pt-8 md:pb-14">
        <Reveal i={0} className="flex items-baseline justify-between gap-4 shrink-0">
          <h2
            className="swiss-title text-paper"
            style={{ fontSize: 'clamp(32px, 4.4cqw, 68px)' }}
          >
            3-LAYER ML{' '}
            <span className="text-accent">+ LoRA</span>
          </h2>
          {hovered ? (
            <span className="mono text-[12px] font-bold text-paper bg-surface border border-paper px-3 py-1 shadow-[3px_3px_0_rgb(var(--wine))]">
              <span className="text-accent mr-2">{hovered.label}</span>
              {hovered.tip}
            </span>
          ) : (
            <span className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              HOVER ANY NODE
            </span>
          )}
        </Reveal>

        {/* Full-Stage Visual Node-and-Arrow Neural Diagram */}
        <div
          className="flex-1 min-h-0 flex items-center justify-center py-2"
          onMouseLeave={() => setHoverId(null)}
        >
          <svg
            viewBox="0 0 1280 650"
            className="w-full h-full max-h-[620px] select-none"
            role="img"
            aria-label="VideoGuard 3-Layer ML and LoRA visual network diagram"
          >
            <defs>
              {(['croquet', 'accent', 'paper'] as const).map((t) => (
                <marker
                  key={t}
                  id={`arrow-${t}`}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill={strokeColor(t)} />
                </marker>
              ))}
            </defs>

            {/* Clean Layer Column Headers (Visual Anchor Labels) */}
            {[
              { x: 150, tag: 'INPUT', name: 'VIDEO STREAMS', tone: 'paper' as const },
              { x: 535, tag: 'LAYERS 1 & 2', name: 'PHYSICAL + NEURAL LoRA', tone: 'accent' as const },
              { x: 870, tag: 'LAYER 03', name: 'BAYESIAN FUSION', tone: 'paper' as const },
              { x: 1150, tag: 'OUTPUT', name: 'VERDICT', tone: 'accent' as const },
            ].map((col) => (
              <g key={col.tag}>
                <text
                  x={col.x}
                  y={32}
                  textAnchor="middle"
                  fill={strokeColor(col.tone)}
                  className="mono"
                  fontSize="12"
                  fontWeight="800"
                  letterSpacing="2"
                >
                  {col.tag}
                </text>
                <text
                  x={col.x}
                  y={52}
                  textAnchor="middle"
                  fill="rgb(var(--muted))"
                  className="mono"
                  fontSize="12"
                  fontWeight="600"
                  letterSpacing="1.2"
                >
                  {col.name}
                </text>
              </g>
            ))}

            {/* Subtle Layer Column Zone Dividers */}
            {[295, 705, 1020].map((lx) => (
              <line
                key={lx}
                x1={lx}
                y1={72}
                x2={lx}
                y2={615}
                stroke="rgb(var(--rule))"
                strokeWidth="1.5"
                strokeDasharray="5 6"
              />
            ))}

            {/* Directional Connection Arrows */}
            {ARCH_EDGES.map(([fromId, toId, tone], idx) => {
              const a = nodeMap[fromId];
              const b = nodeMap[toId];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const dist = Math.hypot(dx, dy) || 1;
              const ux = dx / dist;
              const uy = dy / dist;
              const x1 = a.x + ux * (a.r + 5);
              const y1 = a.y + uy * (a.r + 5);
              const x2 = b.x - ux * (b.r + 12);
              const y2 = b.y - uy * (b.r + 12);

              const isConnected = hoverId === fromId || hoverId === toId;
              const dimmed = hoverId !== null && !isConnected;
              const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;

              return isStatic ? (
                <path
                  key={`${fromId}-${toId}`}
                  d={d}
                  fill="none"
                  stroke={strokeColor(tone)}
                  strokeWidth={tone === 'accent' ? 4 : 3}
                  strokeOpacity={0.82}
                  markerEnd={`url(#arrow-${tone})`}
                />
              ) : (
                <motion.path
                  key={`${runKey}-${fromId}-${toId}`}
                  d={d}
                  fill="none"
                  stroke={strokeColor(tone)}
                  strokeWidth={isConnected ? 5 : tone === 'accent' ? 4 : 3}
                  strokeLinecap="round"
                  markerEnd={`url(#arrow-${tone})`}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    active
                      ? { pathLength: 1, opacity: dimmed ? 0.16 : isConnected ? 1 : 0.78 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{
                    pathLength: { duration: 0.5, delay: 0.18 + idx * 0.045, ease: [0.65, 0, 0.35, 1] },
                    opacity: { duration: 0.2 },
                  }}
                />
              );
            })}

            {/* Bold Circular Network Nodes */}
            {ARCH_NODES.map((n, idx) => {
              const isHot = hoverId === n.id;
              const isNeighbor =
                hoverId !== null &&
                ARCH_EDGES.some(([a, b]) => (a === hoverId && b === n.id) || (b === hoverId && a === n.id));
              const dimmed = hoverId !== null && !isHot && !isNeighbor;
              const col = strokeColor(n.tone);

              const fill = n.filled ? col : 'rgb(var(--surface))';
              const textFill = n.filled ? 'rgb(var(--surface))' : 'rgb(var(--paper))';
              const subFill = n.filled ? 'rgba(255,255,253,0.86)' : col;

              return (
                <g
                  key={n.id}
                  onMouseEnter={() => !isStatic && setHoverId(n.id)}
                  onClick={() => !isStatic && setHoverId((p) => (p === n.id ? null : n.id))}
                  style={{
                    cursor: isStatic ? 'default' : 'pointer',
                    opacity: dimmed ? 0.28 : 1,
                    transition: 'opacity 150ms ease',
                  }}
                >
                  {/* Hard Swiss offset circle shadow */}
                  <circle
                    cx={n.x + 4}
                    cy={n.y + 4}
                    r={n.r}
                    fill="rgb(var(--wine))"
                    opacity={isHot ? 0.95 : 0.65}
                  />
                  {/* Main Node Circle */}
                  {isStatic ? (
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={n.r}
                      fill={fill}
                      stroke={col}
                      strokeWidth={n.filled ? 3 : 5}
                    />
                  ) : (
                    <motion.circle
                      key={`${runKey}-${n.id}`}
                      cx={n.x}
                      cy={n.y}
                      r={n.r}
                      fill={fill}
                      stroke={col}
                      strokeWidth={isHot ? 6.5 : n.filled ? 3 : 5}
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={active ? { scale: isHot ? 1.07 : 1, opacity: 1 } : { scale: 0.75, opacity: 0 }}
                      transition={{ duration: 0.35, delay: 0.06 + idx * 0.03 }}
                      style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                    />
                  )}
                  <text
                    x={n.x}
                    y={n.sub ? n.y - 3 : n.y + 6}
                    textAnchor="middle"
                    fill={textFill}
                    fontSize={n.r >= 60 ? 20 : 16}
                    fontWeight="900"
                    letterSpacing="-0.02em"
                  >
                    {n.label}
                  </text>
                  {n.sub && (
                    <text
                      x={n.x}
                      y={n.y + 18}
                      textAnchor="middle"
                      fill={subFill}
                      className="mono"
                      fontSize="11"
                      fontWeight="700"
                    >
                      {n.sub}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 07 — NUMBERS BEHIND VIDEOGUARD (BIG NUMBERS + CLEAR VISUAL PARTITION)
   ============================================================================ */
const MODELS_8 = [
  { name: 'Veo 3.1', count: 51, open: false, src: './media/veo_17_orig.jpg' },
  { name: 'Omni 1.2', count: 18, open: false, src: './media/omni_18_orig.jpg' },
  { name: 'Wan2.1-14B', count: 30, open: true, src: './media/wan21_14b_orig.jpg' },
  { name: 'LTX-0.9.7', count: 30, open: true, src: './media/model_ltx097.jpg' },
  { name: 'Wan2.1-1.3B', count: 30, open: true, src: './media/model_wan13b.jpg' },
  { name: 'LTX-0.9.5', count: 29, open: true, src: './media/model_ltx095.jpg' },
  { name: 'Hunyuan 13B', count: 25, open: true, src: './media/model_hunyuan13b.jpg' },
  { name: 'CogVideoX 5B', count: 25, open: true, src: './media/model_cogvideox5b.jpg' },
];

function Slide06Numbers() {
  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col justify-between px-6 pt-6 pb-14 md:px-12 md:pt-8 md:pb-16">
        <Reveal i={0}>
          <h2
            className="swiss-title text-paper"
            style={{ fontSize: 'clamp(30px, 4.2cqw, 64px)' }}
          >
            NUMBERS BEHIND{' '}
            <span className="text-croquet">VIDEOGUARD</span>
          </h2>
        </Reveal>

        <div className="my-auto grid grid-cols-1 @3xl:grid-cols-12 gap-8 items-stretch py-4">
          {/* LEFT ZONE — BIG NUMBERS */}
          <div className="@3xl:col-span-5 flex flex-col justify-center">
            <div className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-3">
              EFFORT &amp; DATA SCALE
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Reveal i={0} className="paper-card p-5 flex flex-col justify-between">
                <div style={{ fontSize: 'clamp(48px, 5.6cqw, 88px)' }}>
                  <CountUp value="60+" className="swiss-hero text-paper block" delay={0.1} />
                </div>
                <div className="mt-3">
                  <div className="mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-paper">
                    HOURS
                  </div>
                  <div className="mono text-[10.5px] text-muted mt-0.5">
                    Collection &amp; GPU Runs
                  </div>
                </div>
              </Reveal>

              <Reveal i={1} className="paper-card p-5 flex flex-col justify-between">
                <div style={{ fontSize: 'clamp(48px, 5.6cqw, 88px)' }}>
                  <CountUp value="169" className="swiss-hero !text-croquet block" delay={0.2} />
                </div>
                <div className="mt-3">
                  <div className="mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-croquet">
                    OPEN-SOURCE
                  </div>
                  <div className="mono text-[10.5px] text-muted mt-0.5">
                    6 Models · Colab A100
                  </div>
                </div>
              </Reveal>

              <Reveal i={2} className="paper-card p-5 flex flex-col justify-between">
                <div style={{ fontSize: 'clamp(48px, 5.6cqw, 88px)' }}>
                  <CountUp value="69" className="swiss-hero text-paper block" delay={0.3} />
                </div>
                <div className="mt-3">
                  <div className="mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-paper">
                    CLOSED-SOURCE
                  </div>
                  <div className="mono text-[10.5px] text-muted mt-0.5">
                    Veo 3.1 + Omni 1.2
                  </div>
                </div>
              </Reveal>

              <Reveal i={3} className="paper-card border-accent p-5 bg-accent/[0.05] flex flex-col justify-between">
                <div style={{ fontSize: 'clamp(48px, 5.6cqw, 88px)' }}>
                  <CountUp value="7" className="swiss-hero !text-accent block" delay={0.4} />
                </div>
                <div className="mt-3">
                  <div className="mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-accent">
                    HD REAL CLIPS
                  </div>
                  <div className="mono text-[10.5px] text-muted mt-0.5">
                    ML Bottleneck
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* RIGHT ZONE — DISTINCT PARTITIONED 8-MODEL SPECIMEN WALL */}
          <Reveal i={2} className="@3xl:col-span-7 @3xl:border-l-2 @3xl:border-paper/15 @3xl:pl-8 flex flex-col justify-center">
            <div className="rounded-lg border border-rule bg-raised/70 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-paper">
                  8 SELF-GENERATED 2025–2026 MODELS (238 CLIPS)
                </span>
                <span className="mono text-[10px] font-semibold text-muted">
                  BLUE = OPEN · RED = CLOSED
                </span>
              </div>
              <div className="grid grid-cols-2 @xl:grid-cols-4 gap-3">
                {MODELS_8.map((m) => (
                  <div key={m.name} className="overflow-hidden border border-paper/40 bg-surface shadow-xs">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper/10">
                      <img src={m.src} alt={m.name} className="h-full w-full object-cover" />
                      <span
                        className={`absolute top-1.5 right-1.5 px-1.5 py-0.5 mono text-[10px] font-bold text-surface ${
                          m.open ? 'bg-croquet' : 'bg-accent'
                        }`}
                      >
                        {m.count}
                      </span>
                    </div>
                    <div className="border-t border-rule bg-surface px-2.5 py-1.5 mono text-[10.5px] font-bold text-paper truncate">
                      {m.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="h-1" aria-hidden="true" />
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 07 — STEP NEEDED: DEEPSPEAK DATASET v2.0
   ============================================================================ */
function Slide07StepNeeded() {
  const { isStatic } = useSlideAnimation();

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col justify-center px-6 pt-6 pb-14 md:px-12">
        <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-8 items-center">
          {/* Left 6 cols: Uploaded Form Screenshot */}
          <Reveal i={0} className="@3xl:col-span-6 min-w-0 flex justify-center">
            <div className="paper-card p-2.5 bg-surface w-full max-w-[440px]">
              <div className="relative w-full aspect-[571/603] overflow-hidden">
                <MediaDropZone
                  slotId="slide07-deepspeak-form"
                  accept="image/*"
                  defaultSrc="./media/deepspeak_v2_form.jpg"
                  defaultAlt="DeepSpeak Dataset v2.0 Request Form"
                  isStatic={isStatic}
                  className="h-full w-full"
                  mediaClassName="h-full w-full object-fill"
                  placeholder={<div className="h-full w-full bg-raised" />}
                />
                <div
                  className="pointer-events-none absolute rounded border-[2.5px] border-accent bg-accent/[0.06]"
                  style={{
                    top: '65.2%',
                    height: '22.6%',
                    left: '4.2%',
                    right: '4.2%',
                  }}
                >
                  <span className="absolute -top-2.5 right-2 bg-accent px-1.5 py-0.5 mono text-[9px] font-bold uppercase text-surface">
                    SUPERVISOR EMAIL *
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right 6 cols: STEP NEEDED */}
          <div className="@3xl:col-span-6 min-w-0 space-y-5">
            <Reveal i={0}>
              <span className="inline-block bg-accent px-3 py-1 mono text-[12px] font-extrabold uppercase tracking-[0.16em] text-surface">
                STEP NEEDED
              </span>
            </Reveal>

            <Reveal i={1}>
              <h2
                className="swiss-hero text-paper"
                style={{ fontSize: 'clamp(38px, 5.0cqw, 76px)' }}
              >
                DEEPSPEAK
                <span className="block text-croquet">DATASET v2.0</span>
              </h2>
            </Reveal>

            <Reveal i={2}>
              <div className="space-y-3 pt-1">
                <div className="paper-card-subtle p-4 flex items-center gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-paper mono text-[12px] font-bold text-surface">
                    01
                  </span>
                  <div className="text-[17px] font-semibold text-paper">
                    Faculty supervisor email on the access form
                  </div>
                </div>
                <div className="paper-card-subtle p-4 flex items-center gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-croquet mono text-[12px] font-bold text-surface">
                    02
                  </span>
                  <div className="text-[17px] font-semibold text-paper">
                    Unlock HD real human videos to break our ML ceiling
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 08 — THANK YOU
   ============================================================================ */
function Slide08Thanks() {
  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col items-center justify-center px-6 text-center">
        <Reveal i={0}>
          <h2
            className="swiss-hero text-paper leading-[1.0]"
            style={{ fontSize: 'clamp(48px, 7.2cqw, 118px)' }}
          >
            THANK YOU,
            <span className="block font-display italic font-normal normal-case tracking-normal text-accent mt-2">
              Prof. Por Lip.
            </span>
          </h2>
        </Reveal>
      </div>
    </div>
  );
}

export const SLIDE_COMPONENTS: React.ComponentType[] = [
  Slide01Cover,
  Slide02Omni,
  Slide03Veo,
  Slide04Wan21,
  Slide05WorkstationHover,
  Slide06MLArchitecture,
  Slide06Numbers,
  Slide07StepNeeded,
  Slide08Thanks,
];
