// OG JPGs and logo icons are stored base64-encoded so they can be committed
// through text-only tooling; decode them into public/ before the Vite build.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(
  readFileSync(join(root, "scripts/assets/og-images.base64.json"), "utf8"),
);
mkdirSync(join(root, "public"), { recursive: true });
for (const [name, b64] of Object.entries(data)) {
  writeFileSync(join(root, "public", name), Buffer.from(b64, "base64"));
}
console.log(`Decoded ${Object.keys(data).length} OG images into public/`);
const icons = JSON.parse(
  readFileSync(join(root, "scripts/assets/icons.base64.json"), "utf8"),
);
for (const [name, b64] of Object.entries(icons)) {
  writeFileSync(join(root, "public", name), Buffer.from(b64, "base64"));
}
console.log(`Decoded ${Object.keys(icons).length} logo icons into public/`);
