// The Product Photo Prompt Formula — writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `FORMULA: '[PRODUCT] on [SURFACE], [ANGLE], [LIGHTING], [BACKGROUND], shot on [LENS], [STYLE], sharp label, true colours, soft shadow, no hands/text/props, square crop, product fills 80% frame.' Swap only bracketed words.
EXAMPLE: 'Matte sage ceramic mug on pale oak, three-quarter eye-level, large softbox left + white bounce right, seamless warm-white backdrop, 85mm f/8, clean minimal catalogue style, sharp glaze, true sage colour, soft shadow, no hands/text/props, square crop, mug fills 80% frame.'`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

try {
  writeFileSync("entry.txt", entry + "\n", "utf8");
} catch {
  // Working directory may be read-only; the primary output already succeeded.
}
