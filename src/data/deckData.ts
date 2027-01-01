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
  targetTotalSeconds: 180,
};

export const SLIDES: SlideMeta[] = [
  {
    id: 'cover',
    num: '01',
    label: 'VideoGuard',
    targetSeconds: 20,
    notes: [
      'VideoGuard detects 2026 generative video models (Veo 3.1, Omni 1.2 Flash, Wan2.1-14B), which synthesize entire scenes rather than legacy face-swaps.',
      'Click REVEAL to show ground truth between 1080p authentic camera and 2026 Omni 1.2 Flash.',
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
    targetSeconds: 30,
    notes: [
      'Interactive workstation view: hover either the external numbered buttons (01–06) or directly on the screenshot panels to inspect each forensic module.',
    ],
  },
  {
    id: 'numbers',
    num: '06',
    label: 'Numbers Behind VideoGuard',
    targetSeconds: 25,
    notes: [
      '60+ hours invested: 169 open-source videos (6 models on Colab A100) + 69 closed-source videos (Veo & Omni), contrasted against only 7 HD natural real human clips.',
    ],
  },
  {
    id: 'step-needed',
    num: '07',
    label: 'Step Needed',
    targetSeconds: 20,
    notes: [
      'Step needed: supervisor email on the DeepSpeak Dataset v2.0 request form to unlock diverse HD authentic human videos and break the ML ceiling.',
    ],
  },
  {
    id: 'thanks',
    num: '08',
    label: 'Thank You',
    targetSeconds: 10,
    notes: ['Thank you, Prof. Por Lip.'],
  },
];
