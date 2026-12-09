import { spawnSync } from "node:child_process";
import { constants, copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
process.chdir(root);
const [ffmpeg, backupPath, sample] = process.argv.slice(2);
if (!ffmpeg || !backupPath) throw new Error("Usage: node scripts/convert-hero-animations.mjs <ffmpeg> <external-backup-directory> [sample GIF filename]");
const backup = path.resolve(backupPath);
if (backup.toLowerCase().startsWith(path.resolve(root).toLowerCase() + path.sep) || backup === path.resolve(root)) {
  throw new Error("The backup must be outside the site directory.");
}
const ffprobe = path.join(path.dirname(ffmpeg), process.platform === "win32" ? "ffprobe.exe" : "ffprobe");
const sources = [...new Set(readFileSync("js/data.js", "utf8").match(/assets\/[\w.-]+\.gif\b/g))].sort();
const app = readFileSync("js/app.js", "utf8");
const originalDelivery = new Set(app.match(/const GIF_DELIVERY_FALLBACKS = new Set\(\[([\s\S]*?)\]\)/)?.[1].match(/assets\/[\w.-]+\.gif/g));
const output = sample ? path.join(backup, "sample") : "assets/loops";
const limit = 25 * 1024 * 1024;
const toURL = (file) => file.replaceAll(path.sep, "/");
const run = (cmd, args) => {
  const result = spawnSync(cmd, args, { encoding: "utf8", windowsHide: true, maxBuffer: 16 * 1024 * 1024 });
  if (result.error || result.status !== 0) throw new Error(result.error || result.stderr);
  return result.stdout;
};
const ff = (...args) => run(ffmpeg, ["-hide_banner", "-loglevel", "error", "-nostdin", ...args]);
const probe = (input) => JSON.parse(run(ffprobe, ["-v", "error", "-select_streams", "v:0",
  "-show_entries", "stream=width,height,nb_frames,duration,codec_name:packet=pts_time,duration_time",
  "-of", "json", input]));
const keepCopy = (file) => {
  const destination = path.join(backup, file);
  mkdirSync(path.dirname(destination), { recursive: true });
  if (!existsSync(destination)) copyFileSync(file, destination, constants.COPYFILE_EXCL);
};
mkdirSync(output, { recursive: true });
const rows = [];
const manifest = {};
const selected = sample ? sources.filter((file) => path.basename(file) === sample) : sources;
if (!selected.length) throw new Error("No matching GIF sources.");

for (const source of selected) {
  const name = path.basename(source, ".gif");
  const currentWebp = `assets/optimized/${name}.webp`;
  const served = !originalDelivery.has(source) && existsSync(currentWebp) ? currentWebp : source;
  keepCopy(source);
  if (served !== source) keepCopy(served);
  const { streams: [original], packets: originalPackets } = probe(source);
  const transparent = ff("-i", source, "-vf", "format=rgba,alphaextract,negate,bbox=min_val=0,metadata=mode=print:key=lavfi.bbox.x1:file=-", "-f", "null", "-").includes("lavfi.bbox.x1=");
  const odd = original.width % 2 || original.height % 2;
  let mp4 = !transparent && !odd;
  let reason = transparent ? "transparency" : odd ? "odd dimensions; preserved without padding" : "";
  let file = path.join(output, name + (mp4 ? ".mp4" : ".webp"));
  const poster = path.join(output, `${name}-poster.webp`);
  if (mp4) {
    for (const target of [file, poster]) {
      const tested = path.join(backup, "sample", path.basename(target));
      if (!sample && !existsSync(target) && existsSync(tested)) copyFileSync(tested, target, constants.COPYFILE_EXCL);
    }
    const encode = (target, crf) => ff("-i", source, "-map", "0:v:0", "-an", "-sn", "-dn", "-map_metadata", "-1",
      "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
      "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "iec61966-2-1", "-color_range", "tv",
      "-c:v", "libx264", "-preset", "slow", "-crf", crf, "-threads", "4", "-pix_fmt", "yuv420p",
      "-fps_mode", "passthrough", "-enc_time_base", "1:100", "-video_track_timescale", "10000",
      "-movflags", "+faststart", target);
    if (!existsSync(file)) encode(file, "18");
    if (!sample && statSync(file).size > statSync(served).size * .8) {
      const candidates = path.join(backup, "candidates");
      mkdirSync(candidates, { recursive: true });
      const candidate = path.join(candidates, name + "-crf22.mp4");
      if (!existsSync(candidate)) encode(candidate, "22");
      if (statSync(candidate).size < statSync(file).size) copyFileSync(candidate, file);
    }
    const { streams: [encoded], packets } = probe(file);
    const starts = (items) => items.map((packet) => Number(packet.pts_time)).sort((a,b) => a-b);
    const before = starts(originalPackets), after = starts(packets);
    if (encoded.codec_name !== "h264" || original.width !== encoded.width || original.height !== encoded.height
        || before.length !== after.length || before.some((time, i) => Math.abs(time - after[i]) > .001)
        || Math.abs(Number(original.duration) - Number(encoded.duration)) > .011) {
      throw new Error(`${source}: frame dimensions or timing changed (${original.duration}s → ${encoded.duration}s)`);
    }
    if (!existsSync(poster)) ff("-i", source, "-frames:v", "1", "-c:v", "libwebp", "-lossless", "1", poster);
    if (statSync(file).size + statSync(poster).size >= statSync(served).size) {
      reason = "existing asset is smaller";
      for (const target of [file, poster]) renameSync(target, path.join(backup, "unused-" + path.basename(target)));
      file = served;
      mp4 = false;
    }
  } else if (served !== source) {
    // Keep the existing lossless delivery copy when MP4 cannot preserve the artwork.
    file = served;
  } else if (!existsSync(file)) {
    ff("-i", source, "-an", "-map_metadata", "-1", "-fps_mode", "passthrough", "-c:v", "libwebp_anim",
      "-lossless", "1", "-loop", "0", file);
  }
  const deliveredBytes = statSync(file).size;
  if (deliveredBytes > limit) throw new Error(`${file} exceeds the Cloudflare asset cap`);
  manifest[source] = mp4 ? { src: toURL(file), poster: toURL(poster) } : { src: toURL(file) };
  const row = { source, served, originalBytes: statSync(source).size, previousBytes: statSync(served).size,
    deliveredBytes, posterBytes: mp4 ? statSync(poster).size : 0, reason, width: original.width,
    height: original.height, duration: Number(original.duration), frames: originalPackets.length };
  rows.push(row);
  console.log(`${name}: ${row.previousBytes} → ${deliveredBytes} bytes${reason ? ` (${reason})` : ""}`);
}
writeFileSync(path.join(backup, sample ? "sample-report.json" : "conversion-report.json"), JSON.stringify(rows, null, 2));
if (!sample) writeFileSync("js/hero-media.js", "// Generated by scripts/convert-hero-animations.mjs.\nconst HERO_MEDIA = " + JSON.stringify(manifest, null, 2) + ";\n");
