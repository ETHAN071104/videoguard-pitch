# VideoGuard — Research Preview & Interactive Pitch Deck

> **Companion Repository Notice:** This repository contains **only the standalone web presentation (HTML/React slide deck)** for **VideoGuard** — an independent undergraduate research project on forensic detection of 2025–2026 generative human video.
>
> **Main Repository Privacy Policy:** The core **VideoGuard** engineering codebase, model checkpoints, training manifests, and sealed evaluation datasets are kept strictly **private** to protect licensed research datasets, human-subject privacy, and blind test-set integrity.

---

## What This Deck Presents

Designed in a **Light-Mode Academic Paper** aesthetic for asynchronous faculty review:

1. **Real vs. 2026 AI Visual Comparison** — Side-by-side authentic 1080p human video vs. unseen 2026 AI synthesis with interactive ground-truth reveal.
2. **Frontier Generator Showcase (`Omni 1.2 Flash`, `Veo 3.1 - Lite`, `Wan2.1-T2V-14B`)** — Playable video specimens paired with genuine `CF-ViT LoRA` Grad-CAM heatmaps, SRM residuals, optical flow, and eye forensics.
3. **238-Clip Multi-Generator Corpus (8 Models)** — 169 self-generated open-weight clips (Colab Pro A100/L4 across 6 architectures) + 69 closed-source clips (Google Flow), built over 10 days (42 commits, 8 phases).
4. **Live Synchronized Workstation Recording** — Silent supplemental walkthrough running `p8_omni_18.mp4`, `wan21_14b`, and `p8_veo_17.mp4` across all 6 synchronized forensic streams.
5. **The Authentic HD Real-Video Bottleneck & `DeepSpeak Dataset v2.0` Request** — Empirical diagnosis of framing/resolution shortcut learning and why diverse consenting real webcam footage is the critical enabler for Phase 8 and formal IEEE publication.

---

## Viewing & Controls

- **Navigate:** `←` / `→` arrow keys, `Space`, mouse wheel, swipe, or the bottom-right buttons
- **Slide Overview Grid:** Press `O`
- **Presenter Notes Console:** Press `P` (or visit `#/presenter`)
- **16:9 PDF Export:** Click Print (`⌘P`)

## Local Development

```bash
npm install
npm run dev      # Start local preview
npm run build    # Type-check and build static HTML bundle in dist/
```

---

*Prepared by Ethan Lim (`ethanlimyk1104@gmail.com`) — Special thanks to **Prof. Por Lip** for academic guidance and mentorship.*
