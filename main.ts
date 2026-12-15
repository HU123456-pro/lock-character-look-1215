// A compact formula for keeping an animated character on model.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "LOCK: Reference sheet (front/side/back, 6 expressions, outfit, palette, proportions); save as REF + fixed seed/LoRA. Paste identity anchors verbatim every prompt: [face/hair/outfit/colours/props]. SHOT: [REF character]+[action/expression]+[camera/lens]+[lighting]+[background continuity]+[style]; negative: new face, outfit change, extra fingers, flicker, watermark. Name wardrobe/props/backgrounds identically; match eyelines/screen direction across cuts. VOICE: one profile [age/tone/accent/pace], same TTS/actor; record dialogue first, time shots to lines, lip-sync; ambience under dialogue, music ducked -12dB, SFX on action beats. FINISH: denoise/deflicker, re-roll drifted frames with REF, interpolate 24/30fps, upscale 2x, single grade, export H.264 1080p CRF16/AAC 320k. CHECK face/hair/outfit=REF, same voice, no artifacts; if drift: less motion, higher REF weight, shorter shot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
