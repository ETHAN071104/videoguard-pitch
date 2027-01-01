export interface SlideMeta {
  id: string;
  num: string;
  label: string;
  targetSeconds: number;
  notes: string[];
}

export const DECK_CONFIG = {
  company: 'VideoGuard',
  title: 'VideoGuard — Research Preview',
  presenterTitle: 'VideoGuard · Presenter Notes',
  targetTotalSeconds: 180,
};

export const SLIDES: SlideMeta[] = [
  {
    id: 'cover',
    num: '01',
    label: 'Real or AI?',
    targetSeconds: 20,
    notes: [
      'Visual hook: Real 1080p human camera (VFHQ) vs. 2026 Gemini Omni 1.2 Flash.',
      'Click REVEAL to show ground truth.',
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
      'Live recording from VideoGuard localhost playing wan21_14b_flagship_wan_03.mp4 (open-source 14B flagship generated on Colab A100).',
    ],
  },
  {
    id: 'workstation',
    num: '05',
    label: 'Inside VideoGuard',
    targetSeconds: 30,
    notes: [
      'Interactive screenshot of the live localhost workstation. Hover over any of the 4 video views, Eye Forensics, or Skin Pulse (rPPG) to inspect what each module measures.',
    ],
  },
  {
    id: 'dataset',
    num: '06',
    label: 'Dataset & Hours',
    targetSeconds: 25,
    notes: [
      '60+ hours invested across engineering and GPU generation: 169 open-source videos (6 models on Colab A100) + 69 closed-source videos (Veo & Omni) — vs. only 7 HD natural real human clips.',
    ],
  },
  {
    id: 'deepspeak',
    num: '07',
    label: 'DeepSpeak v2.0',
    targetSeconds: 20,
    notes: [
      'Target high-resolution real human dataset (DeepSpeak v2.0) needed to push ML accuracy further. Requires a faculty supervisor email on the request form.',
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
