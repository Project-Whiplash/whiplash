import fs from "node:fs";

const args = process.argv.slice(2);
const readArg = (name: string, fallback: string) => {
  const idx = args.indexOf(name);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
};

const ram = Number(readArg("--ram", "32"));
const vram = Number(readArg("--vram", "16"));
const vendor = readArg("--vendor", "nvidia");
const rt = args.includes("--rt");

const cfg = JSON.parse(fs.readFileSync("configs/series_x_rt.json", "utf8"));
const target = cfg.presets[vendor];
if (!target) {
  console.error(`Unknown vendor preset: ${vendor}`);
  process.exit(2);
}

const needVram = rt ? target.minVramGb : Math.max(8, target.minVramGb - 4);
if (ram < target.minRamGb || vram < needVram) {
  console.error(`Insufficient headroom: ${ram}GB RAM / ${vram}GB VRAM (need ${target.minRamGb}GB / ${needVram}GB)`);
  process.exit(1);
}
console.log(`OK ${vendor} rt=${rt} (${ram}GB RAM, ${vram}GB VRAM, ${target.upscaler})`);
