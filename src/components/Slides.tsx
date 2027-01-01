import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CountUp, Reveal, useSlideAnimation } from './MotionPrimitives';
import { MediaDropZone } from './MediaContext';

/* ============================================================================
   SLIDE 01 — REAL OR AI? (PURE VISUAL OPENING)
   ============================================================================ */
function Slide01Cover() {
  const { isStatic } = useSlideAnimation();
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col justify-between px-6 pt-7 pb-16 md:px-12 md:pt-9 md:pb-16">
        <div className="flex items-end justify-between gap-4">
          <Reveal i={0}>
            <h1
              className="swiss-hero text-paper"
              style={{ fontSize: 'clamp(40px, 5.4cqw, 84px)' }}
            >
              REAL OR{' '}
              <span className="font-display italic font-normal normal-case tracking-normal text-accent">
                AI?
              </span>
            </h1>
          </Reveal>

          {!isStatic && (
            <Reveal i={1}>
              <button
                type="button"
                onClick={() => setRevealed((r) => !r)}
                className={`rounded-md border-2 border-paper px-5 py-2.5 mono text-[12px] font-bold uppercase tracking-[0.14em] transition-all cursor-pointer shadow-[4px_4px_0_rgb(var(--paper))] ${
                  revealed
                    ? 'bg-paper text-surface'
                    : 'bg-accent text-surface hover:bg-accent-deep'
                }`}
              >
                {revealed ? 'HIDE' : 'REVEAL'}
              </button>
            </Reveal>
          )}
        </div>

        <div className="my-auto grid grid-cols-1 @xl:grid-cols-2 gap-6 py-4">
          {/* Specimen A — Real */}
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

          {/* Specimen B — 2026 AI */}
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
                      AI · OMNI 1.2 FLASH
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="h-2" aria-hidden="true" />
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

/* ============================================================================
   SLIDE 02 — OMNI (p8_omni_18.mp4 LIVE LOCALHOST RECORDING)
   ============================================================================ */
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

/* ============================================================================
   SLIDE 03 — VEO (p8_veo_17.mp4 LIVE LOCALHOST RECORDING)
   ============================================================================ */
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

/* ============================================================================
   SLIDE 04 — WAN2.1-14B (OPEN-SOURCE LIVE LOCALHOST RECORDING)
   ============================================================================ */
function Slide04Wan21() {
  return (
    <LiveRecordingSlide
      title="WAN2.1-14B"
      subtitle="Open-Source 14B"
      badge="OPEN WEIGHTS · HIGH RISK"
      badgeTone="croquet"
      slotId="live-wan21-rec"
      videoSrc="./media/live_wan21.mp4"
      posterSrc="./media/live_wan21_poster.jpg"
    />
  );
}

/* ============================================================================
   SLIDE 05 — INTERACTIVE WORKSTATION SCREENSHOT (HOVER TO INSPECT 6 MODULES)
   ============================================================================ */
interface HotspotSpec {
  id: string;
  code: string;
  title: string;
  desc: string;
  metric: string;
  tone: 'croquet' | 'accent' | 'amber';
  box: { left: number; top: number; width: number; height: number };
  popSide: 'bottom' | 'top' | 'left';
}

const WORKSTATION_HOTSPOTS: HotspotSpec[] = [
  {
    id: 'original',
    code: '01',
    title: 'Original RGB + Face Lock',
    desc: '478-point MediaPipe Kalman tracker locking face & eye ROIs across every frame.',
    metric: 'Kalman ROI Lock',
    tone: 'croquet',
    box: { left: 0.69, top: 6.89, width: 36.88, height: 35.0 },
    popSide: 'bottom',
  },
  {
    id: 'srm',
    code: '02',
    title: 'SRM Noise Residual Map',
    desc: '3-kernel high-pass filters exposing synthetic smoothing vs. real camera sensor grain.',
    metric: 'Face / Halo Sharpness',
    tone: 'accent',
    box: { left: 38.26, top: 6.89, width: 36.88, height: 35.0 },
    popSide: 'bottom',
  },
  {
    id: 'fft',
    code: '03',
    title: '2D FFT Frequency Spectrum',
    desc: 'Radial high-frequency roll-off & periodic Moiré spikes for GAN / screen-replay detection.',
    metric: 'Radial Power + Moiré',
    tone: 'croquet',
    box: { left: 0.69, top: 43.0, width: 36.88, height: 35.0 },
    popSide: 'top',
  },
  {
    id: 'flow',
    code: '04',
    title: 'Optical Flow Slippage',
    desc: 'Dense pixel motion vectors comparing face movement vs. background for boundary shear.',
    metric: 'Face / Outer Motion',
    tone: 'amber',
    box: { left: 38.26, top: 43.0, width: 36.88, height: 35.0 },
    popSide: 'top',
  },
  {
    id: 'eye',
    code: '05',
    title: 'Eye Forensics Lab',
    desc: 'Affine-stabilized eyes measuring cross-frame texture flicker, corneal glint sync & blinks.',
    metric: 'Flicker · Glint · EAR',
    tone: 'accent',
    box: { left: 77.01, top: 39.28, width: 21.88, height: 25.33 },
    popSide: 'left',
  },
  {
    id: 'rppg',
    code: '06',
    title: 'Skin Pulse (CHROM rPPG)',
    desc: 'Extracts cardiac blood-volume pulse across forehead & cheeks; synthetic skin breaks sync.',
    metric: 'BPM · Coherence · SNR',
    tone: 'croquet',
    box: { left: 77.01, top: 66.83, width: 21.88, height: 16.78 },
    popSide: 'left',
  },
];

function Slide05WorkstationHover() {
  const { isStatic } = useSlideAnimation();
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeSpot = WORKSTATION_HOTSPOTS.find((h) => h.id === activeId) ?? null;

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col justify-between px-6 pt-5 pb-14 md:px-12 md:pt-6 md:pb-14">
        <Reveal i={0} className="flex items-baseline justify-between gap-4 shrink-0">
          <h2
            className="swiss-title text-paper"
            style={{ fontSize: 'clamp(30px, 4.0cqw, 60px)' }}
          >
            INSIDE VIDEOGUARD
          </h2>
          <span className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-croquet">
            HOVER ANY PANEL TO INSPECT
          </span>
        </Reveal>

        <Reveal i={1} className="flex-1 min-h-0 flex items-center justify-center py-3">
          <div
            className="paper-card relative h-full max-h-[650px] aspect-[16/10] max-w-full bg-surface select-none"
            onMouseLeave={() => setActiveId(null)}
          >
            <img
              src="./media/workstation_live.png"
              alt="VideoGuard live workstation screenshot"
              className="h-full w-full object-fill block"
            />

            {/* Interactive Hover Hotspots locked to exact measured DOM coordinates */}
            {!isStatic &&
              WORKSTATION_HOTSPOTS.map((spot) => {
                const isHovered = activeId === spot.id;
                const borderCol =
                  spot.tone === 'accent'
                    ? 'border-accent'
                    : spot.tone === 'amber'
                      ? 'border-amber'
                      : 'border-croquet';
                const badgeBg =
                  spot.tone === 'accent'
                    ? 'bg-accent'
                    : spot.tone === 'amber'
                      ? 'bg-amber'
                      : 'bg-croquet';

                return (
                  <div
                    key={spot.id}
                    role="region"
                    aria-label={spot.title}
                    onMouseEnter={() => setActiveId(spot.id)}
                    onClick={() => setActiveId((prev) => (prev === spot.id ? null : spot.id))}
                    style={{
                      left: `${spot.box.left}%`,
                      top: `${spot.box.top}%`,
                      width: `${spot.box.width}%`,
                      height: `${spot.box.height}%`,
                    }}
                    className={`absolute rounded-lg transition-all duration-150 cursor-pointer ${
                      isHovered
                        ? `border-[3px] ${borderCol} bg-surface/10 shadow-[0_0_0_4px_rgba(18,22,30,0.16)] z-20`
                        : activeId !== null
                          ? 'bg-paper/20 border border-transparent z-10'
                          : 'border-2 border-transparent hover:border-paper/40 z-10'
                    }`}
                  >
                    {/* Minimal numbered corner target dot so viewers immediately know it's interactive */}
                    <span
                      className={`absolute top-1.5 right-1.5 px-1.5 py-0.5 mono text-[10px] font-bold text-surface transition-transform duration-150 shadow-sm ${badgeBg} ${
                        isHovered ? 'scale-110' : 'opacity-85'
                      }`}
                    >
                      {spot.code}
                    </span>
                  </div>
                );
              })}

            {/* Crisp Pop-Out Card anchored right next to the hovered module */}
            {!isStatic && (
              <AnimatePresence>
                {activeSpot && (
                  <motion.div
                    key={activeSpot.id}
                    initial={{ opacity: 0, scale: 0.96, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    style={
                      activeSpot.popSide === 'left'
                        ? {
                            right: `${100 - activeSpot.box.left + 1.5}%`,
                            top: `${Math.min(activeSpot.box.top, 64)}%`,
                          }
                        : activeSpot.popSide === 'bottom'
                          ? {
                              left: `${activeSpot.box.left + 1}%`,
                              top: `${activeSpot.box.top + activeSpot.box.height + 1.5}%`,
                            }
                          : {
                              left: `${activeSpot.box.left + 1}%`,
                              bottom: `${100 - activeSpot.box.top + 1.5}%`,
                            }
                    }
                    className="pointer-events-none absolute z-30 w-[310px] max-w-[38%] border-2 border-paper bg-surface p-3.5 shadow-[6px_6px_0_rgb(var(--paper))]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                        MODULE {activeSpot.code}
                      </span>
                      <span className="mono text-[10px] font-semibold text-croquet">
                        {activeSpot.metric}
                      </span>
                    </div>
                    <div className="text-[15px] font-extrabold text-paper leading-tight">
                      {activeSpot.title}
                    </div>
                    <p className="mt-1 text-[12.5px] text-muted leading-snug">
                      {activeSpot.desc}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 06 — HOURS & DATASET SCALE (PURE NUMBERS + 8-MODEL PHOTO WALL)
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

function Slide06DatasetHours() {
  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col justify-center px-6 pt-6 pb-14 md:px-12">
        <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-7 items-center">
          {/* Left 5 cols: Pure Big Numbers — Zero Paragraphs */}
          <div className="@3xl:col-span-5 grid grid-cols-2 gap-4">
            <Reveal i={0} className="paper-card p-5">
              <div style={{ fontSize: 'clamp(42px, 4.8cqw, 78px)' }}>
                <CountUp value="60+" className="swiss-hero text-paper block" delay={0.1} />
              </div>
              <div className="mt-2 mono text-[12px] font-bold uppercase tracking-[0.12em] text-paper">
                HOURS
              </div>
              <div className="mono text-[11px] text-muted mt-0.5">
                Collection &amp; GPU Runs
              </div>
            </Reveal>

            <Reveal i={1} className="paper-card p-5">
              <div style={{ fontSize: 'clamp(42px, 4.8cqw, 78px)' }}>
                <CountUp value="169" className="swiss-hero text-croquet block" delay={0.2} />
              </div>
              <div className="mt-2 mono text-[12px] font-bold uppercase tracking-[0.12em] text-croquet">
                OPEN-SOURCE
              </div>
              <div className="mono text-[11px] text-muted mt-0.5">
                6 Models · Colab A100
              </div>
            </Reveal>

            <Reveal i={2} className="paper-card p-5">
              <div style={{ fontSize: 'clamp(42px, 4.8cqw, 78px)' }}>
                <CountUp value="69" className="swiss-hero text-paper block" delay={0.3} />
              </div>
              <div className="mt-2 mono text-[12px] font-bold uppercase tracking-[0.12em] text-paper">
                CLOSED-SOURCE
              </div>
              <div className="mono text-[11px] text-muted mt-0.5">
                Veo 3.1 + Omni 1.2
              </div>
            </Reveal>

            <Reveal i={3} className="paper-card border-accent p-5 bg-accent/[0.04]">
              <div style={{ fontSize: 'clamp(42px, 4.8cqw, 78px)' }}>
                <CountUp value="7" className="swiss-hero text-accent block" delay={0.4} />
              </div>
              <div className="mt-2 mono text-[12px] font-bold uppercase tracking-[0.12em] text-accent">
                HD REAL CLIPS
              </div>
              <div className="mono text-[11px] text-muted mt-0.5">
                ML Bottleneck
              </div>
            </Reveal>
          </div>

          {/* Right 7 cols: Clean 8-Model Photo Wall */}
          <Reveal i={2} className="@3xl:col-span-7">
            <div className="grid grid-cols-2 @xl:grid-cols-4 gap-3">
              {MODELS_8.map((m) => (
                <div key={m.name} className="paper-card overflow-hidden">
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
                  <div className="border-t border-paper/30 bg-surface px-2.5 py-1.5 mono text-[10.5px] font-bold text-paper truncate">
                    {m.name}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 07 — DEEPSPEAK v2.0 (SIMPLE, DIRECT ASK WITH UPLOADED FORM PHOTO)
   ============================================================================ */
function Slide07DeepSpeak() {
  const { isStatic } = useSlideAnimation();

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col justify-center px-6 pt-6 pb-14 md:px-12">
        <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-8 items-center">
          {/* Left 6 cols: Ethan's Uploaded Form Screenshot (strictly bounded inside column!) */}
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

          {/* Right 6 cols: Pure, Minimal, Direct Statement */}
          <div className="@3xl:col-span-6 min-w-0 space-y-6">
            <Reveal i={1}>
              <h2
                className="swiss-hero text-paper"
                style={{ fontSize: 'clamp(38px, 5.2cqw, 80px)' }}
              >
                DEEPSPEAK
                <span className="block text-croquet">DATASET v2.0</span>
              </h2>
            </Reveal>

            <Reveal i={2}>
              <p className="text-[20px] @3xl:text-[26px] font-medium text-paper leading-snug max-w-[30ch]">
                High-resolution, diverse real human videos — the missing piece to push our ML accuracy past its ceiling.
              </p>
            </Reveal>

            <Reveal i={3}>
              <div className="inline-block border-l-4 border-l-accent bg-surface px-4 py-3 mono text-[13px] font-bold text-paper shadow-sm">
                Requires faculty supervisor email to apply.
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 08 — THANK YOU (PURE, QUIET, RESPECTFUL)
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
  Slide06DatasetHours,
  Slide07DeepSpeak,
  Slide08Thanks,
];
