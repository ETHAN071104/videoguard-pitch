export interface SlideMeta {
  id: string;
  num: string;
  label: string;
  targetSeconds: number;
  notes: string[];
}

export const DECK_CONFIG = {
  company: 'VideoGuard',
  title: 'VideoGuard — 2026 Generative Video Forensics',
  presenterTitle: 'VideoGuard · Presenter Notes',
  targetTotalSeconds: 200,
};

export const SLIDES: SlideMeta[] = [
  {
    id: 'cover',
    num: '01',
    label: 'VideoGuard',
    targetSeconds: 20,
    notes: [
      'VideoGuard detects 2026 generative video models (Veo 3.1, Omni 1.2 Flash, Wan2.1-14B), which synthesize entire scenes rather than legacy face-swaps.',
      'Click REVEAL REAL VS AI to show ground truth.',
    ],
  },
  {
    id: 'omni',
    num: '02',
    label: 'OMNI',
    targetSeconds: 25,
    notes: [
      'Live recording from VideoGuard localhost playing p8_omni_18.mp4 (Gemini Omni 1.2 Flash, unseen zero-shot, 90.3% risk).',
    ],
  },
  {
    id: 'veo',
    num: '03',
    label: 'VEO',
    targetSeconds: 25,
    notes: [
      'Live recording from VideoGuard localhost playing p8_veo_17.mp4 (Google Veo 3.1 - Lite, 9:16 portrait selfie, 54.7% review).',
    ],
  },
  {
    id: 'wan21',
    num: '04',
    label: 'WAN2.1-14B',
    targetSeconds: 25,
    notes: [
      'Live recording from VideoGuard localhost playing wan21_14b_flagship_wan_03.mp4 (open-source 14B flagship generated on Colab A100, 86.4% risk).',
    ],
  },
  {
    id: 'workstation',
    num: '05',
    label: 'Inside VideoGuard',
    targetSeconds: 25,
    notes: [
      'Interactive workstation view: hover external buttons 01–06 or directly on the panels to inspect each forensic module.',
    ],
  },
  {
    id: 'architecture',
    num: '06',
    label: '3-Layer ML + LoRA',
    targetSeconds: 25,
    notes: [
      'Layer 1 extracts orthogonal physical & biometric cues (SRM, 2D FFT, Optical Flow, Eye Forensics, CHROM rPPG).',
      'Layer 2 freezes CommunityForensics-ViT and injects compact LoRA adapters (layers 6–11, dual-scale 35/65 crop) to adapt to 2026 generative videos without overfitting.',
      'Layer 3 fuses specialist monotonic Bayesian MAP heads via Noisy-OR into a calibrated risk score with exact signed feature drivers.',
    ],
  },
  {
    id: 'numbers',
    num: '07',
    label: 'Numbers Behind VideoGuard',
    targetSeconds: 25,
    notes: [
      '60+ hours invested: 169 open-source videos (6 models on Colab A100) + 69 closed-source videos (Veo & Omni), vs. only 7 HD natural real human clips.',
    ],
  },
  {
    id: 'step-needed',
    num: '08',
    label: 'Step Needed',
    targetSeconds: 20,
    notes: [
      'Step needed: supervisor email on the DeepSpeak Dataset v2.0 request form to unlock diverse HD authentic human videos and break the ML ceiling.',
    ],
  },
  {
    id: 'thanks',
    num: '09',
    label: 'Thank You',
    targetSeconds: 10,
    notes: ['Thank you, Prof. Por Lip.'],
  },
];
