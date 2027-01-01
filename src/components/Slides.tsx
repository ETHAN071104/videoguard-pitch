import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Lock } from 'lucide-react';
import {
  CountUp,
  Reveal,
  useSlideAnimation,
} from './MotionPrimitives';
import { MediaDropZone } from './MediaContext';

function PaperHeader({
  fig,
  section,
  rightTag,
}: {
  fig: string;
  section: string;
  rightTag: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-paper/20 pb-2.5 mb-3.5">
      <div className="flex items-center gap-2.5">
        <span className="inline-block h-3.5 w-1.5 bg-accent" aria-hidden="true" />
        <span className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-paper">
          {fig}
        </span>
        <span className="text-rule">/</span>
        <span className="mono text-[11px] uppercase tracking-[0.14em] text-muted">
          {section}
        </span>
      </div>
      <span className="hidden sm:inline mono text-[11px] uppercase tracking-[0.12em] text-croquet font-semibold">
        {rightTag}
      </span>
    </div>
  );
}

/* ============================================================================
   SLIDE 01 — COVER: REAL VS. 2026 AI VISUAL TURING TEST
   ============================================================================ */
function Slide01Cover() {
  const { isStatic } = useSlideAnimation();
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-5 pb-14 md:px-12 md:pt-7 md:pb-16">
        <PaperHeader
          fig="VIDEOGUARD"
          section="RESEARCH PREVIEW & DATA REQUEST"
          rightTag="PREPARED FOR PROF. POR LIP · 2026–2027"
        />

        {/* Hero Title Strip */}
        <div className="flex flex-col @3xl:flex-row @3xl:items-end justify-between gap-3">
          <div>
            <Reveal i={0}>
              <h1
                className="swiss-hero text-paper"
                style={{ fontSize: 'clamp(34px, 4.7cqw, 72px)' }}
              >
                WHICH HUMAN IS{' '}
                <span className="font-display italic font-normal normal-case tracking-normal text-accent">
                  Real?
                </span>
              </h1>
            </Reveal>
            <Reveal i={1}>
              <p className="mt-1.5 text-[14px] @3xl:text-[17px] text-muted max-w-[68ch]">
                Modern 2026 video generators synthesize human skin, motion, and lighting at cinema fidelity.
                Both frames below come directly from our evaluation corpus.
              </p>
            </Reveal>
          </div>

          <Reveal i={2}>
            {!isStatic ? (
              <button
                type="button"
                onClick={() => setRevealed((r) => !r)}
                className={`inline-flex items-center gap-2 rounded-lg border-2 px-4 py-2.5 mono text-[12px] font-bold uppercase tracking-[0.12em] transition-all cursor-pointer shadow-[4px_4px_0_rgb(var(--paper))] ${
                  revealed
                    ? 'border-paper bg-paper text-surface'
                    : 'border-paper bg-accent text-surface hover:bg-accent-deep'
                }`}
              >
                <Eye className="h-4 w-4" />
                <span>{revealed ? 'HIDE GROUND TRUTH' : 'REVEAL GROUND TRUTH'}</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-lg border-2 border-paper bg-accent px-4 py-2 mono text-[11px] font-bold uppercase tracking-[0.12em] text-surface">
                <Eye className="h-3.5 w-3.5" />
                <span>VISUAL TURING TEST</span>
              </div>
            )}
          </Reveal>
        </div>

        {/* Main 2-Plate Visual Contrast Stage */}
        <div className="my-3 grid grid-cols-1 @xl:grid-cols-2 gap-5 @3xl:gap-7 flex-1 min-h-0 items-center">
          {/* Plate A — Real Human */}
          <Reveal i={2} className="h-full flex flex-col justify-center">
            <div className="paper-card overflow-hidden flex flex-col">
              <div className="flex items-center justify-between border-b border-paper/80 bg-raised px-3.5 py-2">
                <span className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-paper">
                  FIG. 01A · SPECIMEN A
                </span>
                <span
                  className={`mono text-[11px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded ${
                    revealed
                      ? 'bg-croquet text-surface'
                      : 'bg-surface border border-rule text-muted'
                  }`}
                >
                  {revealed ? 'REAL CAMERA · VFHQ 1080P' : '16:9 · 1080P HUMAN'}
                </span>
              </div>
              <div className="relative aspect-video w-full bg-paper/5 overflow-hidden">
                <MediaDropZone
                  slotId="cover-real"
                  accept="image/*"
                  defaultSrc="./media/cover_real.jpg"
                  defaultAlt="Authentic 1080p human video frame"
                  isStatic={isStatic}
                  className="h-full w-full"
                  placeholder={<div className="h-full w-full bg-raised" />}
                />
                {revealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="pointer-events-none absolute bottom-3 left-3 border-l-4 border-l-surface bg-croquet px-3.5 py-2 shadow-md"
                  >
                    <div className="mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-surface">
                      GROUND TRUTH: AUTHENTIC CAMERA
                    </div>
                    <div className="mono text-[10px] text-surface/90">
                      VFHQ 1080p Real Human · Unmanipulated Footage
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Plate B — 2026 AI Human */}
          <Reveal i={3} className="h-full flex flex-col justify-center">
            <div className="paper-card overflow-hidden flex flex-col">
              <div className="flex items-center justify-between border-b border-paper/80 bg-raised px-3.5 py-2">
                <span className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-paper">
                  FIG. 01B · SPECIMEN B
                </span>
                <span
                  className={`mono text-[11px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded ${
                    revealed
                      ? 'bg-accent text-surface'
                      : 'bg-surface border border-rule text-muted'
                  }`}
                >
                  {revealed ? '100% AI · OMNI 1.2 FLASH' : '16:9 · 720P HUMAN'}
                </span>
              </div>
              <div className="relative aspect-video w-full bg-paper/5 overflow-hidden">
                <MediaDropZone
                  slotId="cover-ai"
                  accept="image/*"
                  defaultSrc="./media/cover_ai.jpg"
                  defaultAlt="2026 Gemini Omni 1.2 Flash AI-generated human frame"
                  isStatic={isStatic}
                  className="h-full w-full"
                  placeholder={<div className="h-full w-full bg-raised" />}
                />
                {revealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="pointer-events-none absolute bottom-3 left-3 border-l-4 border-l-surface bg-accent px-3.5 py-2 shadow-md"
                  >
                    <div className="mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-surface">
                      GROUND TRUTH: 100% AI · RISK 90.4%
                    </div>
                    <div className="mono text-[10px] text-surface/90">
                      Gemini Omni 1.2 Flash (Zero-Shot Unseen Generator)
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Academic Meta Strip */}
        <Reveal i={4}>
          <div className="grid grid-cols-2 @3xl:grid-cols-4 gap-3 border-t border-paper/20 pt-3">
            <div>
              <div className="footnote uppercase">Research Focus</div>
              <div className="text-[13px] font-semibold text-paper">2026 Generative Video Forensics</div>
            </div>
            <div>
              <div className="footnote uppercase">Self-Built AI Corpus</div>
              <div className="text-[13px] font-semibold text-paper">238 Videos · 8 Frontier Models</div>
            </div>
            <div>
              <div className="footnote uppercase">Core Bottleneck</div>
              <div className="text-[13px] font-semibold text-accent">HD Authentic Real-Human Shortage</div>
            </div>
            <div>
              <div className="footnote uppercase">Author</div>
              <div className="text-[13px] font-semibold text-paper">Ethan Lim · Independent Research</div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 02 — OMNI 1.2 FLASH (p8_omni_18.mp4)
   ============================================================================ */
function Slide02Omni() {
  const { isStatic } = useSlideAnimation();

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-5 pb-14 md:px-12 md:pt-7 md:pb-16">
        <PaperHeader
          fig="FIG. 02"
          section="CLOSED-SOURCE COMMERCIAL GENERATOR · UNSEEN ZERO-SHOT"
          rightTag="CLIP: p8_omni_18.mp4"
        />

        {/* Monumental Model Identification */}
        <Reveal i={0} className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-4">
            <h2 className="swiss-title text-paper">OMNI</h2>
            <span className="font-display italic text-[28px] @3xl:text-[42px] text-accent">
              1.2 Flash
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded border border-paper/30 bg-surface px-2.5 py-1 mono text-[11px] font-semibold text-paper">
              1280×720 · 16:9 · 24 FPS
            </span>
            <span className="rounded bg-accent px-2.5 py-1 mono text-[11px] font-bold uppercase text-surface">
              0 TRAIN CLIPS · ZERO-SHOT
            </span>
          </div>
        </Reveal>

        {/* Visual-First Grid: Left Playing Video | Right Real Forensic Proof */}
        <div className="my-3 grid grid-cols-1 @3xl:grid-cols-12 gap-5 flex-1 min-h-0 items-stretch">
          {/* Left 7 cols: Live looping MP4 */}
          <Reveal i={1} className="@3xl:col-span-7 flex flex-col">
            <div className="paper-card flex-1 flex flex-col overflow-hidden">
              <div className="flex items-center justify-between border-b border-paper/80 bg-raised px-3.5 py-2">
                <span className="mono text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                  LIVE SPECIMEN · p8_omni_18.mp4 (RAINY BUS TRAVEL VLOG)
                </span>
                <span className="mono text-[10px] text-muted">GOOGLE FLOW · 5.0S LOOP</span>
              </div>
              <div className="relative flex-1 min-h-[240px] bg-paper/10">
                <MediaDropZone
                  slotId="slide02-omni-video"
                  accept="video/*"
                  defaultSrc="./media/omni_18.mp4"
                  defaultPoster="./media/omni_18_orig.jpg"
                  defaultAlt="Gemini Omni 1.2 Flash p8_omni_18.mp4"
                  isStatic={isStatic}
                  className="h-full w-full"
                  mediaClassName="h-full w-full object-cover"
                  placeholder={<div className="h-full w-full bg-raised" />}
                />
              </div>
            </div>
          </Reveal>

          {/* Right 5 cols: Real Grad-CAM, SRM, Eye Forensics + Verified Score */}
          <Reveal i={2} className="@3xl:col-span-5 flex flex-col justify-between gap-3.5">
            {/* Forensic Evidence Strip */}
            <div className="grid grid-cols-2 gap-3">
              <div className="paper-card-subtle overflow-hidden">
                <div className="border-b border-rule bg-raised px-2.5 py-1 mono text-[10px] font-bold uppercase text-paper">
                  CF-ViT GRAD-CAM
                </div>
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src="./media/omni_18_cam.jpg"
                    alt="Omni 1.2 Flash CF-ViT Grad-CAM attention heatmap"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="paper-card-subtle overflow-hidden">
                <div className="border-b border-rule bg-raised px-2.5 py-1 mono text-[10px] font-bold uppercase text-paper">
                  SRM NOISE RESIDUAL
                </div>
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src="./media/omni_18_srm.jpg"
                    alt="Omni 1.2 Flash SRM noise residual"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Eye Forensics Strip */}
            <div className="paper-card-subtle overflow-hidden">
              <div className="flex items-center justify-between border-b border-rule bg-raised px-2.5 py-1">
                <span className="mono text-[10px] font-bold uppercase text-paper">
                  AFFINE EYE FORENSICS STRIP
                </span>
                <span className="mono text-[10px] text-muted">FLICKER 0.20 · FACE LOCK 100%</span>
              </div>
              <div className="h-[74px] w-full bg-[#0f1218] overflow-hidden">
                <img
                  src="./media/omni_18_eye.jpg"
                  alt="Omni 1.2 Flash eye forensics"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            {/* Verified Verdict Card */}
            <div className="paper-card border-l-[6px] border-l-accent p-4 flex flex-col gap-2.5">
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    VIDEOGUARD ZERO-SHOT RISK
                  </div>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <CountUp
                      value="90.4%"
                      className="swiss-hero text-accent"
                      delay={0.2}
                    />
                    <span className="rounded bg-accent/10 border border-accent/40 px-2 py-0.5 mono text-[10px] font-bold uppercase text-accent">
                      HIGH RISK
                    </span>
                  </div>
                </div>
                <div className="text-right mono text-[11px] text-muted">
                  <div>CF-ViT Mean: <strong className="text-paper">89.3%</strong></div>
                  <div>Peak Frame: <strong className="text-paper">97.1%</strong></div>
                </div>
              </div>
              <p className="text-[13px] text-muted leading-snug border-t border-rule pt-2">
                <strong className="text-paper">Key signal:</strong> Despite cinema-grade raindrops & lighting,
                our LoRA-adapted ViT generalizes to unseen Omni 1.2 Flash at <strong className="text-paper">15/18 (83.3%)</strong> overall.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 03 — VEO 3.1 - LITE (p8_veo_17.mp4 · 9:16 PORTRAIT)
   ============================================================================ */
function Slide03Veo() {
  const { isStatic } = useSlideAnimation();

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-5 pb-14 md:px-12 md:pt-7 md:pb-16">
        <PaperHeader
          fig="FIG. 03"
          section="CLOSED-SOURCE COMMERCIAL GENERATOR · 9:16 MOBILE PORTRAIT"
          rightTag="CLIP: p8_veo_17.mp4"
        />

        <Reveal i={0} className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-4">
            <h2 className="swiss-title text-paper">VEO</h2>
            <span className="font-display italic text-[28px] @3xl:text-[42px] text-amber">
              3.1 - Lite
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded border border-paper/30 bg-surface px-2.5 py-1 mono text-[11px] font-semibold text-paper">
              720×1280 · 9:16 · 8.0S
            </span>
            <span className="rounded bg-amber px-2.5 py-1 mono text-[11px] font-bold uppercase text-surface">
              HONEST STRESS-TEST CASE
            </span>
          </div>
        </Reveal>

        {/* Adaptive 3-Column Portrait Layout: 9:16 Video | 9:16 Grad-CAM | Forensic Breakdown */}
        <div className="my-3 grid grid-cols-1 @3xl:grid-cols-12 gap-5 flex-1 min-h-0 items-stretch">
          {/* Left 4 cols: Crisp 9:16 Playing Video */}
          <Reveal i={1} className="@3xl:col-span-4 flex flex-col min-h-0">
            <div className="paper-card flex-1 flex flex-col overflow-hidden min-h-0">
              <div className="flex items-center justify-between border-b border-paper/80 bg-raised px-3 py-1.5">
                <span className="mono text-[10px] font-bold uppercase tracking-[0.1em] text-paper">
                  LIVE · p8_veo_17.mp4
                </span>
                <span className="mono text-[10px] text-muted">9:16 SELFIE</span>
              </div>
              <div className="relative flex-1 min-h-[260px] bg-[#14171f] flex items-center justify-center overflow-hidden">
                <MediaDropZone
                  slotId="slide03-veo-video"
                  accept="video/*"
                  defaultSrc="./media/veo_17.mp4"
                  defaultPoster="./media/veo_17_orig.jpg"
                  defaultAlt="Google Veo 3.1 p8_veo_17.mp4 car selfie"
                  isStatic={isStatic}
                  className="h-full w-full"
                  mediaClassName="h-full w-full object-contain bg-[#14171f]"
                  placeholder={<div className="h-full w-full bg-raised" />}
                />
              </div>
            </div>
          </Reveal>

          {/* Center 4 cols: Tall 9:16 CF-ViT Grad-CAM */}
          <Reveal i={2} className="@3xl:col-span-4 flex flex-col min-h-0">
            <div className="paper-card flex-1 flex flex-col overflow-hidden min-h-0">
              <div className="flex items-center justify-between border-b border-paper/80 bg-raised px-3 py-1.5">
                <span className="mono text-[10px] font-bold uppercase tracking-[0.1em] text-paper">
                  CF-ViT GRAD-CAM HEATMAP
                </span>
                <span className="mono text-[10px] text-accent font-semibold">PEAK 79.4%</span>
              </div>
              <div className="relative flex-1 min-h-[260px] bg-[#14171f] overflow-hidden">
                <img
                  src="./media/veo_17_cam.jpg"
                  alt="Veo 3.1 Grad-CAM attention map"
                  className="h-full w-full object-contain bg-[#14171f]"
                />
              </div>
            </div>
          </Reveal>

          {/* Right 4 cols: Physical Views + Honest Verdict + Gap Insight */}
          <Reveal i={3} className="@3xl:col-span-4 flex flex-col justify-between gap-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="paper-card-subtle overflow-hidden">
                <div className="border-b border-rule bg-raised px-2 py-1 mono text-[10px] font-bold uppercase text-paper">
                  SRM NOISE
                </div>
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#14171f]">
                  <img
                    src="./media/veo_17_srm.jpg"
                    alt="Veo 3.1 SRM noise residual"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="paper-card-subtle overflow-hidden">
                <div className="border-b border-rule bg-raised px-2 py-1 mono text-[10px] font-bold uppercase text-paper">
                  OPTICAL FLOW
                </div>
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#14171f]">
                  <img
                    src="./media/veo_17_flow.jpg"
                    alt="Veo 3.1 optical flow"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="paper-card border-l-[6px] border-l-amber p-3.5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    FUSED RISK SCORE
                  </div>
                  <div className="flex items-baseline gap-2">
                    <CountUp
                      value="54.7%"
                      className="swiss-hero text-amber"
                      delay={0.2}
                    />
                    <span className="rounded bg-amber/15 border border-amber/40 px-2 py-0.5 mono text-[10px] font-bold uppercase text-amber">
                      REVIEW
                    </span>
                  </div>
                </div>
                <div className="text-right mono text-[11px] text-muted">
                  <div>CF-ViT: <strong className="text-paper">46.2%</strong></div>
                  <div>rPPG: <strong className="text-accent">-0.24</strong></div>
                </div>
              </div>

              <div className="rounded border border-amber/40 bg-amber/10 p-2.5 text-[12px] leading-snug text-paper">
                <strong className="mono text-[10px] uppercase tracking-[0.1em] text-amber block mb-0.5">
                  Why this clip matters for our paper:
                </strong>
                Only <strong>3 authentic 9:16 mobile videos</strong> exist in our current real pool —
                showing why naturalistic handheld reals are critical.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 04 — WAN2.1-T2V-14B (OPEN-SOURCE FLAGSHIP)
   ============================================================================ */
function Slide04Wan21() {
  const { isStatic } = useSlideAnimation();

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-5 pb-14 md:px-12 md:pt-7 md:pb-16">
        <PaperHeader
          fig="FIG. 04"
          section="OPEN-WEIGHT FRONTIER GENERATOR · SELF-GENERATED ON COLAB PRO A100"
          rightTag="CLIP: wan21_14b_wan_03.mp4"
        />

        <Reveal i={0} className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-3">
            <h2 className="swiss-title text-paper" style={{ fontSize: 'clamp(28px, 4.0cqw, 62px)' }}>
              WAN2.1-14B
            </h2>
            <span className="font-display italic text-[22px] @3xl:text-[32px] text-croquet">
              Open-Source Flagship
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded border border-paper/30 bg-surface px-2.5 py-1 mono text-[10.5px] font-semibold text-paper">
              832×480 · 16 FPS · 14B
            </span>
            <span className="rounded bg-croquet px-2.5 py-1 mono text-[10.5px] font-bold uppercase text-surface">
              5/5 (100%) ZERO-SHOT
            </span>
          </div>
        </Reveal>

        <div className="my-3 grid grid-cols-1 @3xl:grid-cols-12 gap-5 flex-1 min-h-0 items-stretch">
          {/* Left 7 cols: Live playing Wan2.1-14B */}
          <Reveal i={1} className="@3xl:col-span-7 flex flex-col">
            <div className="paper-card flex-1 flex flex-col overflow-hidden">
              <div className="flex items-center justify-between border-b border-paper/80 bg-raised px-3.5 py-2">
                <span className="mono text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                  LIVE SPECIMEN · wan21_14b_flagship_wan_03.mp4 (SUNLIT KITCHEN)
                </span>
                <span className="mono text-[10px] text-muted">COLAB A100 · OPEN WEIGHTS</span>
              </div>
              <div className="relative flex-1 min-h-[240px] bg-paper/10">
                <MediaDropZone
                  slotId="slide04-wan-video"
                  accept="video/*"
                  defaultSrc="./media/wan21_14b.mp4"
                  defaultPoster="./media/wan21_14b_orig.jpg"
                  defaultAlt="Wan2.1-T2V-14B open-source generated human portrait"
                  isStatic={isStatic}
                  className="h-full w-full"
                  mediaClassName="h-full w-full object-cover"
                  placeholder={<div className="h-full w-full bg-raised" />}
                />
              </div>
            </div>
          </Reveal>

          {/* Right 5 cols: Forensic Views + 35/65 Ablation Gain */}
          <Reveal i={2} className="@3xl:col-span-5 flex flex-col justify-between gap-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div className="paper-card-subtle overflow-hidden">
                <div className="border-b border-rule bg-raised px-2.5 py-1 mono text-[10px] font-bold uppercase text-paper">
                  CF-ViT GRAD-CAM
                </div>
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src="./media/wan21_14b_cam.jpg"
                    alt="Wan2.1-14B Grad-CAM heatmap"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="paper-card-subtle overflow-hidden">
                <div className="border-b border-rule bg-raised px-2.5 py-1 mono text-[10px] font-bold uppercase text-paper">
                  OPTICAL FLOW
                </div>
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src="./media/wan21_14b_flow.jpg"
                    alt="Wan2.1-14B optical flow slippage"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="paper-card-subtle overflow-hidden">
              <div className="flex items-center justify-between border-b border-rule bg-raised px-2.5 py-1">
                <span className="mono text-[10px] font-bold uppercase text-paper">
                  EYE FORENSICS + rPPG COHERENCE
                </span>
                <span className="mono text-[10px] text-accent font-semibold">
                  FLICKER 0.27 · rPPG -0.20
                </span>
              </div>
              <div className="h-[74px] w-full bg-[#0f1218] overflow-hidden">
                <img
                  src="./media/wan21_14b_eye.jpg"
                  alt="Wan2.1-14B eye forensics"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="paper-card border-l-[6px] border-l-accent p-4 flex flex-col gap-2.5">
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    PARETO 35/65 UPGRADED RISK
                  </div>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <CountUp
                      value="86.4%"
                      className="swiss-hero text-accent"
                      delay={0.2}
                    />
                    <span className="rounded bg-croquet/10 border border-croquet/40 px-2 py-0.5 mono text-[10px] font-bold uppercase text-croquet">
                      +21.2% vs v1
                    </span>
                  </div>
                </div>
                <div className="text-right mono text-[11px] text-muted">
                  <div>v1 (65/35): <strong className="text-paper">65.2%</strong></div>
                  <div>CF-ViT 35/65: <strong className="text-paper">74.5%</strong></div>
                </div>
              </div>
              <p className="text-[13px] text-muted leading-snug border-t border-rule pt-2">
                <strong className="text-paper">Why wide context won:</strong> Shifting dual-scale weights
                to <strong className="text-paper">35% tight / 65% wide (2.6×)</strong> exposed hair-neck &amp; lighting boundaries, catching <strong className="text-paper">5/5</strong> Wan2.1-14B clips.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 05 — DATASET COLLECTION EFFORT & 8-MODEL SPECIMEN SHEET
   ============================================================================ */
const MODELS_8 = [
  { name: 'Veo 3.1 - Lite', type: 'Closed', count: 51, src: './media/veo_17_orig.jpg' },
  { name: 'Omni 1.2 Flash', type: 'Closed', count: 18, src: './media/omni_18_orig.jpg' },
  { name: 'Wan2.1-T2V-14B', type: 'Open', count: 30, src: './media/wan21_14b_orig.jpg' },
  { name: 'LTX-0.9.7 (13B)', type: 'Open', count: 30, src: './media/model_ltx097.jpg' },
  { name: 'Wan2.1-T2V-1.3B', type: 'Open', count: 30, src: './media/model_wan13b.jpg' },
  { name: 'LTX-0.9.5 (2B)', type: 'Open', count: 29, src: './media/model_ltx095.jpg' },
  { name: 'Hunyuan 13B', fullName: 'HunyuanVideo-13B', type: 'Open', count: 25, src: './media/model_hunyuan13b.jpg' },
  { name: 'CogVideoX 5B', fullName: 'CogVideoX1.5-5B', type: 'Open', count: 25, src: './media/model_cogvideox5b.jpg' },
];

function Slide05Corpus() {
  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-5 pb-14 md:px-12 md:pt-7 md:pb-16">
        <PaperHeader
          fig="FIG. 05"
          section="SELF-GENERATED 2025–2026 CORPUS & ENGINEERING EFFORT"
          rightTag="DEC 22, 2026 – JAN 01, 2027 · 42 COMMITS"
        />

        <Reveal i={0}>
          <h2 className="swiss-title text-paper" style={{ fontSize: 'clamp(28px, 4.1cqw, 64px)' }}>
            10 DAYS.{' '}
            <span className="text-croquet">169 OPEN-SOURCE.</span>{' '}
            <span className="text-accent">238 TOTAL.</span>
          </h2>
        </Reveal>

        <div className="my-3 grid grid-cols-1 @3xl:grid-cols-12 gap-5 flex-1 min-h-0 items-stretch">
          {/* Left 5 cols: Effort Numbers & Distribution Bars */}
          <Reveal i={1} className="@3xl:col-span-5 flex flex-col justify-between gap-3">
            {/* 3 Hero Metric Tiles */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="paper-card p-3">
                <div className="mono text-[10px] font-bold uppercase text-croquet">OPEN WEIGHTS</div>
                <CountUp value="169" className="swiss-hero text-[36px] @3xl:text-[46px] text-croquet block mt-1" delay={0.15} />
                <div className="mono text-[10px] text-muted mt-1">6 Models · Colab A100</div>
              </div>
              <div className="paper-card p-3">
                <div className="mono text-[10px] font-bold uppercase text-accent">CLOSED FLOW</div>
                <CountUp value="69" className="swiss-hero text-[36px] @3xl:text-[46px] text-accent block mt-1" delay={0.25} />
                <div className="mono text-[10px] text-muted mt-1">Veo 3.1 + Omni 1.2</div>
              </div>
              <div className="paper-card p-3">
                <div className="mono text-[10px] font-bold uppercase text-paper">SPRINT TIME</div>
                <CountUp value="10d" className="swiss-hero text-[36px] @3xl:text-[46px] text-paper block mt-1" delay={0.35} />
                <div className="mono text-[10px] text-muted mt-1">8 Phases · 42 Commits</div>
              </div>
            </div>

            {/* Clean Per-Model Bar Chart */}
            <div className="paper-card-subtle p-3.5 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-rule pb-2 mb-2">
                <span className="mono text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                  SELF-GENERATED CLIPS BY ARCHITECTURE
                </span>
                <span className="mono text-[10px] text-muted">n = 238</span>
              </div>
              <div className="space-y-1.5">
                {MODELS_8.map((m) => (
                  <div key={m.name} className="grid grid-cols-12 items-center gap-2">
                    <div className="col-span-5 mono text-[11px] text-paper truncate font-medium">
                      {m.name}
                    </div>
                    <div className="col-span-5 h-3.5 rounded-sm bg-raised overflow-hidden border border-rule/60">
                      <div
                        className={`h-full ${m.type === 'Open' ? 'bg-croquet' : 'bg-accent'}`}
                        style={{ width: `${(m.count / 51) * 100}%` }}
                      />
                    </div>
                    <div className="col-span-2 text-right mono text-[11px] font-bold text-paper tabular">
                      {m.count}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-rule pt-2 mono text-[10px] text-muted">
                <span>+42 external TalkingHeadBench (kept separate)</span>
                <span className="text-croquet font-semibold">Blue = Open · Red = Closed</span>
              </div>
            </div>
          </Reveal>

          {/* Right 7 cols: 4x2 Visual Contact Sheet of ALL 8 Models */}
          <Reveal i={2} className="@3xl:col-span-7 flex flex-col">
            <div className="paper-card p-3 flex-1 flex flex-col">
              <div className="flex items-center justify-between border-b border-rule pb-2 mb-2.5">
                <span className="mono text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                  VISUAL CONTACT SHEET — ALL 8 SELF-GENERATED 2025–2026 MODELS
                </span>
                <span className="mono text-[10px] text-muted">100% REAL SAMPLES FROM CORPUS</span>
              </div>
              <div className="grid grid-cols-2 @xl:grid-cols-4 gap-2.5 flex-1">
                {MODELS_8.map((m) => (
                  <div
                    key={m.name}
                    className="flex flex-col overflow-hidden rounded border border-paper/30 bg-surface"
                  >
                    <div className="relative flex-1 min-h-[105px] overflow-hidden bg-paper/10">
                      <img
                        src={m.src}
                        alt={m.name}
                        className="h-full w-full object-cover"
                      />
                      <span
                        className={`absolute top-1.5 left-1.5 rounded px-1.5 py-0.5 mono text-[9px] font-bold uppercase text-surface ${
                          m.type === 'Open' ? 'bg-croquet' : 'bg-accent'
                        }`}
                      >
                        {m.type} · {m.count}
                      </span>
                    </div>
                    <div className="border-t border-rule bg-raised px-2 py-1 mono text-[9.5px] font-bold text-paper truncate">
                      {m.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 06 — LIVE WORKSTATION RECORDING & PAPER RESEARCH POTENTIAL
   ============================================================================ */
function Slide06Workstation() {
  const { isStatic } = useSlideAnimation();

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-5 pb-14 md:px-12 md:pt-7 md:pb-16">
        <PaperHeader
          fig="FIG. 06"
          section="NEW SYNCHRONIZED RECORDING · OMNI + WAN2.1-14B + VEO 3.1"
          rightTag="6-STREAM LIVE FORENSIC ENGINE"
        />

        <Reveal i={0} className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="swiss-title text-paper" style={{ fontSize: 'clamp(28px, 4.0cqw, 62px)' }}>
            ENGINEERED FOR AN{' '}
            <span className="font-display italic font-normal normal-case tracking-normal text-croquet">
              IEEE Paper.
            </span>
          </h2>
          <span className="mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            SILENT 38S SUPPLEMENTAL RECORDING · ZERO FABRICATED SCORES
          </span>
        </Reveal>

        <div className="my-3 grid grid-cols-1 @3xl:grid-cols-12 gap-5 flex-1 min-h-0 items-stretch">
          {/* Left 8 cols: Embedded New Recorded Showcase Video */}
          <Reveal i={1} className="@3xl:col-span-8 flex flex-col justify-center">
            <div className="paper-card flex flex-col overflow-hidden">
              <div className="flex items-center justify-between border-b border-paper/80 bg-raised px-3.5 py-2">
                <span className="mono text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                  LIVE PLAYBACK · p8_omni_18.mp4 → wan21_14b → p8_veo_17.mp4
                </span>
                <span className="mono text-[10px] font-semibold text-accent">
                  ALL 6 STREAMS DIRECT FROM BACKEND
                </span>
              </div>
              <div className="relative aspect-video w-full bg-ink overflow-hidden">
                <MediaDropZone
                  slotId="slide06-workstation-demo"
                  accept="video/*"
                  defaultSrc="./media/workstation_showcase.mp4"
                  defaultPoster="./media/omni_18_cam.jpg"
                  defaultAlt="VideoGuard synchronized 6-stream showcase recording"
                  isStatic={isStatic}
                  className="h-full w-full"
                  mediaClassName="h-full w-full object-cover"
                  placeholder={<div className="h-full w-full bg-raised" />}
                />
              </div>
              <div className="grid grid-cols-3 divide-x divide-rule border-t border-paper/80 bg-raised">
                <div className="px-3 py-2">
                  <div className="mono text-[9.5px] text-muted uppercase">00:03 – 00:13 · UNSEEN</div>
                  <div className="mono text-[11px] font-bold text-paper">
                    OMNI 1.2 FLASH · <span className="text-accent">90.4%</span>
                  </div>
                </div>
                <div className="px-3 py-2">
                  <div className="mono text-[9.5px] text-muted uppercase">00:13 – 00:23 · OPEN 14B</div>
                  <div className="mono text-[11px] font-bold text-paper">
                    WAN2.1-14B · <span className="text-accent">86.4%</span>
                  </div>
                </div>
                <div className="px-3 py-2">
                  <div className="mono text-[9.5px] text-muted uppercase">00:23 – 00:35 · 9:16 SELFIE</div>
                  <div className="mono text-[11px] font-bold text-paper">
                    VEO 3.1 - LITE · <span className="text-amber">54.7%</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right 4 cols: 4 Empirical Proof-of-Potential Research Findings */}
          <Reveal i={2} className="@3xl:col-span-4 flex flex-col justify-between gap-2.5">
            {[
              {
                idx: '01',
                tag: 'MULTI-SIGNAL ENGINE',
                title: '3-Layer Forensic Pipeline',
                desc: 'Physical CV (SRM, 2D FFT, Flow, Eye, rPPG) + Dual-Scale CF-ViT LoRA + Calibrated Multi-Vector Fusion.',
                color: 'text-croquet',
              },
              {
                idx: '02',
                tag: 'EMPIRICAL AUTOPSY',
                title: 'Rank-1 LoRA Collapse Fix',
                desc: 'SVD audit exposed layer.10–11 fc2 collapse (s₁=99%); 35/65 wide crop lifted 74-clip recall 74.3% → 81.1% and cut real FPR 5.0% → 2.5%.',
                color: 'text-accent',
              },
              {
                idx: '03',
                tag: 'EVALUATION RIGOR',
                title: 'SHA-256 Sealed Protocol',
                desc: 'Identity-grouped StratifiedGroupKFold, Wilson 95% CIs, single-shot blind test (0.881 AUC, 0.902 OOF).',
                color: 'text-croquet',
              },
              {
                idx: '04',
                tag: 'PHASE 8 READY',
                title: 'Anti-Collapse Trainer Built',
                desc: 'Effective-rank regularization + Leave-Generator-Out trainer verified (19/19 unit tests), gated on ≥150 diverse HD reals.',
                color: 'text-paper',
              },
            ].map((item) => (
              <div
                key={item.idx}
                className="paper-card-subtle p-3 flex items-start gap-3 flex-1"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-paper/30 bg-raised mono text-[11px] font-bold text-paper">
                  {item.idx}
                </div>
                <div className="min-w-0">
                  <div className={`mono text-[10px] font-bold uppercase tracking-[0.12em] ${item.color}`}>
                    {item.tag}
                  </div>
                  <div className="text-[14px] font-bold text-paper leading-tight mt-0.5">
                    {item.title}
                  </div>
                  <p className="text-[12px] text-muted leading-snug mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 07 — THE REAL-VIDEO BOTTLENECK (WHY ML HITS A CEILING)
   ============================================================================ */
const DOMAIN_FPR = [
  { label: 'HDTF 512p (1:1 tight, 269px)', n: 19, fpr: 5.3, ci: '[0.9, 24.6%]', color: 'bg-croquet' },
  { label: 'CelebV-HQ (1:1 tight, 430px)', n: 32, fpr: 9.4, ci: '[3.2, 24.2%]', color: 'bg-croquet' },
  { label: 'HDTF 720p (studio wide)', n: 11, fpr: 18.2, ci: '[5.1, 47.7%]', color: 'bg-amber' },
  { label: 'FF++ C23 (480p wide, 101px)', n: 24, fpr: 25.0, ci: '[12.0, 44.9%]', color: 'bg-amber' },
  { label: 'VFHQ 1080p (16:9 HD, 133px)', n: 4, fpr: 75.0, ci: '[30.0, 95.4%]', color: 'bg-accent' },
];

function Slide07Bottleneck() {
  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-5 pb-14 md:px-12 md:pt-7 md:pb-16">
        <PaperHeader
          fig="FIG. 07"
          section="EMPIRICAL BOTTLENECK · WHY DETECTOR ACCURACY PLATEAUS"
          rightTag="FRAMING & RESOLUTION CONFOUNDER"
        />

        <Reveal i={0}>
          <h2 className="swiss-title text-paper" style={{ fontSize: 'clamp(28px, 4.1cqw, 62px)' }}>
            ABUNDANT AI.{' '}
            <span className="text-accent">STARVED OF HD REAL HUMANS.</span>
          </h2>
        </Reveal>

        <div className="my-3 grid grid-cols-1 @3xl:grid-cols-12 gap-5 flex-1 min-h-0 items-stretch">
          {/* Left 6 cols: Visual Proof of Legacy Real Data vs Modern AI */}
          <Reveal i={1} className="@3xl:col-span-6 flex flex-col gap-3">
            <div className="paper-card p-3.5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-rule pb-2 mb-2.5">
                  <span className="mono text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                    MY CURRENT REAL TRAINING POOL (ONLY n = 93 CLIPS)
                  </span>
                  <span className="rounded bg-accent/10 px-2 py-0.5 mono text-[10px] font-bold text-accent">
                    54.8% LEGACY 1:1 CROPS
                  </span>
                </div>

                {/* 3 Actual Legacy Real Frames */}
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    {
                      src: './media/legacy_hdtf512.jpg',
                      tag: 'HDTF · 512×512',
                      sub: '1:1 tight face (n=19)',
                    },
                    {
                      src: './media/legacy_celebvhq.jpg',
                      tag: 'CelebV-HQ · 1:1',
                      sub: 'Giant close-up (n=32)',
                    },
                    {
                      src: './media/legacy_ffpp.jpg',
                      tag: 'FF++ · 640×480',
                      sub: 'Old TV news (n=24)',
                    },
                  ].map((item) => (
                    <div key={item.tag} className="overflow-hidden rounded border border-paper/30 bg-surface">
                      <div className="aspect-square w-full overflow-hidden">
                        <img src={item.src} alt={item.tag} className="h-full w-full object-cover" />
                      </div>
                      <div className="border-t border-rule bg-raised px-2 py-1.5">
                        <div className="mono text-[10px] font-bold text-paper">{item.tag}</div>
                        <div className="mono text-[9px] text-muted">{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Quantitative Framing & Resolution Mismatch Table */}
                <div className="mt-3 border border-rule bg-surface">
                  <div className="grid grid-cols-12 border-b border-rule bg-raised px-2.5 py-1.5 mono text-[9.5px] font-bold uppercase text-muted">
                    <span className="col-span-5">DISTRIBUTION METRIC</span>
                    <span className="col-span-3 text-right">REAL POOL (n=93)</span>
                    <span className="col-span-4 text-right">2026 AI (n=238)</span>
                  </div>
                  <div className="divide-y divide-rule text-[11.5px] mono">
                    <div className="grid grid-cols-12 px-2.5 py-1.5">
                      <span className="col-span-5 text-paper">1:1 Pre-Cropped Faces</span>
                      <span className="col-span-3 text-right font-bold text-accent">54.8% (51)</span>
                      <span className="col-span-4 text-right text-muted">0.0% (0)</span>
                    </div>
                    <div className="grid grid-cols-12 px-2.5 py-1.5">
                      <span className="col-span-5 text-paper">HD 16:9 / 9:16 Natural</span>
                      <span className="col-span-3 text-right font-bold text-accent">7.5% (7)</span>
                      <span className="col-span-4 text-right font-bold text-croquet">100.0% (238)</span>
                    </div>
                    <div className="grid grid-cols-12 px-2.5 py-1.5">
                      <span className="col-span-5 text-paper">Median Face Width</span>
                      <span className="col-span-3 text-right font-bold text-paper">269–430 px</span>
                      <span className="col-span-4 text-right font-bold text-paper">106–125 px</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Imbalance Visual Summary */}
              <div className="mt-3 border-l-4 border-l-accent bg-accent/[0.06] px-3 py-2">
                <div className="mono text-[10px] font-bold uppercase tracking-[0.12em] text-accent">
                  EMPIRICAL CONFOUNDER · FRAMING × FACE SCALE
                </div>
                <p className="mt-0.5 text-[12px] text-paper leading-snug">
                  Because legacy real datasets are tight 1:1 close-ups while 2026 AI videos are wide natural scenes, the ViT penalizes authentic HD footage.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right 6 cols: Measured OOF FPR Explosion by Real Capture Domain */}
          <Reveal i={2} className="@3xl:col-span-6 flex flex-col gap-3">
            <div className="paper-card p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-rule pb-2 mb-3">
                  <span className="mono text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                    MEASURED REAL-VIDEO FALSE POSITIVE RATE (OOF @ 0.50)
                  </span>
                  <span className="mono text-[10px] font-bold text-accent">
                    OVERALL: 17.2% OOF · 14.3% SEALED
                  </span>
                </div>

                <div className="space-y-3.5">
                  {DOMAIN_FPR.map((row) => (
                    <div key={row.label} className="space-y-1">
                      <div className="flex items-baseline justify-between gap-2 text-[12px]">
                        <span className="font-semibold text-paper truncate">
                          {row.label}{' '}
                          <span className="mono text-[10.5px] text-muted font-normal">(n={row.n})</span>
                        </span>
                        <span className="mono text-[11px] font-bold text-paper tabular shrink-0">
                          {row.fpr.toFixed(1)}%{' '}
                          <span className="font-normal text-muted text-[10px]">CI {row.ci}</span>
                        </span>
                      </div>
                      <div className="h-3.5 w-full rounded-sm bg-raised border border-rule/70 overflow-hidden">
                        <div
                          className={`h-full ${row.color}`}
                          style={{ width: `${Math.max(row.fpr, 4)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Supply vs Demand Bar */}
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-rule pt-3">
                <div className="rounded border border-rule bg-raised p-2.5">
                  <div className="mono text-[10px] uppercase text-croquet font-bold">2026 AI SUPPLY</div>
                  <div className="swiss-hero text-[28px] text-paper mt-0.5">238 CLIPS</div>
                  <div className="mono text-[10px] text-muted">Generated solo · Easy to scale</div>
                </div>
                <div className="rounded border border-accent/50 bg-accent/[0.06] p-2.5">
                  <div className="mono text-[10px] uppercase text-accent font-bold">HD NATURAL REALS</div>
                  <div className="swiss-hero text-[28px] text-accent mt-0.5">7 CLIPS</div>
                  <div className="mono text-[10px] text-muted">4 VFHQ 1080p + 3 Mobile 9:16</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 08 — THE ASK: DEEPSPEAK DATASET v2.0 (ETHAN'S UPLOADED SCREENSHOT!)
   ============================================================================ */
function Slide08DeepSpeak() {
  const { isStatic } = useSlideAnimation();

  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-5 pb-14 md:px-12 md:pt-7 md:pb-16">
        <PaperHeader
          fig="FIG. 08"
          section="TARGET AUTHENTIC DATASET APPLICATION · ACADEMIC SUPERVISION"
          rightTag="FARID LAB · DEEPSPEAK v2.0"
        />

        <Reveal i={0} className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="swiss-title text-paper" style={{ fontSize: 'clamp(28px, 4.1cqw, 62px)' }}>
            UNLOCKING{' '}
            <span className="text-croquet">DEEPSPEAK v2.0</span>
          </h2>
          <span className="rounded border border-accent/50 bg-accent/10 px-3 py-1 mono text-[11px] font-bold uppercase text-accent">
            REQUIRES FACULTY SUPERVISOR EMAIL
          </span>
        </Reveal>

        <div className="my-3 grid grid-cols-1 @3xl:grid-cols-12 gap-6 flex-1 min-h-0 items-stretch">
          {/* Left 6 cols: Ethan's Actual Uploaded DeepSpeak v2.0 Form Screenshot (Aspect-Locked Callout!) */}
          <Reveal i={1} className="@3xl:col-span-6 flex flex-col justify-center min-h-0">
            <div className="paper-card flex flex-col overflow-hidden max-h-full">
              <div className="flex items-center justify-between border-b border-paper/80 bg-raised px-3.5 py-2 shrink-0">
                <span className="mono text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                  OFFICIAL APPLICATION FORM · FARIDLAB / DEEPSPEAK v2.0
                </span>
                <span className="mono text-[10px] text-accent font-bold">REQUIRED FIELD</span>
              </div>
              <div className="bg-surface p-3 flex items-center justify-center min-h-0 overflow-hidden">
                <div className="relative h-full max-h-[480px] aspect-[571/603] mx-auto overflow-hidden border border-rule/60">
                  <MediaDropZone
                    slotId="slide08-deepspeak-form"
                    accept="image/*"
                    defaultSrc="./media/deepspeak_v2_form.jpg"
                    defaultAlt="DeepSpeak Dataset v2.0 Request Form showing required Supervisor Email field"
                    isStatic={isStatic}
                    className="h-full w-full"
                    mediaClassName="h-full w-full object-fill"
                    placeholder={<div className="h-full w-full bg-raised" />}
                  />
                  {/* Exact image-locked overlay over the Supervisor Email card (65.0%..87.5% height) */}
                  <div
                    className="pointer-events-none absolute rounded border-[2.5px] border-accent bg-accent/[0.05] shadow-[0_0_0_2px_rgba(196,40,41,0.14)]"
                    style={{
                      top: '65.2%',
                      height: '22.6%',
                      left: '4.2%',
                      right: '4.2%',
                    }}
                  >
                    <span className="absolute -top-2.5 right-2 rounded-sm bg-accent px-1.5 py-0.5 mono text-[9px] font-bold uppercase tracking-[0.08em] text-surface">
                      SUPERVISOR EMAIL REQUIRED *
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right 6 cols: What DeepSpeak v2.0 Immediately Unlocks */}
          <Reveal i={2} className="@3xl:col-span-6 flex flex-col justify-between gap-3">
            <div className="paper-card p-4 flex flex-col gap-3">
              <div className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-croquet">
                WHAT THIS SINGLE DATASET UNLOCKS IMMEDIATELY
              </div>

              {[
                {
                  num: '01',
                  title: 'Diverse High-Definition Authentic Webcams',
                  body: 'Consenting real human footage across age groups, skin tones, eyewear, glasses, low-light & natural uncropped framing — eliminating our 1:1 framing shortcut.',
                },
                {
                  num: '02',
                  title: 'Phase 8 Retraining & Protocol v2.0 Blind Exam',
                  body: 'Unlocks our ready-to-run Anti-Collapse LoRA trainer (≥150 diverse reals) and a brand-new identity-disjoint blind test set targeting Real FPR < 10% & AUC > 0.94.',
                },
                {
                  num: '03',
                  title: 'Direct Path to IEEE TIFS / IEEE TCE Paper',
                  body: 'Completes the full SOTA benchmark (Xception, SBI, NPR, UnivFD, CF-ViT) + Leave-Generator-Out ablations across 8 frontier 2025–2026 video models.',
                },
              ].map((step) => (
                <div key={step.num} className="flex items-start gap-3 border-t border-rule pt-3 first:border-t-0 first:pt-0">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-paper mono text-[11px] font-bold text-surface">
                    {step.num}
                  </span>
                  <div>
                    <div className="text-[14px] font-bold text-paper">{step.title}</div>
                    <p className="text-[12.5px] text-muted leading-snug mt-0.5">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Governance & Ethics Pledge */}
            <div className="rounded-lg border-2 border-paper bg-raised p-3.5 flex items-start gap-3">
              <Lock className="h-5 w-5 text-croquet shrink-0 mt-0.5" />
              <div className="text-[12.5px] text-paper leading-snug">
                <strong className="mono text-[10px] uppercase tracking-[0.12em] text-croquet block mb-0.5">
                  STRICT ACADEMIC GOVERNANCE &amp; PRIVACY
                </strong>
                Core VideoGuard repository &amp; datasets remain <strong>strictly private</strong>.
                DeepSpeak v2.0 will be used exclusively for non-commercial academic evaluation under licence terms — zero redistribution, zero generative training.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 09 — THANK YOU, PROF. POR LIP (SERIOUS ACADEMIC EDITORIAL CLOSING)
   ============================================================================ */
function Slide09Thanks() {
  return (
    <div className="slide-scroll paper-grid relative bg-ink">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-5 pb-14 md:px-12 md:pt-7 md:pb-16">
        <PaperHeader
          fig="09 · ACKNOWLEDGEMENTS"
          section="RESEARCH ROADMAP & SUPERVISION REQUEST"
          rightTag="VIDEOGUARD · ACADEMIC PAPER TRACK"
        />

        <div className="my-auto grid grid-cols-1 @3xl:grid-cols-12 gap-8 items-center">
          {/* Left 7 cols: Dignified Gratitude & Objective */}
          <div className="@3xl:col-span-7 space-y-5">
            <Reveal i={0}>
              <div className="mono text-[11px] font-bold uppercase tracking-[0.16em] text-croquet border-l-4 border-l-croquet pl-3">
                ACADEMIC ACKNOWLEDGEMENT
              </div>
            </Reveal>

            <Reveal i={1}>
              <h2
                className="swiss-hero text-paper leading-[0.95]"
                style={{ fontSize: 'clamp(42px, 5.8cqw, 92px)' }}
              >
                THANK YOU,
                <span className="block font-display italic font-normal normal-case tracking-normal text-accent mt-1">
                  Prof. Por Lip.
                </span>
              </h2>
            </Reveal>

            <Reveal i={2}>
              <p className="text-[16px] @3xl:text-[19px] text-muted leading-relaxed max-w-[54ch]">
                Thank you for your guidance and encouragement in shaping <strong className="text-paper">VideoGuard</strong> into
                a formal academic paper. Once <strong className="text-paper">DeepSpeak Dataset v2.0</strong> access is approved,
                I am ready to execute the full Phase 8 retraining, SOTA benchmark table, and manuscript draft.
              </p>
            </Reveal>

            <Reveal i={3}>
              <div className="grid grid-cols-1 sm:grid-cols-[1.35fr_1fr_1fr] gap-3 pt-2">
                <div className="paper-card-subtle p-3.5">
                  <div className="mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    RESEARCHER
                  </div>
                  <div className="mt-1 text-[14px] font-bold text-paper">Ethan Lim</div>
                  <div className="mono text-[10.5px] text-croquet mt-0.5 whitespace-nowrap">
                    ethanlimyk1104@gmail.com
                  </div>
                </div>
                <div className="paper-card-subtle p-3.5">
                  <div className="mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    THIS PREVIEW REPO
                  </div>
                  <div className="mt-1 text-[14px] font-bold text-paper">videoguard-pitch</div>
                  <div className="mono text-[11px] text-muted mt-0.5">Companion HTML deck only</div>
                </div>
                <div className="paper-card-subtle p-3.5">
                  <div className="mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    MAIN REPOSITORY
                  </div>
                  <div className="mt-1 text-[14px] font-bold text-paper">Strictly Private</div>
                  <div className="mono text-[11px] text-accent mt-0.5">Dataset &amp; vault protection</div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right 5 cols: Crisp Quantitative Paper Readiness Summary Table */}
          <Reveal i={2} className="@3xl:col-span-5">
            <div className="paper-card p-5">
              <div className="border-b-2 border-paper pb-2.5 mb-3 flex items-center justify-between">
                <span className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-paper">
                  TABLE 01 · VERIFIED MILESTONE SUMMARY
                </span>
                <span className="mono text-[10px] text-muted">JAN 2027</span>
              </div>

              <table className="w-full text-left border-collapse">
                <tbody className="divide-y divide-rule text-[13px]">
                  {[
                    ['Self-Generated AI Corpus', '238 clips (8 models)'],
                    ['Open-Source / Closed-Source', '169 Colab / 69 Flow'],
                    ['Unseen 74-Clip Recall (35/65)', '81.1% (60 / 74)'],
                    ['Phase 7 OOF / Blind AUC', '0.902 / 0.881'],
                    ['Current Real-Video Pool', '93 clips (7 HD natural)'],
                    ['Immediate Phase 8 Target', 'Real FPR < 10%, AUC > 0.94'],
                  ].map(([k, v]) => (
                    <tr key={k}>
                      <td className="py-2.5 text-muted">{k}</td>
                      <td className="py-2.5 text-right mono text-[12px] font-bold text-paper tabular">
                        {v}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="mt-3.5 border-t border-rule pt-2.5 mono text-[10px] text-muted">
                Next milestone: DeepSpeak v2.0 access → Protocol v2.0 blind split → SOTA comparison &amp; ablations.
              </div>
            </div>
          </Reveal>
        </div>

        <div className="border-t border-paper/20 pt-3 flex items-center justify-between mono text-[11px] text-muted">
          <span>VIDEOGUARD · 2026 GENERATIVE HUMAN VIDEO FORENSICS</span>
          <span className="hidden sm:inline">PRESS O FOR SLIDE OVERVIEW · PRINT FOR 16:9 PDF</span>
        </div>
      </div>
    </div>
  );
}

export const SLIDE_COMPONENTS: React.ComponentType[] = [
  Slide01Cover,
  Slide02Omni,
  Slide03Veo,
  Slide04Wan21,
  Slide05Corpus,
  Slide06Workstation,
  Slide07Bottleneck,
  Slide08DeepSpeak,
  Slide09Thanks,
];
