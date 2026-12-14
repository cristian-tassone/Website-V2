import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

// Opt-in previews only: the original MP4s remain the full-width project heroes.
const category = process.argv[2] || "music";
const tunedNames = new Set(process.argv.slice(3));
const context = vm.createContext({});
for (const file of ["js/data.js", "js/hero-media.js"]) vm.runInContext(fs.readFileSync(file, "utf8"), context);
const sources = vm.runInContext(`[...new Set(PROJECTS.filter(p => !p.hidden &&
  (${category === "all"} || p.category === ${JSON.stringify(category)} || p.additionalChannels?.includes(${JSON.stringify(category)})))
  .flatMap(p => [p.tileMedia, p.cover].map(src => HERO_MEDIA[src]?.src?.split("?")[0])).filter(Boolean))]`, context);
const jobs = sources.filter(src => tunedNames.size ? tunedNames.has(path.basename(src, "-hero.mp4")) : fs.statSync(src).size > 500_000);
const results = [];
await Promise.all(Array.from({ length: 3 }, async () => {
  for (let src; (src = jobs.shift()); ) {
    const tuned = tunedNames.size > 0;
    const preserveTexture = tuned && path.basename(src) === "nastrokid-hero.mp4";
    const designTune = tuned && category === "design";
    const dest = src.replace(/\.mp4$/, tuned ? "-tile-fast.mp4" : "-tile.mp4");
    if (!fs.existsSync(dest)) {
      const args = ["-hide_banner", "-loglevel", "error", "-nostdin", "-n", "-i", src,
        "-map", "0:v:0", "-an", "-sn", "-dn", "-map_metadata", "-1",
        "-vf", "scale=w='min(576,iw)':h='min(576,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2",
        "-fps_mode", "passthrough", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "fast",
        "-crf", tuned && !preserveTexture ? "23" : "22",
        "-maxrate", designTune ? "240k" : preserveTexture ? "500k" : tuned ? "360k" : "620k",
        "-bufsize", designTune ? "145k" : preserveTexture ? "440k" : tuned ? "300k" : "620k",
        "-threads", "2", "-movflags", "+faststart", dest];
      await new Promise((resolve, reject) => {
        const child = spawn("ffmpeg", args, { stdio: ["ignore", "ignore", "inherit"], windowsHide: true });
        child.on("error", reject);
        child.on("exit", code => code ? reject(Error(`Encoding failed: ${src}`)) : resolve());
      });
    }
    results.push([path.basename(src), fs.statSync(src).size, fs.statSync(dest).size]);
  }
}));
console.table(results.sort());
