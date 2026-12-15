# Lock the Reference, Keep the Character

Entry for the make.fun bounty **Lock the Character, Lock the Look** (`u-jackxyz72-lock-the-character-lock-the-look-5384e976`): one reusable AI video formula that keeps an animated character recognizable in every shot, with a steady voice and a polished finish.

> LOCK: Reference sheet (front/side/back, 6 expressions, outfit, palette, proportions); save as REF + fixed seed/LoRA. Paste identity anchors verbatim every prompt: [face/hair/outfit/colours/props]. SHOT: [REF character]+[action/expression]+[camera/lens]+[lighting]+[background continuity]+[style]; negative: new face, outfit change, extra fingers, flicker, watermark. Name wardrobe/props/backgrounds identically; match eyelines/screen direction across cuts. VOICE: one profile [age/tone/accent/pace], same TTS/actor; record dialogue first, time shots to lines, lip-sync; ambience under dialogue, music ducked -12dB, SFX on action beats. FINISH: denoise/deflicker, re-roll drifted frames with REF, interpolate 24/30fps, upscale 2x, single grade, export H.264 1080p CRF16/AAC 320k. CHECK face/hair/outfit=REF, same voice, no artifacts; if drift: less motion, higher REF weight, shorter shot.

## Idea

Consistency is treated as a pipeline, not a hope: a locked reference sheet and verbatim identity anchors first, a shot template with negative prompt second, dialogue-first sound third, and a drift checklist with concrete fixes last.

## Run

```sh
node main.ts
```

Writes the formula to `/output/entry.txt` and prints it.

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/HU123456-pro/lock-character-look-1215/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/HU123456-pro/lock-character-look-1215/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
