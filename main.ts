// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// Writes the formula as /output/entry.txt. Deterministic: no input, no
// network, no clock, no randomness — every run writes the same bytes.
// The formula is a compact, repeatable recipe: one prompt template, one
// character sheet + fixed seed + reference image, one voice per character,
// one style and frame rate, and a six-step workflow, applied scene by
// scene to the example story "Milo and the Rain Lantern".
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `AI VIDEO FORMULA — LOCK CHARACTER, SOUND, QUALITY

TEMPLATE (change only ACTION): "[STYLE], [SHEET], seed [N], ref [FILE]. [ACTION]. [SETTING], [LIGHT], [CAMERA]."

CHARACTER: one sheet (species, colors, outfit, face) + one ref image + one fixed seed in EVERY scene. Only action/pose/setting change.

SOUND: one TTS voice/character (fixed ID, speed, pitch), recorded first. Ambient bed + one SFX per action; music only if needed.

QUALITY: 9:16, 24fps, one style, warm light, slow camera, no 1px details. Stills first, then animate; check motion on video.

WORKFLOW: 1) script one beat/scene 2) record voice 3) stills, approve 4) animate, locked template 5) assemble 6) QC on video, fix.

MILO AND THE RAIN LANTERN (Pixar 3D, 9:16, 24fps, seed 42):
S1: Milo, small orange tabby, big green eyes, blue scarf, walks in rain, lantern unlit. Rain SFX.
S2: lantern lights warm gold, rain turns to sparkles. Gentle piano.
S3: Milo shares the light with friends under one umbrella. Warm meow.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`wrote /output/entry.txt (${FORMULA.length} characters)`);
