export interface SlideMeta {
  id: string;
  num: string;
  label: string;
  targetSeconds: number;
  notes: string[];
}

export const DECK_CONFIG = {
  company: 'VideoGuard',
  title: 'VideoGuard — 2026 Generative Video Forensics · Research Preview',
  presenterTitle: 'VideoGuard · Presenter Console (Prof. Por Lip)',
  targetTotalSeconds: 240,
};

export const SLIDES: SlideMeta[] = [
  {
    id: 'cover',
    num: '01',
    label: 'Real vs. 2026 AI',
    targetSeconds: 25,
    notes: [
      'Start directly with the visual challenge: two high-resolution human video frames side by side — one captured on a real 1080p camera (VFHQ) and one synthesized end-to-end by Gemini Omni 1.2 Flash.',
      'Click "Reveal Ground Truth" to show that Specimen B is 100% synthetic yet passes casual visual inspection, while VideoGuard catches it zero-shot at 90.4% risk.',
    ],
  },
  {
    id: 'omni',
    num: '02',
    label: 'Omni 1.2 Flash',
    targetSeconds: 25,
    notes: [
      'Specimen 01 (p8_omni_18.mp4): Closed-source commercial 2026 generator (Gemini Omni 1.2 Flash, 1280×720, 24fps).',
      'Zero Omni clips existed in Phase 7 training, yet VideoGuard detected it zero-shot at 90.4% fused risk (CF-ViT LoRA mean 89.3%, peak 97.1%).',
      'Point to the Grad-CAM attention map locking cleanly onto facial synthesis regions despite realistic bus raindrops and natural hoodie folds.',
    ],
  },
  {
    id: 'veo',
    num: '03',
    label: 'Veo 3.1 - Lite',
    targetSeconds: 25,
    notes: [
      'Specimen 02 (p8_veo_17.mp4): Google Veo 3.1 - Lite generating a 9:16 vertical smartphone selfie inside a moving car.',
      'We intentionally show an honest stress-test case: fused risk is 54.7% (Review Recommended), with CF-ViT at 46.2% and broken rPPG pulse coherence (-0.24).',
      'This exact clip illustrates our core research bottleneck: only 3 authentic 9:16 mobile clips exist in our training set.',
    ],
  },
  {
    id: 'wan21',
    num: '04',
    label: 'Wan2.1-T2V-14B',
    targetSeconds: 25,
    notes: [
      'Specimen 03 (wan21_14b_flagship_wan_03.mp4): Open-source 14B flagship weights generated independently on Google Colab Pro A100.',
      'Notice the empirical progress: after diagnosing Rank-1 LoRA collapse and shifting from 65/35 tight-crop to 35/65 wide-dominant dual-scale inference, risk jumped from 65.2% to 86.4% (and 5/5 = 100% zero-shot detection on Wan2.1-14B).',
    ],
  },
  {
    id: 'corpus',
    num: '05',
    label: '238-Clip Corpus',
    targetSeconds: 30,
    notes: [
      'Built end-to-end in 10 days (Dec 22, 2026 – Jan 01, 2027 · 42 commits · 8 research phases).',
      'Self-generated 238 modern 2025–2026 AI human videos across 8 distinct generator families: 169 open-source clips across 6 models on Colab Pro A100/L4 + 69 closed-source clips on Google Flow (Veo 3.1 & Omni 1.2 Flash).',
      'External TalkingHeadBench (42 clips) is tracked strictly separately and never double-counted as self-generated.',
    ],
  },
  {
    id: 'workstation',
    num: '06',
    label: 'Live Workstation',
    targetSeconds: 35,
    notes: [
      'Live synchronized recording of all 3 requested clips (p8_omni_18.mp4, wan21_14b_wan_03.mp4, p8_veo_17.mp4) running through all 6 forensic streams in VideoGuard.',
      'Highlights research-grade engineering rigor: anti-collapse LoRA SVD diagnostics, Pareto-verified 35/65 inference upgrade, and SHA-256 identity-grouped zero-leakage evaluation.',
    ],
  },
  {
    id: 'bottleneck',
    num: '07',
    label: 'Real-Data Bottleneck',
    targetSeconds: 30,
    notes: [
      'Visual proof of why ML generalization hits a ceiling without authentic HD human footage.',
      '54.8% of our current real training set consists of 1:1 tightly cropped legacy faces (HDTF 512p, CelebV-HQ 904p), while only 4 clips are 1080p widescreen (VFHQ) and 3 are 9:16 mobile.',
      'Result: shortcut learning drives FPR to 25.0% on FF++ C23 and 75.0% (3/4) on VFHQ 1080p despite 0.90 overall AUC.',
    ],
  },
  {
    id: 'deepspeak',
    num: '08',
    label: 'DeepSpeak v2.0',
    targetSeconds: 30,
    notes: [
      'Exact application form for DeepSpeak Dataset v2.0 requiring a faculty supervisor email address for student researchers.',
      'DeepSpeak v2.0 directly supplies diverse, consenting HD webcam recordings (age, glasses, skin tones, lighting) needed to train Phase 8 Anti-Collapse LoRA and freeze a fresh Protocol v2.0 blind test set.',
      'Strict licence compliance: academic research only, zero redistribution, core repo kept private.',
    ],
  },
  {
    id: 'thanks',
    num: '09',
    label: 'Thank You',
    targetSeconds: 15,
    notes: [
      'Sincere thank you to Prof. Por Lip for his guidance and support in shaping VideoGuard into a formal IEEE TIFS / TCE paper.',
    ],
  },
];
