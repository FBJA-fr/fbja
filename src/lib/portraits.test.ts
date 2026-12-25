import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { committee } from "./committee.ts";

test("every committee photo has a transparent 640x800 portrait", () => {
  const bad = committee.filter(({ photo, slug }) => {
    if (!photo) return false;
    const file = `public/images/portraits/${slug}.webp`;
    if (!existsSync(file)) return true;
    // WebP with transparency has a VP8X header: a flag for it, then width - 1 and height - 1 in 3 bytes each.
    const b = readFileSync(file);
    return b.toString("latin1", 12, 16) !== "VP8X" || !(b[20] & 0x10) || b.readUIntLE(24, 3) !== 639 || b.readUIntLE(27, 3) !== 799;
  });
  assert.deepEqual(bad.map((m) => m.slug), [], "make these with scripts/portrait.py, see AGENTS.md");
});
