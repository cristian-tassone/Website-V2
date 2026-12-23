/* ============================================================
   APP — router, views, channel-zoom transition.
   Menu → channel splash → project grid → case study.
   ("start" is a reserved second path segment — see README.)
   ============================================================ */

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const scr = document.getElementById("scr");
const doc = document.getElementById("doc");
// Photo placeholders are overlays only: never hold a request, change a URL,
// or wait on another image. Capture load/error because they don't bubble.
const photoFrames = ".media-frame--image, .project-gallery-card, .case-gallery figure, .case-body figure, .case-cover, .feature-banner, .face--photo, .splash-banner .bn, .image-stage, .ab-portrait, .plaza-card, .plaza-detail";
const photoSkins = new WeakMap();
function syncPhotoSkeleton(photo) {
  const frame = photo.closest(photoFrames);
  const existing = photoSkins.get(photo);
  const pending = frame && photo.getAttribute("src") && !photo.complete;
  if (existing && (!pending || existing.parentElement !== frame)) {
    const oldFrame = existing.parentElement;
    existing.remove();
    if (oldFrame && !oldFrame.querySelector(".photo-skeleton")) oldFrame.removeAttribute("data-photo-loading");
    photoSkins.delete(photo);
  }
  if (!pending || photoSkins.has(photo)) return;
  const skin = document.createElement("span");
  skin.className = "photo-skeleton";
  skin.setAttribute("aria-hidden", "true");
  frame.dataset.photoLoading = "";
  frame.append(skin);
  photoSkins.set(photo, skin);
}
function settlePhotoSkeleton(event) {
  if (event.target instanceof HTMLImageElement) syncPhotoSkeleton(event.target);
}
document.addEventListener("load", settlePhotoSkeleton, true);
document.addEventListener("error", settlePhotoSkeleton, true);
function watchPhotos(node) {
  if (!(node instanceof Element)) return;
  if (node instanceof HTMLImageElement) syncPhotoSkeleton(node);
  else node.querySelectorAll("img").forEach(syncPhotoSkeleton);
}
watchPhotos(document.body);
new MutationObserver(records => {
  for (const record of records) {
    if (record.type === "attributes") {
      if (record.target instanceof HTMLImageElement) syncPhotoSkeleton(record.target);
    } else record.addedNodes.forEach(watchPhotos);
  }
}).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["src"] });
const dockMenu = document.querySelector(".dock-menu");
const HOME_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10 8.5-7 8.5 7v9.5a1.5 1.5 0 0 1-1.5 1.5h-14A1.5 1.5 0 0 1 3.5 19.5z"/><path d="M9.2 21v-6h5.6v6"/></svg>`;
const THEME_ICON = `<svg viewBox="0 0 44 54" aria-hidden="true"><g class="theme-sun"><circle cx="22" cy="27" r="8"/><path d="M22 7v5M22 42v5M7 27h5M32 27h5M11.4 16.4l3.5 3.5M29.1 34.1l3.5 3.5M32.6 16.4l-3.5 3.5M14.9 34.1l3.5 3.5"/></g><path class="theme-moon" d="M29.7 10.7A17.2 17.2 0 1 0 33.3 39 15.4 15.4 0 0 1 29.7 10.7Z"/></svg>`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
/* Verified lossless WebP delivery copies. Originals remain in /assets; these
   four GIFs stay original because their lossless copies were larger. */
const GIF_DELIVERY_FALLBACKS = new Set([
  "assets/dreamteam-hero.gif",
  "assets/fixture-difficulty-hero.gif",
  "assets/local-footy-hub-articles-hero.gif",
  "assets/local-footy-hub-design-hero.gif",
  "assets/scorebug-hero.gif",
]);
const IMAGE_DELIVERY_FALLBACKS = new Set([
  "assets/dreamteam-gallery-9-1.png",
  "assets/dreamteam-gallery-9-2.png",
  "assets/dreamteam-gallery-9-3.png",
  "assets/dreamteam-gallery-9-4.png",
  "assets/dreamteam-image-6.png",
  "assets/dreamteam-image-8.png",
]);
function deliveryMedia(source) {
  const asset = String(source || "");
  if (!asset.startsWith("assets/")) return asset;
  if (/\.png$/i.test(asset) && !IMAGE_DELIVERY_FALLBACKS.has(asset)) return asset.replace(/^assets\//, "assets/optimized/").replace(/\.png$/i, ".webp");
  if (/\.gif$/i.test(asset) && !GIF_DELIVERY_FALLBACKS.has(asset)) return asset.replace(/^assets\//, "assets/optimized/").replace(/\.gif$/i, ".webp");
  return asset;
}
const loopFor = (source) => typeof HERO_MEDIA === "undefined" ? null : HERO_MEDIA[source];
const compactHeroFiles = new Set([
  "achievements", "brady-series", "buisness-assignments", "career-ambitions", "contact-me",
  "cover-art", "data-extraction", "data-visualisation", "dreamteam", "experience",
  "fixture-difficulty", "footyarch", "gf-studio", "how2win-analyser", "july-7", "juxtaposition",
  "live-ladder", "local-footy-hub-articles", "local-footy-hub-design", "map-posters",
  "music-posters", "one-and-only-music-video", "pound-for-pound-website", "resume", "scorebug",
  "skills-capabilities", "smartphone", "sport-filming", "stat-deck", "stat-indexes", "team-analysis", "the-bullying",
  "ai-reimagined", "genre-composition", "khaled-rohaim", "lyric-synchronisation",
  "movie-score", "music-distribution", "nastrokid", "song-second-life", "t", "xaxtl",
  "grand-final-coverage", "multi-sport-experience", "commentary-support", "portfolio-development",
].map(name => `assets/loops/${name}-hero.mp4`));
const tunedHeroFiles = new Set(["nastrokid", "movie-score", "t", "cover-art", "local-footy-hub-design", "map-posters", "music-posters", "grand-final-coverage", "multi-sport-experience", "commentary-support"].map(name => `assets/loops/${name}-hero.mp4`));
const compactPosterFiles = new Set(["cover-art", "local-footy-hub-design", "map-posters", "music-posters", "grand-final-coverage", "multi-sport-experience", "commentary-support"].map(name => `assets/loops/${name}-hero.mp4`));
function heroPoster(loop, compact) {
  const base = loop.src.split("?")[0];
  return compact && compactPosterFiles.has(base) ? base.replace(/\.mp4$/, "-tile-poster.webp?v=1") : loop.poster;
}
function heroMarkup(source, { alt = "", eager = false, compact = false } = {}) {
  const loop = loopFor(source);
  if (!loop?.poster) return `<img src="${esc(loop?.src || deliveryMedia(source))}" alt="${esc(alt)}" draggable="false"${eager ? "" : ' loading="lazy"'}>`;
  const label = alt ? `role="img" aria-label="${esc(alt)}"` : 'aria-hidden="true"';
  const base = loop.src.split("?")[0];
  const tile = compact && compactHeroFiles.has(base);
  const src = tile ? base.replace(/\.mp4$/, tunedHeroFiles.has(base) ? "-tile-fast.mp4?v=2" : "-tile.mp4?v=1") : loop.src;
  return `<video class="hero-loop" data-hero-pending data-loop-src="${esc(src)}" data-hero-poster="${esc(heroPoster(loop, compact))}"${tile ? ` data-hero-original="${esc(loop.src)}"` : ""} ${label} autoplay muted loop playsinline preload="none" draggable="false"></video><span class="hero-skeleton" aria-hidden="true"></span>`;
}
function showHeroPoster(video) {
  if (!video.poster && video.dataset.heroPoster) video.poster = video.dataset.heroPoster;
}
function stopHero(video) {
  video.pause();
  if (!video.hasAttribute("src")) return;
  video.removeAttribute("src");
  video.load();
}
const heroLoadWatches = new WeakSet();
function watchHeroLoad(video) {
  if (!video.hasAttribute("data-hero-pending") || heroLoadWatches.has(video)) return;
  heroLoadWatches.add(video);
  const readyEvents = ["loadeddata", "canplay", "playing"];
  let posterTimer;
  const reveal = () => {
    clearTimeout(posterTimer);
    readyEvents.forEach(event => video.removeEventListener(event, reveal));
    video.removeAttribute("data-hero-pending");
  };
  readyEvents.forEach(event => video.addEventListener(event, reveal));
  posterTimer = setTimeout(() => {
    // The skeleton is a visual placeholder, never a gate on the download.
    if (video.isConnected && video.hasAttribute("src")) showHeroPoster(video);
    reveal();
  }, 1000);
  video.addEventListener("error", () => {
    // A real media error, not a slow response. Keep navigation usable and show
    // the poster. The next visit creates a fresh video and can try again.
    video.dataset.heroFallback = "";
    video.removeAttribute("data-hero-autoplay-blocked");
    showHeroPoster(video);
    reveal();
    stopHero(video);
  }, { once: true });
  if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) reveal();
}
function playHero(video) {
  if (video.hasAttribute("data-hero-fallback")) return;
  watchHeroLoad(video);
  video.muted = true;
  if (!video.hasAttribute("src")) video.src = video.dataset.loopSrc;
  video.play()?.then(() => video.removeAttribute("data-hero-autoplay-blocked")).catch(error => {
    if (error.name !== "NotAllowedError") return;
    // Browsers that forbid autoplay can start this video on a later gesture.
    video.dataset.heroAutoplayBlocked = "";
    showHeroPoster(video);
    video.removeAttribute("data-hero-pending");
  });
}
const visibleHeroes = new WeakSet();
const channelHeroGroups = new WeakMap();
function prepareChannelHeroes(container) {
  const videos = [...container.querySelectorAll("video[data-loop-src]")];
  if (videos.length < 3) return;
  let openGate;
  const group = {
    openedAt: null,
    ready: new Promise(resolve => { openGate = resolve; }),
    queued: new WeakSet(),
  };
  const release = () => {
    if (group.openedAt !== null) return;
    group.openedAt = performance.now();
    openGate();
  };
  const timer = setTimeout(release, 420);
  let remaining = 2;
  for (const video of videos.slice(0, 2)) {
    const ready = () => {
      if (--remaining === 0) {
        clearTimeout(timer);
        release();
      }
    };
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) ready();
    else video.addEventListener("loadeddata", ready, { once: true });
  }
  videos.forEach((video, rank) => channelHeroGroups.set(video, { group, rank }));
}
function startVisibleHero(video) {
  const priority = channelHeroGroups.get(video);
  if (!heroVisibility || !priority || priority.rank < 2 || video.hasAttribute("src")) {
    playHero(video);
    return;
  }
  const { group, rank } = priority;
  if (group.queued.has(video)) return;
  group.queued.add(video);
  group.ready.then(() => {
    const delay = Math.max(0, group.openedAt + Math.min(rank - 2, 8) * 95 - performance.now());
    setTimeout(() => {
      group.queued.delete(video);
      if (video.isConnected && visibleHeroes.has(video) && !video.closest(".is-morph-target")) playHero(video);
    }, delay);
  });
}
const heroVisibility = typeof IntersectionObserver === "function" ? new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (!target.isConnected) {
      visibleHeroes.delete(target);
      heroVisibility.unobserve(target);
    } else if (isIntersecting && !target.closest(".is-morph-target")) {
      visibleHeroes.add(target);
      startVisibleHero(target);
    } else if (!target.closest(".zoomer")) {
      visibleHeroes.delete(target);
      target.pause();
    }
  }
}) : null;
function observeHeroes(container) {
  container.querySelectorAll("video[data-loop-src]").forEach((video) => {
    if (heroVisibility) heroVisibility.observe(video);
    else playHero(video);
  });
}
function resumeBlockedHeroes(event) {
  if (!event.isTrusted) return;
  document.querySelectorAll("video[data-hero-autoplay-blocked]").forEach(video => {
    if (!heroVisibility || visibleHeroes.has(video)) playHero(video);
  });
}
document.addEventListener("click", resumeBlockedHeroes, true);
document.addEventListener("keydown", resumeBlockedHeroes, true);
function upgradeProjectHero(preview) {
  if (!preview?.dataset.heroOriginal) return;
  const start = () => {
    const banner = preview.closest(".feature-banner");
    if (!banner?.isConnected || banner.querySelector(".hero-upgrade")) return;
    const full = preview.cloneNode(false);
    full.classList.add("hero-upgrade");
    full.dataset.loopSrc = preview.dataset.heroOriginal;
    delete full.dataset.heroOriginal;
    delete full.dataset.heroPending;
    full.removeAttribute("src");
    full.muted = true;
    full.preload = "auto";
    full.addEventListener("error", () => full.remove(), { once: true });
    full.addEventListener("loadedmetadata", () => {
      if (!banner.isConnected || !preview.isConnected) return;
      if (Number.isFinite(full.duration)) full.currentTime = preview.currentTime % full.duration;
      full.play()?.catch(() => {
        full.remove();
        stopHero(full);
      });
    }, { once: true });
    const swap = () => {
      if (!banner.isConnected || !preview.isConnected || full.paused ||
          full.seeking || full.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      const gap = Math.abs(preview.currentTime - full.currentTime);
      // Leave the moving preview in place if the high-res stream is still
      // catching up. Align once more so its first visible frame doesn't jump.
      const tolerance = .05;
      if (gap > tolerance && Math.abs(gap - full.duration) > tolerance) {
        full.currentTime = preview.currentTime % full.duration;
        return;
      }
      full.removeEventListener("timeupdate", swap);
      full.classList.remove("hero-upgrade");
      // Blend in place: reparenting a playing video can drop a frame.
      const blend = full.animate([{ opacity: 0 }, { opacity: 1 }],
        { duration: 240, easing: "ease-in-out" });
      blend.finished.then(() => {
        if (!banner.contains(full) || !banner.contains(preview)) return;
        heroVisibility?.unobserve(preview);
        preview.remove();
        stopHero(preview);
        observeHeroes(banner);
      }, () => {});
    };
    full.addEventListener("timeupdate", swap);
    banner.append(full);
    full.src = full.dataset.loopSrc;
  };
  if (!preview.paused && preview.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) start();
  else preview.addEventListener("playing", start, { once: true });
}
const inCat = (cat) => {
  const channel = CATEGORIES[cat];
  if (channel?.layout === "split" && Array.isArray(channel.projectSlots) && channel.projectSlots.length) {
    return channel.projectSlots.map((slug) => PROJECTS.find((project) => project.slug === slug)).filter(Boolean);
  }
  const projects = PROJECTS.filter((project) => !project.hidden && (project.category === cat || project.additionalChannels?.includes(cat)));
  const order = CHANNEL_PROJECT_ORDER[cat] || [];
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  return [...order.map((slug) => bySlug.get(slug)).filter(Boolean), ...projects.filter((project) => !order.includes(project.slug))];
};
function setDockHomeControl() {
  if (!dockMenu) return;
  dockMenu.hidden = false;
  dockMenu.innerHTML = HOME_ICON;
  dockMenu.setAttribute("aria-label", "Home");
  dockMenu.setAttribute("data-home", "");
  dockMenu.removeAttribute("aria-pressed");
}
function hideDockMenuControl() {
  if (!dockMenu) return;
  dockMenu.hidden = true;
  dockMenu.removeAttribute("data-home");
  dockMenu.removeAttribute("data-overlay-toggle");
  dockMenu.removeAttribute("aria-pressed");
}
let clearProjectQuickNav = () => {};
let pegMiiHost = null;
let pegMiiModule = null;
const PEG_MII_STORAGE_KEY = "ct-peg-mii-save";

function readPegMiiSave() {
  try {
    const saved = JSON.parse(localStorage.getItem(PEG_MII_STORAGE_KEY) || "null");
    return saved && typeof saved === "object" ? saved : null;
  } catch (_) {
    return null;
  }
}

function setPegMiiFinishStatus(message, state = "") {
  const status = doc.querySelector("[data-peg-mii-status]");
  if (!status) return;
  status.textContent = message;
  status.dataset.state = state;
}

function getPegMiiCanvas() {
  return pegMiiHost?.shadowRoot?.querySelector("canvas") || null;
}

function savePegMii() {
  const editor = window.editor;
  const nameInput = doc.querySelector("[data-peg-mii-name]");
  const messageInput = doc.querySelector("[data-peg-mii-speech]");
  const name = String(nameInput?.value || "").trim();
  const message = String(messageInput?.value || "").trim();
  if (!editor?.mii || typeof editor.mii.exportBase64 !== "function") {
    setPegMiiFinishStatus("Your character is still loading. Try again in a moment.", "error");
    return null;
  }
  try {
    if (name) editor.mii.nickname = name;
    const saved = {
      version: 1,
      name,
      message,
      mii: editor.mii.exportBase64("miic"),
      savedAt: new Date().toISOString()
    };
    localStorage.setItem(PEG_MII_STORAGE_KEY, JSON.stringify(saved));
    setPegMiiFinishStatus(name ? `${name} is ready for the Plaza.` : "Your anonymous character is ready for the Plaza.", "saved");
    SFX.select();
    return saved;
  } catch (error) {
    console.error("Could not save Plaza character", error);
    setPegMiiFinishStatus("Could not save this character. Please try again.", "error");
    return null;
  }
}

async function downloadPegMiiJpeg() {
  const source = getPegMiiCanvas();
  if (!source || !source.width || !source.height) {
    setPegMiiFinishStatus("Your character is still loading. Try again in a moment.", "error");
    return;
  }

  const canvas = document.createElement("canvas");
  canvas.width = source.width;
  canvas.height = source.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Keep the export deliberately literal: it is the live Mii preview.
  ctx.drawImage(source, 0, 0);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", .94));
  if (!blob) {
    setPegMiiFinishStatus("Could not make the JPEG. Please try again.", "error");
    return;
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "my-plaza-character.jpg";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  setPegMiiFinishStatus("Your JPEG is downloading now.", "saved");
  SFX.select();
}

function mountPegMii() {
  const mount = doc.querySelector(".peg-mii-workspace");
  if (!mount) return;
  const revealSkeleton = () => doc.querySelector(".peg-mii-loading-shell")?.classList.add("is-ready");
  let frameChecks = 0;
  const waitForCreator = () => {
    if (!doc.querySelector(".peg-mii-loading-shell")) return;
    const shadow = pegMiiHost?.shadowRoot;
    if (shadow?.querySelector(".ui-base") && shadow.querySelector("canvas")) {
      requestAnimationFrame(revealSkeleton);
      return;
    }
    if (++frameChecks < 900) requestAnimationFrame(waitForCreator);
  };
  if (!pegMiiHost) {
    pegMiiHost = document.createElement("div");
    pegMiiHost.id = "peg-mii-root";
    pegMiiHost.className = "peg-mii-native-root";
    const shadow = pegMiiHost.attachShadow({ mode: "open" });
    shadow.innerHTML = `<link rel="stylesheet" href="assets/mii-creator/dist/main.css?t=140"><link rel="stylesheet" href="assets/mii-creator/portfolio.css?v=aligned-hand"><div class="peg-mii-native-mount"></div>`;
  }
  window.__pegMiiStatus = () => {
    const status = pegMiiHost?.shadowRoot?.querySelector(".peg-mii-loading");
    status?.remove();
  };
  pegMiiHost.dataset.theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  mount.append(pegMiiHost);
  waitForCreator();
  if (!pegMiiModule) {
    // The original standalone page provides these browser shims before it
    // imports the bundled creator. Provide the same runtime here.
    window.global ||= {};
    window.process ||= { env: { NODE_DEBUG: false } };
    pegMiiModule = import("/assets/mii-creator/dist/main.js?peg-mii-native=15")
      .catch((error) => {
        const target = pegMiiHost.shadowRoot?.querySelector(".peg-mii-native-mount");
        if (target) target.innerHTML = `<p class="peg-mii-error">The Plaza could not start: ${esc(error.message || error)}</p>`;
        revealSkeleton();
        // An import rejection is cached by browsers. Clear our reference too so
        // reopening The Plaza gets a genuine retry instead of a permanent loader.
        pegMiiModule = null;
        throw error;
      });
  }
}
function setupProjectQuickNav() {
  clearProjectQuickNav();
  const nav = doc.querySelector(".project-quick-nav");
  if (!nav) return;
  const update = () => {
    const scrollTop = Math.max(window.scrollY, document.documentElement.scrollTop, document.body.scrollTop, document.scrollingElement?.scrollTop || 0);
    nav.classList.toggle("is-visible", scrollTop > 100);
  };
  window.addEventListener("scroll", update, { passive: true });
  document.addEventListener("scroll", update, { passive: true, capture: true });
  update();
  clearProjectQuickNav = () => {
    window.removeEventListener("scroll", update);
    document.removeEventListener("scroll", update, true);
  };
}
/* Every project opened from a channel uses the shared feature-page system. */
const isFeatureProject = () => true;

/* ---------------- channel faces ---------------- */
function catFace(id) {
  const c = CATEGORIES[id];
  const name = ["wave", "genre-playground"].includes(id) ? c.label : `${c.label} Channel`;
  const icon = id === "gameface"
    ? `<span class="face-icon face-icon--gameface"><img src="assets/gameface-mark-soft-tail.svg" alt="" draggable="false"></span>`
    : `<span class="face-icon"><svg viewBox="0 0 24 24">${c.icon}</svg></span>`;
  return `<span class="face face--art" style="--g1:${c.g1};--g2:${c.g2}">
            <span class="face-label">${name}</span>
            ${icon}
          </span>`;
}
function projFace(p, channel = p.category) {
  const c = CATEGORIES[channel] || CATEGORIES[p.category];
  const tileMedia = deliveryMedia(p.tileMedia || p.cover);
  if (tileMedia) {
    return `<span class="face face--photo" data-project="${esc(p.slug)}">
              ${heroMarkup(p.tileMedia || p.cover, { compact: true })}
              <span class="face-label">${esc(p.tileTitle || p.title)}</span>
            </span>`;
  }
  return `<span class="face face--art" style="--g1:${c.g1};--g2:${c.g2}">
            <span class="face-label">${esc(p.title)}</span>
            <span class="face-year">${esc(p.year)}</span>
          </span>`;
}

/* ---------------- the zoom ---------------- */
let busy = false;
const setBusyCursor = (on) => document.body.classList.toggle("is-transitioning", on);
const asRect = (r) => ({ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
function clone(html) {
  const z = document.createElement("div");
  z.className = "zoomer";
  z.innerHTML = html;
  document.body.appendChild(z);
  return z;
}
let projectOrigin;
function projectFlight(banner, from, radius, tileTransform, tilePosition, reverse = false) {
  const to = banner.getBoundingClientRect();
  const scale = Math.max(from.width / to.width, from.height / to.height);
  if (!scale || !Number.isFinite(scale)) return;
  const dx = from.left + from.width / 2 - to.left - to.width / 2;
  const dy = from.top + from.height / 2 - to.top - to.height / 2;
  // Trim the extra axis rather than stretching faces between aspect ratios.
  const x = Math.max(0, (to.width - from.width / scale) / 2);
  const y = Math.max(0, (to.height - from.height / scale) / 2);
  const finalRadius = getComputedStyle(banner).borderRadius;
  const timing = { duration: 640, easing: "cubic-bezier(.32,.08,.16,1)" };
  const animate = (el, frames) => el.animate(reverse ? frames.reverse() : frames, timing);
  const travel = animate(banner, [
    { transform: `translate(${dx}px,${dy}px) scale(${scale})`,
      clipPath: `inset(${y}px ${x}px round ${radius / scale}px)` },
    { transform: "translate(0,0) scale(1)", clipPath: `inset(0px 0px round ${finalRadius})` }
  ]);
  // Keep cover throughout, including the decoder handoff. Switching from
  // fill while dropping a non-uniform transform can squash a Safari frame.
  const picture = banner.querySelector("video, img");
  if (picture) {
    const start = { left: `${x}px`, top: `${y}px`, width: `${to.width - 2*x}px`, height: `${to.height - 2*y}px` };
    const end = { left: "0px", top: "0px", width: "100%", height: "100%" };
    const style = getComputedStyle(picture);
    if (tileTransform && tileTransform !== style.transform) {
      start.transform = tileTransform;
      end.transform = style.transform;
    }
    if (tilePosition && tilePosition !== style.objectPosition) {
      start.objectPosition = tilePosition;
      end.objectPosition = style.objectPosition;
    }
    animate(picture, [start, end]);
  }
  return travel;
}
// Animate the real banner above a fading snapshot of the current grid.
async function openProject(tile, go) {
  projectOrigin = { hash: tile.hash, scroll: tile.closest(".grid")?.scrollTop || 0 };
  const from = tile.getBoundingClientRect();
  const radius = parseFloat(getComputedStyle(tile).borderRadius);
  const media = tile.querySelector(".face--photo :is(video, img)");
  const framing = media && getComputedStyle(media);
  const tileTransform = framing?.transform;
  const tilePosition = framing?.objectPosition;
  media?.remove(); // Keep the player out of both the snapshot and render's teardown.
  const cover = consoleDeparture();
  cover.classList.add("project-departure");
  const selected = cover.querySelector(`[data-tile="${CSS.escape(tile.dataset.tile)}"]`);
  if (selected) selected.style.visibility = "hidden";
  document.body.classList.add("is-feature-morphing");
  try {
    go();
    setBusyCursor(true);
    const banner = doc.querySelector(".feature-banner");
    const placeholder = banner?.querySelector("video, img");
    if (media && placeholder) {
      media.removeAttribute("aria-hidden");
      for (const name of ["role", "aria-label", "alt"]) {
        if (placeholder.hasAttribute(name)) media.setAttribute(name, placeholder.getAttribute(name));
      }
      placeholder.replaceWith(media);
    }
    document.body.classList.remove("is-feature-morphing");
    observeHeroes(doc);
    if (!banner) return;
    const video = banner.querySelector("video");
    if (video) playHero(video);
    const travel = projectFlight(banner, from, radius, tileTransform, tilePosition);
    if (!travel) return;
    cover.animate([{ opacity: 1 }, { opacity: 0 }],
      { delay: 110, duration: 440, easing: "ease-in-out", fill: "both" });
    banner.classList.add("project-arrival");
    for (const section of banner.parentElement.children) {
      if (section !== banner) section.animate([{ opacity: 0 }, { opacity: 1 }],
        { delay: 390, duration: 360, easing: "ease-out", fill: "backwards" });
    }
    riseIn(banner.querySelector("figcaption"), { delay: 465, duration: 380, distance: 12, scale: 1, blur: 0 });
    await travel.finished.catch(() => {});
    if (banner.isConnected) upgradeProjectHero(video);
  } finally {
    cover.remove();
    document.body.classList.remove("is-feature-morphing");
    busy = false;
    setBusyCursor(false);
  }
}

function zoomIn(tile, go, project) {
  if (REDUCED || busy) { go(); return; }
  busy = true;
  setBusyCursor(true);
  if (project && isFeatureProject(project)) return openProject(tile, go);
  const z = clone(tile.querySelector(".face").outerHTML);
  Object.assign(z.style, asRect(tile.getBoundingClientRect()));

  z.getBoundingClientRect();
  z.classList.add("fly");
  Object.assign(z.style, { left: "0px", top: "0px", width: "100vw", height: "100vh", borderRadius: "0px" });
  setTimeout(go, 430);
  setTimeout(() => z.classList.add("gone"), 640);
  setTimeout(() => { z.remove(); busy = false; setBusyCursor(false); }, 1040);
}

let musicPostersHomeTimer = 0;
function musicPostersReturnHome(delay) {
  clearTimeout(musicPostersHomeTimer);
  const from = location.hash;
  musicPostersHomeTimer = setTimeout(() => {
    if (location.hash === from) go("#/");
  }, delay);
}
/* and back down into whichever tile it came from */
async function closeProject(selector, go) {
  const banner = doc.querySelector(".feature-banner");
  if (!banner || !navMotion.matches) { go(); return; }
  busy = true;
  const scroll = projectOrigin?.hash === location.hash ? projectOrigin.scroll : 0;
  projectOrigin = null;
  const article = banner.parentElement;
  const rect = article.getBoundingClientRect();
  const heroRect = banner.getBoundingClientRect();
  const visible = heroRect.bottom > 0 && heroRect.top < innerHeight;
  const layer = document.createElement("div");
  layer.className = "project-return";
  layer.inert = true;
  Object.assign(layer.style, asRect(rect));
  document.body.append(layer);
  layer.append(article);
  try {
    go();
    setBusyCursor(true);
    const tile = scr.querySelector(selector);
    if (!tile) return;
    tile.closest(".grid").scrollTop = scroll;
    tile.scrollIntoView({ block: "nearest", behavior: "instant" });
    document.getElementById("tv").animate([{ opacity: 0 }, { opacity: 1 }],
      { delay: 95, duration: 440, easing: "ease-in-out", fill: "backwards" });
    if (!visible) {
      await layer.animate([{opacity:1},{opacity:0}], {duration:320}).finished;
      return;
    }
    const preview = tile.querySelector(".face--photo :is(img, video)");
    const style = preview && getComputedStyle(preview);
    const media = banner.querySelector("video, img");
    tile.classList.add("is-morph-target");
    tile.style.visibility = "hidden";
    try {
      const travel = projectFlight(banner, tile.getBoundingClientRect(),
        parseFloat(getComputedStyle(tile).borderRadius), style?.transform, style?.objectPosition, true);
      if (!travel) return;
      for (const el of [...article.children, banner.querySelector("figcaption")]) {
        if (el && el !== banner) el.animate([{ opacity: 1 }, { opacity: 0 }],
          { duration: 205, easing: "ease-out", fill: "forwards" });
      }
      await travel.finished;
      if (!tile.isConnected || !media || !preview) return;
      heroVisibility?.unobserve(preview);
      if (preview.matches("video")) stopHero(preview);
      media.removeAttribute("role");
      media.removeAttribute("aria-label");
      media.setAttribute("aria-hidden", "true");
      preview.replaceWith(media);
    } finally {
      tile.style.visibility = "";
      tile.classList.remove("is-morph-target");
      if (tile.isConnected) observeHeroes(tile);
    }
  } finally {
    layer.querySelectorAll("video").forEach(stopHero);
    layer.remove();
    busy = false;
    setBusyCursor(false);
  }
}

/* ---------------- views ---------------- */
const ARROW = `<svg viewBox="0 0 60 90" aria-hidden="true"><path d="M9 6 53 45 9 84Z"/></svg>`;

function pad(tiles) {
  const n = Math.max(12, Math.ceil(tiles.length / 4) * 4);
  const out = tiles.slice();
  while (out.length < n) out.push(`<div class="chan chan--void" aria-hidden="true"></div>`);
  return out.join("");
}

/* Off-screen tiles should not compete with the first paint. When someone
   points at or taps a project, warm the exact same original asset so opening
   the project retains the existing immediate transition. */
const warmedProjectMedia = new Set();
function warmProjectMedia(tile) {
  const projectSlug = tile?.querySelector?.(".face--photo")?.dataset.project;
  if (!projectSlug || warmedProjectMedia.has(projectSlug)) return;
  const project = PROJECTS.find((item) => item.slug === projectSlug);
  const original = project?.tileMedia || project?.cover;
  const loop = loopFor(original);
  const source = loop?.poster || loop?.src || deliveryMedia(original);
  if (!source) return;
  warmedProjectMedia.add(projectSlug);
  const image = new Image();
  image.src = source;
}

function viewMenu() {
  clearProjectQuickNav();
  document.title = "Cristian Tassone";
  document.body.className = "v-menu";
  hideDockMenuControl();
  const tiles = CATEGORY_ORDER.map((id) =>
    `<a class="chan" href="#/${id}" data-tile="c:${id}" aria-label="${CATEGORIES[id].label} Channel">${catFace(id)}</a>`);
  /* The final home slot surfaces a featured project. */
  ["portfolio-development"].map((slug) => PROJECTS.find((project) => project.slug === slug)).filter(Boolean).forEach((featured) => {
    tiles.push(`<a class="chan chan--featured" href="#/${featured.category}/${featured.slug}" data-tile="p:${featured.slug}" aria-label="Featured project: ${esc(featured.title)}">${projFace(featured)}<span class="featured-badge">Featured</span></a>`);
  });
  scr.innerHTML = `<div class="grid">${pad(tiles)}</div>`;
  if (window.Plaza?.enabled && !navigator.connection?.saveData) {
    const warmCrowd = () => {
      if (!homeWipe && document.body.classList.contains("v-menu")) window.Plaza.previews().catch(() => {});
    };
    if (window.requestIdleCallback) window.requestIdleCallback(warmCrowd, { timeout: 1200 });
    else setTimeout(warmCrowd, 500);
  }
}

let splashSwapTimer = 0;
function scheduleSplashSwap(projects) {
  window.clearTimeout(splashSwapTimer);
  if (REDUCED) return;
  const banner = scr.querySelector(".splash-banner");
  const isCurrent = () => banner?.isConnected && document.body.classList.contains("v-splash");
  const covers = [...new Set(projects.map((project) => project.cover).filter(Boolean))];
  if (covers.length < 2) return;
  const swap = async () => {
    if (!isCurrent()) return;
    const cells = [...banner.querySelectorAll(".bn[data-cover]:not([data-channel-warm]):not(:has(video[data-hero-pending]))")];
    if (cells.length) {
      const cell = cells[Math.floor(Math.random() * cells.length)];
      const choices = covers.filter((cover) => cover !== cell.dataset.cover);
      const next = choices[Math.floor(Math.random() * choices.length)];
      const loop = loopFor(next);
      const preview = new Image();
    preview.src = loop?.poster ? heroPoster(loop, true) : loop?.src || deliveryMedia(next);
      try {
        await preview.decode();
        if (!isCurrent()) return;
        cell.classList.add("is-swapping");
        window.setTimeout(() => {
          if (!isCurrent()) return;
          if (cell.firstElementChild?.matches("video")) {
            heroVisibility?.unobserve(cell.firstElementChild);
            stopHero(cell.firstElementChild);
          }
          // The strip is decorative. Keep its swaps as stills so they never
          // compete with the first row's video downloads.
          preview.alt = "";
          cell.replaceChildren(preview);
          cell.dataset.cover = next;
          cell.classList.remove("is-swapping");
        }, 520);
      } catch { /* Leave the current artwork in place if the next one fails. */ }
      if (!isCurrent()) return;
    }
    splashSwapTimer = window.setTimeout(swap, 1000 + Math.random() * 1000);
  };
  splashSwapTimer = window.setTimeout(swap, 1100 + Math.random() * 900);
}

function viewSplash(id) {
  clearProjectQuickNav();
  const c = CATEGORIES[id];
  const standaloneTitle = ["wave", "genre-playground"].includes(id);
  const channelName = standaloneTitle ? c.label : `${c.label} Channel`;
  document.title = `${channelName} — Cristian Tassone`;
  document.body.className = "v-splash";
  setDockHomeControl();
  const list = inCat(id);
  const slots = c.layout === "split" && Array.isArray(c.projectSlots) && c.projectSlots.length
    ? c.projectSlots.slice(0, 2).map(slug => PROJECTS.find(project => project.slug === slug))
    : list.slice(0, 2);
  const firstRow = slots.map(project => project?.tileMedia || project?.cover).filter(Boolean);
  const warmSources = new Set(firstRow.filter(source => loopFor(source)?.poster));
  const i = CATEGORY_ORDER.indexOf(id);
  const prev = CATEGORY_ORDER[(i + CATEGORY_ORDER.length - 1) % CATEGORY_ORDER.length];
  const next = CATEGORY_ORDER[(i + 1) % CATEGORY_ORDER.length];

  /* the banner mirrors the Mii crowd — covers where they exist, name plates where they don't */
  const connection = navigator.connection;
  const lightSplash = connection?.saveData || /2g|3g/.test(connection?.effectiveType || "");
  let cells = list.map(p => {
    const art = p.tileMedia || p.cover;
    if (!art) return `<span class="bn bn--txt">${esc(p.title)}</span>`;
    const loop = loopFor(art);
    const warm = warmSources.delete(art);
    const media = loop?.poster && !warm
      ? `<img src="${esc(heroPoster(loop, true))}" alt="" loading="lazy">`
      : heroMarkup(art, { compact: true });
    return `<span class="bn" data-cover="${esc(art)}"${warm ? " data-channel-warm" : ""}>${media}</span>`;
  });
  while (cells.length && cells.length < 7) cells = cells.concat(cells);   // fill the strip
  cells = cells.slice(0, 9);

  scr.innerHTML = `
    <div class="splash" data-channel="${esc(id)}" style="--acc:${c.accent};--g1:${c.g1};--g2:${c.g2}">
      <h1 class="splash-title">${standaloneTitle ? c.label : `The ${c.label} Channel`}</h1>
      <div class="splash-banner">${cells.join("")}</div>
      <div class="splash-btns">
        <button class="btn" type="button" data-home>Home</button>
        <a class="btn" href="#/${id}/start" data-start>Start</a>
      </div>
      <a class="arw arw--l" href="#/${prev}" aria-label="${CATEGORIES[prev].label} Channel">${ARROW}</a>
      <a class="arw arw--r" href="#/${next}" aria-label="${CATEGORIES[next].label} Channel">${ARROW}</a>
    </div>`;
  [...scr.querySelectorAll("[data-channel-warm]")].slice(2).forEach(cell => {
    cell.removeAttribute("data-channel-warm");
    if (lightSplash) {
      const video = cell.querySelector("video");
      if (video) {
        const poster = new Image();
        poster.alt = "";
        poster.loading = "lazy";
        poster.src = video.dataset.heroPoster;
        cell.replaceChildren(poster);
      }
    }
  });
  // Start the grid's first row while the visitor is still on this welcome
  // screen. render() moves these exact nodes into their tiles on Start.
  scr.querySelectorAll("[data-channel-warm] > video").forEach(playHero);
  if (id === "wave") showPlazaCrowd(scr.querySelector(".splash-banner"));
  else if (!lightSplash) scheduleSplashSwap(list);
}

async function showPlazaCrowd(strip) {
  const seats = Array.from({ length: 5 }, (_, i) => {
    const seat = document.createElement("button");
    seat.type = "button";
    seat.className = "plaza-jumper";
    seat.style.setProperty("--seat", i);
    seat.setAttribute("aria-label", "Make character " + (i + 1) + " jump");
    seat.innerHTML = `<span class="crowd-rise"><span class="crowd-hop"><span class="crowd-face">${plazaSample(i)}</span></span></span>`;
    const hop = seat.querySelector(".crowd-hop");
    let jump;
    seat.onclick = () => {
      if (REDUCED) return;
      jump?.cancel();
      jump = hop.animate([
        { transform: "none" },
        { transform: "translateY(4%) scaleY(.92)", offset: .17 },
        { transform: "translateY(-10%)", offset: .48 },
        { transform: "scaleY(.95)", offset: .83 },
        { transform: "none" }
      ], { duration: 500, easing: "ease-in-out" });
    };
    return seat;
  });
  strip.setAttribute("aria-busy", "true");
  strip.replaceChildren(...seats.map(() => {
    const skeleton = document.createElement("span");
    skeleton.className = "photo-skeleton";
    skeleton.setAttribute("aria-hidden", "true");
    return skeleton;
  }));
  try {
    if (!window.Plaza?.enabled) return;
    const entries = await window.Plaza.previews();
    if (!strip.isConnected) return;
    await Promise.allSettled(entries.slice(0, seats.length).map(async ({ screenshot, nickname }, i) => {
      const portrait = new Image();
      portrait.alt = "";
      portrait.src = screenshot;
      await portrait.decode();
      seats[i].querySelector(".crowd-face").replaceChildren(portrait);
      if (nickname) seats[i].setAttribute("aria-label", "Make " + nickname + " jump");
    }));
  } catch {
    // The sample cast keeps the welcome screen interactive offline.
  } finally {
    if (strip.isConnected) {
      strip.replaceChildren(...seats);
      strip.removeAttribute("aria-busy");
    }
  }
}

function viewGrid(id) {
  clearProjectQuickNav();
  const c = CATEGORIES[id];
  document.title = `${c.label} — Cristian Tassone`;
  const reversing = document.body.classList.contains("is-feature-reversing");
  document.body.className = `v-grid v-grid--${id}${reversing ? " is-feature-reversing" : ""}`;
  setDockHomeControl();
  const isSplitLayout = c.layout === "split";
  const channelProjects = isSplitLayout && Array.isArray(c.projectSlots) && c.projectSlots.length
    ? c.projectSlots.slice(0, 6).map((slug) => slug ? PROJECTS.find((project) => project.slug === slug) : null)
    : inCat(id);
  const tiles = channelProjects.map((p) => p
    ? `<a class="chan" href="${p.documentUrl ? esc(p.documentUrl) : `#/${id}/${p.slug}`}"${p.documentUrl ? ' target="_blank" rel="noopener" aria-label="Résumé (PDF, opens in a new tab)"' : ` aria-label="${esc(p.title)}"`} data-tile="p:${p.slug}">${projFace(p, id)}</a>`
    : `<div class="chan chan--void" aria-hidden="true"></div>`);
  const splitTiles = tiles.slice(0, 6);
  while (splitTiles.length < 6) splitTiles.push(`<div class="chan chan--void" aria-hidden="true"></div>`);
  const i = CATEGORY_ORDER.indexOf(id);
  const prev = CATEGORY_ORDER[(i + CATEGORY_ORDER.length - 1) % CATEGORY_ORDER.length];
  const next = CATEGORY_ORDER[(i + 1) % CATEGORY_ORDER.length];
  scr.innerHTML = `
    <div class="strip" style="--dot:${c.accent}">
      <span class="strip-name"><em>${c.label}</em>${["wave", "genre-playground"].includes(id) ? "" : " Channel"}</span>
      <button class="btn btn--sm channel-home" type="button" data-home aria-label="Home"><span>Home</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10 8.5-7 8.5 7v9.5a1.5 1.5 0 0 1-1.5 1.5h-14A1.5 1.5 0 0 1 3.5 19.5z"/><path d="M9.2 21v-6h5.6v6"/></svg></button>
    </div>
    ${isSplitLayout ? `<div class="grid grid--sub grid--channel-intro"><div class="channel-project-grid">${splitTiles.join("")}</div><aside class="channel-intro"><h1>${esc(c.introTitle || c.label)}</h1>${String(c.introText || "Placeholder text.").split(/\n\s*\n/).filter(Boolean).map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}</aside></div>` : `<div class="grid grid--sub">${pad(tiles)}</div>`}
    <a class="arw arw--l" href="#/${prev}/start" aria-label="${CATEGORIES[prev].label}">${ARROW}</a>
    <a class="arw arw--r" href="#/${next}/start" aria-label="${CATEGORIES[next].label}">${ARROW}</a>`;
}

/* The Plaza is intentionally a single-purpose channel: Start opens the
   embedded creator directly, rather than another grid of portfolio tiles. */
let disposeGenrePlayground;
let warmRadioFrame;
function showRadioCovers(frame) {
  const strip = scr.querySelector('.splash[data-channel="genre-playground"] .splash-banner');
  if (!strip || frame !== warmRadioFrame) return;
  const covers = frame.contentWindow.__pocketRadio?.previewCovers();
  if (!covers?.length) return;
  const cells = covers.splice(0, matchMedia("(max-width: 720px)").matches ? 4 : 6).map(src => {
    const cell = document.createElement("span");
    cell.className = "bn";
    const image = new Image();
    image.alt = "";
    image.src = src;
    cell.append(image);
    return cell;
  });
  strip.replaceChildren(...cells);
  if (REDUCED || !covers.length) return;
  let last = -1;
  const swap = async () => {
    if (!strip.isConnected || frame !== warmRadioFrame) return;
    const index = (last + 1 + Math.floor(Math.random() * (cells.length - 1))) % cells.length;
    last = index;
    const cell = cells[index];
    const previous = cell.firstElementChild;
    const next = new Image();
    next.alt = "";
    next.src = covers.shift();
    try {
      await next.decode();
      if (!strip.isConnected || frame !== warmRadioFrame) return;
      Object.assign(next.style, { position: "absolute", inset: "0" });
      cell.append(next);
      await next.animate([{opacity:0}, {opacity:1}], {duration:500}).finished;
      previous.remove();
      covers.push(previous.src);
    } catch {
      next.remove();
      covers.push(next.src);
    }
    if (strip.isConnected && frame === warmRadioFrame) splashSwapTimer = setTimeout(swap, 1500);
  };
  splashSwapTimer = setTimeout(swap, 1600);
}
function viewGenrePlayground(mode, warming = false) {
  // The player lives in doc. Retire its splash once Start has captured the exit layer.
  if (!warming) scr.replaceChildren();
  if (!warming && mode === "version-4" && warmRadioFrame?.isConnected) {
    document.title = "Radio Player — Cristian Tassone";
    document.body.className = "v-case v-genre-radio";
    setDockHomeControl();
    const frame = warmRadioFrame;
    warmRadioFrame = null;
    frame.dataset.radioActive = "";
    frame.contentWindow?.__pocketRadio?.startFromEntry();
    return;
  }
  if (!warming) {
  clearProjectQuickNav();
  document.title = "Radio Player — Cristian Tassone";
  document.body.className = mode === "version-1" ? "v-case v-genre-playground"
    : mode === "version-2" ? "v-case v-genre-bookshelf"
    : mode === "version-3" ? "v-case v-genre-paper"
    : mode === "version-4" ? "v-case v-genre-radio" : "v-case";
  setDockHomeControl();
  }
  doc.innerHTML = `
    <article class="case${mode === "version-2" ? " case--bookshelf" : mode === "version-3" || mode === "version-4" ? " case--paper" : ""}">
      <nav class="feature-nav" aria-label="Radio Player navigation">
        ${history.state?.fromDevelopment
          ? `<button class="feature-icon-btn" type="button" data-development-back aria-label="Back to Portfolio Development"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 4 6.5 12l8 8M7.5 12h10"/></svg></button>`
          : `<button class="feature-icon-btn" type="button" data-home aria-label="Home">${HOME_ICON}</button>`}
        <div class="feature-nav-actions">
          <button class="feature-icon-btn feature-theme-btn" type="button" data-theme-toggle aria-label="enable dark mode">${THEME_ICON}</button>
        </div>
      </nav>
      ${mode === "version-1"
        ? '<div class="corolla-stage" role="img" aria-label="Corolla Gleam, an animated ring of iridescent glass"></div>'
        : mode === "version-4" ? `<iframe class="genre-radio-frame" src="assets/genre-radio/radio.html?v=39${warming ? "&amp;warm=1" : ""}" title="Radio Player" allow="autoplay"></iframe>`
        : mode === "version-3" ? '<div class="paper-stage"></div>' : '<div class="bookshelf-stage"></div>'}
    </article>`;
  if (mode === "version-4") {
    const frame = doc.querySelector(".genre-radio-frame");
    if (warming) {
      warmRadioFrame = frame;
      frame.addEventListener("load", () => showRadioCovers(frame), { once: true });
    }
    const syncTheme = () => {
      if (frame.contentDocument) frame.contentDocument.documentElement.dataset.theme =
        document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    };
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    frame.addEventListener("load", syncTheme);
    disposeGenrePlayground = () => {
      if (warmRadioFrame === frame) warmRadioFrame = null;
      observer.disconnect();
      frame.contentWindow?.__pocketRadio?.dispose();
      frame.remove();
    };
    return;
  }
  if (mode === "version-3") {
    const stage = doc.querySelector(".paper-stage");
    import("../assets/genre-paper/bundle.js?v=2").then(({ mountPaperCarousel }) => {
      if (stage.isConnected) disposeGenrePlayground = mountPaperCarousel(stage);
    }).catch(() => {
      if (stage.isConnected) stage.textContent = "The carousel couldn’t load. Try opening Version 3 again.";
    });
    return;
  }
  if (mode === "version-2") {
    const stage = doc.querySelector(".bookshelf-stage");
    import("../assets/genre-bookshelf/bundle.js?v=1").then(({ mountBookshelf }) => {
      if (stage.isConnected) disposeGenrePlayground = mountBookshelf(stage);
    }).catch(() => {
      if (stage.isConnected) stage.textContent = "The listening room couldn’t load. Try opening Version 2 again.";
    });
    return;
  }
  if (mode !== "version-1") return;
  const stage = doc.querySelector(".corolla-stage");
  const active = () => stage.isConnected && document.body.classList.contains("v-genre-playground");
  import("../assets/corolla-gleam/bundle.js?v=15").then(({ mountCorolla }) => {
    if (!active()) return;
    disposeGenrePlayground = mountCorolla(stage);
    stage.classList.add("is-entering");
  }).catch(() => {
    if (active()) stage.textContent = "Corolla Gleam could not load.";
  });
}

function viewMiiCreator(openGallery = false) {
  clearProjectQuickNav();
  const connected = window.Plaza?.enabled;
  document.title = "The Plaza — Cristian Tassone";
  document.body.className = "v-case v-mii-creator" + (openGallery ? " is-plaza-gallery" : "");
  setDockHomeControl();
  doc.innerHTML = `
    <article class="case case--feature case--peg-mii" style="--acc:${CATEGORIES.wave.accent};--g1:${CATEGORIES.wave.g1};--g2:${CATEGORIES.wave.g2}">
      <nav class="feature-nav" aria-label="The Plaza navigation">
        <button class="feature-icon-btn" type="button" data-home aria-label="Home">${HOME_ICON}</button>
        <div class="plaza-switch" data-plaza-switch data-view="${openGallery ? "lineup" : "creator"}" role="group" aria-label="Plaza views">
          <button type="button" data-plaza-back aria-label="Creator" aria-controls="plaza-creator-view" aria-pressed="${!openGallery}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 20 4.5-1 11-11-3.5-3.5-11 11L4 20Zm9-12 3.5 3.5"/></svg><span>Creator</span>
          </button>
          <button type="button" data-plaza-browse aria-label="Lineup" aria-controls="plaza-lineup-view" aria-pressed="${openGallery}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3"/><path d="M6 20v-2a6 6 0 0 1 12 0v2M4 7a3 3 0 0 0 0 6m16-6a3 3 0 0 1 0 6"/></svg><span>Lineup</span>
          </button>
        </div>
        <div class="feature-nav-actions">
          <button class="feature-icon-btn feature-theme-btn" type="button" data-theme-toggle aria-label="enable dark mode">${THEME_ICON}</button>
        </div>
      </nav>
      <div id="plaza-creator-view" class="peg-mii-loading-shell" ${openGallery ? "hidden" : ""}>
        <section class="peg-mii-workspace" aria-label="Character creator">
          <div class="peg-mii-skeleton" aria-hidden="true"><span></span><span></span><span></span></div>
        </section>
        <footer class="plaza-actions">
          <div><button class="peg-mii-action peg-mii-action--primary" type="button" data-plaza-add>Add to Plaza</button></div>
          <p>Preview first. Nothing is posted yet.</p>
          <p class="peg-mii-finish-status" data-peg-mii-status aria-live="polite"></p>
        </footer>
      </div>
      <section id="plaza-lineup-view" class="plaza-gallery" data-plaza-gallery aria-labelledby="plaza-lineup-title" ${openGallery ? "" : "hidden"}>
        <header class="plaza-lineup-header">
          <h1 id="plaza-lineup-title">The Plaza</h1>
          <button type="button" class="plaza-lineup-sparkles" aria-label="Open Plaza PIN pad">
            <svg viewBox="0 0 56 60" aria-hidden="true"><path d="M28 2c2 18 7 23 25 27-18 3-23 8-25 29C26 37 21 32 3 29 21 25 26 20 28 2Z"/></svg>
          </button>
        </header>
        <div class="plaza-receipt" role="status" hidden></div>
        <p data-plaza-gallery-status role="status">${connected ? "" : "A sample lineup for Tinker. Nothing here is public."}</p>
        <div class="plaza-grid" data-plaza-grid>
          ${connected ? "" : ["Sunny", "Scout", "Milo", "Jules", "Rory", "Kai"].map((name, i) => `
            <button type="button" class="plaza-card" data-plaza-card="${i}" style="--seat:${i}">
              ${plazaSample(i)}<strong>${name}</strong>
            </button>`).join("")}
        </div>
        <button class="peg-mii-action" type="button" data-plaza-more hidden>Load more</button>
      </section>
      <dialog class="plaza-dialog" data-plaza-dialog aria-labelledby="plaza-dialog-title">
        <form method="dialog" data-plaza-form>
            <h2 id="plaza-dialog-title" tabindex="-1" autofocus>Join the Plaza</h2>
            <div class="plaza-portrait"><img class="plaza-preview" data-plaza-image alt="Your character preview"></div>
            <p>${connected ? "Everyone can see your character and any name or note you add." : "Preview only. Nothing will be posted."}</p>
            <label class="peg-mii-field"><b>Character name <span>Optional</span></b>
              <input data-peg-mii-name type="text" maxlength="32" autocomplete="off" placeholder="Anonymous">
            </label>
            <label class="peg-mii-field"><b>Note <span>Optional</span></b>
              <input data-peg-mii-speech type="text" maxlength="110" autocomplete="off" placeholder="Say something memorable">
            </label>
            <label class="plaza-anon"><input type="checkbox" data-plaza-anonymous> Post anonymously</label>
            <p data-plaza-form-status role="status" hidden></p>
            <div class="peg-mii-finish-actions"><button class="peg-mii-action" value="cancel">Cancel</button>
              <button class="peg-mii-action peg-mii-action--primary" value="submit">${connected ? "Add to Plaza" : "Try preview"}</button></div>
        </form>
      </dialog>
      <dialog class="plaza-dialog plaza-detail" data-plaza-detail aria-labelledby="plaza-detail-title">
        <div data-plaza-detail-content tabindex="-1" autofocus></div>
        <form method="dialog"><button class="peg-mii-action plaza-detail-close">Close</button></form>
      </dialog>
      <dialog class="plaza-review" data-plaza-review aria-labelledby="plaza-review-title">
        <div class="plaza-review-bar"><span class="plaza-review-emblem" aria-hidden="true">✦</span><h2 id="plaza-review-title">Plaza Manager</h2><button type="button" data-review-close aria-label="Close manager">×</button></div>
        <form data-review-gate>
          <label for="plaza-review-code">Enter your 8-digit PIN</label>
          <input id="plaza-review-code" type="password" inputmode="numeric" pattern="[0-9]{8}" maxlength="8" data-review-password autocomplete="off" required>
          <div class="plaza-review-keypad" aria-label="Number keypad">${[1,2,3,4,5,6,7,8,9,"Clear",0,"⌫"].map(key => `<button type="button" data-review-key="${key}">${key}</button>`).join("")}</div>
        </form>
        <div data-review-queue hidden>
          <div class="plaza-review-section">
            <button type="button" data-review-tab="pending" aria-pressed="true">Pending</button>
            <button type="button" data-review-tab="approved" aria-pressed="false">Approved</button>
            <button type="button" data-review-refresh>↻ Refresh</button>
          </div>
          <div data-review-rows></div>
          <div data-review-count></div>
        </div>
        <p data-review-status role="status"></p>
      </dialog>
    </article>`;
  scr.innerHTML = "";
  if (openGallery) void loadPlazaGallery(doc.querySelector("[data-plaza-gallery]"));
  else mountPegMii();
  setupPlazaReview(doc.querySelector("[data-plaza-review]"), doc.querySelector(".plaza-lineup-sparkles"));
  window.scrollTo(0, 0);
  paintTheme();
  doc.querySelector("[data-plaza-anonymous]").addEventListener("change", (event) => {
    doc.querySelector("[data-peg-mii-name]").disabled = event.target.checked;
  });
  const dialog = doc.querySelector("[data-plaza-dialog]");
  dialog.addEventListener("cancel", (event) => {
    if (dialog.querySelector('[value="submit"]').disabled) event.preventDefault();
  });
  dialog.querySelector("[data-plaza-form]").addEventListener("submit", async (event) => {
    if (event.submitter?.value === "cancel") return;
    event.preventDefault();
    const form = event.currentTarget;
    const submit = form.querySelector('[value="submit"]');
    if (submit.disabled) return;
    const cancel = form.querySelector('[value="cancel"]');
    const status = form.querySelector("[data-plaza-form-status]");
    const anonymous = form.querySelector("[data-plaza-anonymous]").checked;
    if (connected) {
      submit.disabled = cancel.disabled = true;
      status.hidden = false;
      status.textContent = "Adding to the Plaza…";
      try {
        await window.Plaza.submit({
          screenshot: dialog.querySelector("[data-plaza-image]").src,
          nickname: form.querySelector("[data-peg-mii-name]").value,
          note: form.querySelector("[data-peg-mii-speech]").value,
          anonymous,
        });
      } catch (error) {
        status.textContent = error.message;
        submit.focus();
        return;
      } finally {
        submit.disabled = cancel.disabled = false;
        if (status.textContent === "Adding to the Plaza…") status.hidden = true;
      }
    }
    if (!dialog.isConnected) return;
    dialog.close();
    doc.querySelector("[data-plaza-switch] [data-plaza-browse]").click();
    const receipt = doc.querySelector(".plaza-receipt");
    receipt.hidden = false;
    receipt.textContent = connected ? "✓  Character saved. Welcome to the Plaza!" : "Preview complete. Nothing was posted.";
    clearTimeout(receipt.dismissTimer);
    receipt.dismissTimer = setTimeout(() => { receipt.hidden = true; }, 4000);
  });
}

function setupPlazaReview(dialog, star) {
  let activeTab = "pending";
  const status = dialog.querySelector("[data-review-status]");
  const rows = dialog.querySelector("[data-review-rows]");
  const gate = dialog.querySelector("[data-review-gate]");
  const queue = dialog.querySelector("[data-review-queue]");
  star.addEventListener("click", () => {
    password.readOnly = matchMedia("(pointer: coarse)").matches;
    dialog.showModal();
    if (!password.readOnly) password.focus({ preventScroll: true });
  });
  const password = dialog.querySelector("[data-review-password]");
  gate.querySelector('[data-review-key="⌫"]').setAttribute("aria-label", "Delete last digit");
  let refreshId = 0;
  let editPin = "";
  let editing = false;
  const checkPin = () => {
    status.textContent = "";
    password.value = password.value.replace(/\D/g, "");
    if (password.value.length === 8) gate.requestSubmit();
  };
  password.addEventListener("input", checkPin);
  dialog.querySelectorAll("[data-review-key]").forEach((key) => key.addEventListener("click", () => {
    const value = key.dataset.reviewKey;
    status.textContent = "";
    password.value = value === "Clear" ? "" : value === "⌫" ? password.value.slice(0, -1) : (password.value + value).slice(0, 8);
    checkPin();
  }));
  dialog.querySelector("[data-review-close]").addEventListener("click", () => dialog.requestClose ? dialog.requestClose() : dialog.close());
  dialog.addEventListener("cancel", event => {
    if (editing && !window.confirm("Discard this edit?")) event.preventDefault();
  });
  function setEditing(value) {
    editing = value;
    queue.querySelectorAll("button").forEach(b => b.disabled = value);
  }
  dialog.addEventListener("close", () => {
    ++refreshId;
    editPin = "";
    setEditing(false);
    gate.inert = false;
    gate.hidden = false;
    queue.hidden = true;
    gate.reset();
    rows.replaceChildren();
    status.textContent = "";
    activeTab = "pending";
    dialog.querySelectorAll("[data-review-tab]").forEach((tab) => tab.setAttribute("aria-pressed", String(tab.dataset.reviewTab === activeTab)));
  });
  gate.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (gate.inert || gate.hidden) return;
    const attempt = ++refreshId;
    const code = password.value;
    gate.inert = true;
    status.textContent = "Checking PIN…";
    try {
      const valid = await window.Plaza.checkEditPin(code);
      if (attempt !== refreshId) return;
      if (!valid) throw new Error("That code isn’t right. Try again.");
      editPin = code;
    } catch (error) {
      if (attempt !== refreshId) return;
      password.value = "";
      status.textContent = error.message;
      return;
    } finally {
      if (attempt === refreshId) gate.inert = false;
    }
    gate.hidden = true;
    queue.hidden = false;
    password.value = "";
    activeTab = "approved";
    queue.querySelectorAll("[data-review-tab]").forEach(tab => tab.setAttribute("aria-pressed", String(tab.dataset.reviewTab === activeTab)));
    queue.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    status.textContent = "";
    void refresh();
  });
  const refresh = async () => {
    const id = ++refreshId;
    queue.querySelector("[data-review-count]").textContent = "";
    status.textContent = "Loading characters…";
    rows.replaceChildren();
    try {
      const entries = await window.Plaza.managerList(activeTab, editPin);
      if (id !== refreshId) return;
      dialog.querySelector("[data-review-count]").textContent = entries.length + (activeTab === "pending" ? " pending" : " approved");
      for (const entry of entries) {
        const row = document.createElement("div");
        row.className = "plaza-review-row";
        const img = document.createElement("img");
        if (/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(entry.screenshot || "")) img.src = entry.screenshot;
        img.alt = "Submitted character";
        const info = document.createElement("div");
        const name = document.createElement("strong");
        name.textContent = entry.nickname || "Anonymous";
        const note = document.createElement("p");
        note.textContent = entry.note || "No note";
        info.append(name, note);
        const date = document.createElement("small");
        date.textContent = new Date(entry.created_at).toLocaleString("en-AU", {dateStyle:"medium", timeStyle:"short"});
        info.append(date);
        const actions = document.createElement("div");
        actions.className = "review-actions";
        const edit = document.createElement("button");
        edit.type = "button";
        edit.textContent = "Edit";
        edit.className = "review-edit";
        edit.addEventListener("click", () => {
          setEditing(true);
          const form = document.createElement("form");
          form.className = "review-editor";
          form.innerHTML = `<label>Name<input name="nickname" maxlength="32" placeholder="Anonymous" autocomplete="off"></label>
            <label>Note<textarea name="note" maxlength="110" rows="2" placeholder="No note"></textarea></label>
            <div class="review-actions"><button type="button">Cancel</button><button type="submit">Save</button></div>`;
          const nickname = form.elements.nickname;
          const message = form.elements.note;
          nickname.value = entry.nickname || "";
          message.value = entry.note || "";
          const finish = () => {
            form.remove();
            actions.hidden = info.hidden = false;
            setEditing(false);
            edit.focus({preventScroll:true});
          };
          form.querySelector("button").onclick = () => { status.textContent = ""; finish(); };
          form.onsubmit = async event => {
            event.preventDefault();
            const changes = {nickname:nickname.value.trim() || null, note:message.value.trim() || null};
            form.inert = true;
            status.textContent = "Saving…";
            try {
              await window.Plaza.edit(entry, changes, editPin);
              if (id !== refreshId) return;
              Object.assign(entry, changes);
              name.textContent = entry.nickname || "Anonymous";
              note.textContent = entry.note || "No note";
              const card = doc.querySelector(`[data-plaza-card="${entry.id}"]`);
              if (card) {
                card.dataset.plazaNote = entry.note || "";
                card.querySelector("strong").textContent = name.textContent;
              }
              finish();
              status.textContent = "Changes saved.";
            } catch (error) {
              if (id === refreshId) status.textContent = error.message;
            } finally { form.inert = false; }
          };
          status.textContent = "Leave the name blank for Anonymous.";
          actions.hidden = info.hidden = true;
          row.append(form);
          nickname.focus();
        });
        actions.append(edit);
        const actionList = activeTab === "pending" ? [["Approve", "approved"], ["Decline", "rejected"]] : [["Hide", "visibility"], ["Delete", "delete"]];
        for (const [label, value] of actionList) {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = label;
          button.className = value === "approved" ? "plaza-review-approve" : "plaza-review-decline";
          const updateVisibility = () => {
            button.textContent = entry.manager_hidden ? "Show" : "Hide";
            date.textContent = (entry.manager_hidden ? "Hidden · " : "") + new Date(entry.created_at).toLocaleString("en-AU", {dateStyle:"medium",timeStyle:"short"});
          };
          if (value === "visibility") updateVisibility();
          button.addEventListener("click", async () => {
            if (value === "visibility" && !entry.manager_hidden && !window.confirm(`Hide ${entry.nickname || "this anonymous character"} from the Plaza? You can show them again later.`)) return;
            if (value === "delete" && !window.confirm(`Permanently delete ${entry.nickname || "this anonymous character"}? This cannot be undone.`)) return;
            row.querySelectorAll("button").forEach((b) => b.disabled = true);
            try {
              if (value === "visibility") {
                await window.Plaza.visibility(entry.id, entry.manager_hidden ? "show" : "hide", editPin);
                if (id !== refreshId) return;
                entry.manager_hidden = !entry.manager_hidden;
                updateVisibility();
                row.querySelectorAll("button").forEach(b => b.disabled = false);
                status.textContent = entry.manager_hidden ? "Hidden from the lineup." : "Back in the lineup.";
                void loadPlazaGallery(doc.querySelector("[data-plaza-gallery]"));
                return;
              }
              await window.Plaza.visibility(entry.id, value, editPin);
              if (id !== refreshId) return;
              row.remove();
              status.textContent = ({ approved: "Character added to the lineup.", rejected: "Character declined.", hide: "Character hidden from the lineup.", delete: "Character permanently deleted." })[value];
              const count = dialog.querySelector("[data-review-count]");
              count.textContent = Math.max(0, Number.parseInt(count.textContent, 10) - 1) + (activeTab === "pending" ? " pending" : " approved");
              if (value === "approved" || value === "hide" || value === "delete") void loadPlazaGallery(doc.querySelector("[data-plaza-gallery]"));
            } catch (error) {
              status.textContent = error.message;
              row.querySelectorAll("button").forEach((b) => b.disabled = false);
            }
          });
          actions.append(button);
        }
        row.append(img, info, actions);
        rows.append(row);
      }
      status.textContent = entries.length ? "" : activeTab === "pending" ? "No characters waiting." : "No approved characters.";
    } catch (error) {
      if (id !== refreshId) return;
      status.textContent = error.message;
    }
  };
  dialog.querySelector("[data-review-refresh]").addEventListener("click", refresh);
  dialog.querySelectorAll("[data-review-tab]").forEach((tab) => tab.addEventListener("click", () => {
    activeTab = tab.dataset.reviewTab;
    dialog.querySelectorAll("[data-review-tab]").forEach((item) => item.setAttribute("aria-pressed", String(item === tab)));
    void refresh();
  }));
}

async function loadPlazaGallery(gallery, offset = 0) {
  if (!window.Plaza?.enabled) return;
  const status = gallery.querySelector("[data-plaza-gallery-status]");
  const grid = gallery.querySelector("[data-plaza-grid]");
  const more = gallery.querySelector("[data-plaza-more]");
  if (more.disabled) return;
  if (!offset) grid.replaceChildren();
  more.disabled = true;
  more.hidden = true;
  status.textContent = "";
  grid.setAttribute("aria-busy", "true");
  grid.insertAdjacentHTML("beforeend", '<div class="lineup-loader" aria-hidden="true"><span class="photo-skeleton"></span><span class="photo-skeleton"></span></div>'.repeat(4));
  try {
    const { entries, next } = await window.Plaza.list(offset);
    for (const [seat, entry] of entries.entries()) {
      const card = document.createElement("button");
      card.style.setProperty("--seat", seat);
      card.type = "button";
      card.className = "plaza-card";
      card.dataset.plazaCard = entry.id;
      card.dataset.plazaNote = entry.note || "";
      const portrait = document.createElement("img");
      portrait.alt = "";
      portrait.loading = "lazy";
      portrait.decoding = "async";
      portrait.src = entry.screenshot;
      const name = document.createElement("strong");
      name.textContent = entry.nickname || "Anonymous";
      card.append(portrait, name);
      grid.append(card);
    }
    more.textContent = "Load more";
    more.dataset.plazaMore = next ?? "";
    more.hidden = next === null;
    status.textContent = grid.querySelector("[data-plaza-card]") ? "" : "No characters in the Plaza yet.";
  } catch (error) {
    status.textContent = error.message;
    more.textContent = "Try again";
    more.dataset.plazaMore = offset;
    more.hidden = false;
  } finally {
    grid.querySelectorAll(".lineup-loader").forEach(loader => loader.remove());
    grid.setAttribute("aria-busy", "false");
    more.disabled = false;
  }
}

function plazaSample(i) {
  const colors = ["#f4a15e", "#79a8d7", "#93b87a", "#a892d4", "#e6869d", "#69bab5"];
  return `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="${colors[i]}" opacity=".25"/>
    <path d="M19 114c1-25 16-36 41-36s40 11 41 36" fill="${colors[i]}"/>
    <ellipse cx="60" cy="56" rx="29" ry="32" fill="${i % 2 ? "#bb825c" : "#f4c39b"}"/>
    <path d="M30 50c-2-22 13-33 32-33 16 0 29 12 29 34-12-3-21-9-26-16-8 10-22 15-35 15" fill="${i % 2 ? "#34283c" : "#65483c"}"/>
    <g fill="#302b34"><circle cx="49" cy="56" r="3"/><circle cx="71" cy="56" r="3"/></g>
    <path d="M52 69q8 7 16 0" fill="none" stroke="#573344" stroke-width="3" stroke-linecap="round"/></svg>`;
}

function viewCase(p, channel = p.category) {
  if (isFeatureProject(p)) {
    viewFeatureCase(p, channel);
    return;
  }
  const c = CATEGORIES[channel];
  document.title = `${p.title} — Cristian Tassone`;
  document.body.className = "v-case";
  setDockHomeControl();
  const sib = inCat(channel);
  const i = sib.indexOf(p);
  const prev = sib[(i + sib.length - 1) % sib.length];
  const next = sib[(i + 1) % sib.length];

  const meta = [["year", p.year], ["role", p.role], ["client", p.client]]
    .filter(([, v]) => v).map(([k, v]) => `<li><span>${k}</span>${esc(v)}</li>`).join("");
  const gallery = (p.gallery || []).map((s) => `<figure><img src="${deliveryMedia(s)}" alt="" loading="lazy"></figure>`).join("");
  const sections = (p.content || []).map((section) => section.type === "image"
    ? `<figure><img src="${deliveryMedia(section.src)}" alt="${esc(section.caption || p.title)}" loading="lazy">${section.caption ? `<figcaption>${esc(section.caption)}</figcaption>` : ""}</figure>`
    : `<section class="case-copy">${section.heading ? `<h2>${esc(section.heading)}</h2>` : ""}<p>${esc(section.text || "")}</p></section>`).join("");
  const credits = (p.credits || []).map(([k, v]) => `<div class="credit"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("");
  const links = (p.links || []).map((l) => `<a class="tag" href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");

  doc.innerHTML = `
    <article class="case" style="--acc:${c.accent};--g1:${c.g1};--g2:${c.g2}">
      <div class="case-bar">
        <a class="btn btn--sm" href="#/${channel}/start" data-back>← ${c.label}</a>
        <button class="btn btn--sm case-theme-toggle" type="button" data-theme-toggle aria-label="enable dark mode">◐</button>
        <button class="btn btn--sm" type="button" data-home>Home</button>
      </div>
      <span class="case-band">${c.label} Channel</span>
      <h1>${esc(p.title)}</h1>
      <ul class="case-meta">${meta}</ul>
      <p class="case-context">${esc(p.context)}</p>
      ${p.cover ? `<figure class="case-cover">${heroMarkup(p.cover, { alt: p.title, eager: true })}</figure>` : ""}
      <div class="case-body">${sections || (p.body || []).map((t) => `<p>${esc(t)}</p>`).join("")}</div>
      ${p.embed ? `<div class="case-embed"><button class="btn btn--sm" data-embed="${p.embed}">▶ play on spotify</button></div>` : ""}
      ${gallery ? `<div class="case-gallery">${gallery}</div>` : ""}
      ${credits ? `<section class="case-credits"><h3>credits</h3>${credits}</section>` : ""}
      ${links ? `<div class="case-links">${links}</div>` : ""}
      <nav class="case-pn">
        <a class="btn btn--sm" href="#/${channel}/${prev.slug}">← ${esc(prev.title)}</a>
        <a class="btn btn--sm" href="#/${channel}/${next.slug}">${esc(next.title)} →</a>
      </nav>
    </article>
    <nav class="project-quick-nav" aria-label="Project quick navigation">
      <a class="project-quick-btn" href="#/${channel}/start" data-back aria-label="Back to ${c.label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 4 6.5 12l8 8M7.5 12h10"/></svg></a>
      <button class="project-quick-btn" type="button" data-home aria-label="Home">${HOME_ICON}</button>
    </nav>`;
  scr.innerHTML = "";
  window.scrollTo(0, 0);
  setupProjectQuickNav();
}

function viewFeatureCase(p, channel = p.category) {
  const c = CATEGORIES[channel];
  const sib = inCat(channel);
  const i = sib.indexOf(p);
  const prev = sib[(i + sib.length - 1) % sib.length];
  const next = sib[(i + 1) % sib.length];
  const hero = deliveryMedia(p.tileMedia || p.cover);
  const facts = [["Year", p.year], ["Role", p.role], ["Client", p.client]]
    .filter(([, value]) => value)
    .map(([label, value]) => `<div class="feature-fact"><span>${label}</span><b>${esc(value)}</b></div>`).join("");
  const description = (p.body || []).map((text) => `<p>${esc(text)}</p>`).join("");
  const renderOverview = (module = {}) => {
    const overviewCopy = module.copy
      ? String(module.copy).split(/\n\s*\n/).filter(Boolean).map((text) => `<p>${esc(text)}</p>`).join("")
      : description;
    return `<section class="feature-details">
    <div class="feature-story">
      <p class="feature-lead">${esc(module.summary || p.context)}</p>
      ${overviewCopy}
    </div>
    <aside class="feature-info" aria-label="Project details">${facts}</aside>
  </section>`;
  };
  const youtube = p.youtube || p.videoUrl;
  const spotifyEmbed = (url) => url.includes("/embed/") ? url : url.replace("open.spotify.com/", "open.spotify.com/embed/");
  const soundcloudEmbed = (url) => url.includes("w.soundcloud.com/player/") ? url : `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%2362c5e7&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=true&visual=true`;
  const isSpotifyPlaylist = (url) => /open\.spotify\.com\/(?:embed\/)?playlist\//.test(url);
  const mediaModules = [
    ...(p.embed ? [{ type: "spotify", url: p.embed, heading: p.embedHeading, text: p.embedNote }] : []),
    ...(youtube ? [{ type: "youtube", url: youtube, heading: p.youtubeHeading, text: p.youtubeNote }] : []),
    ...(p.mediaModules || []),
  ];
  let mediaPosition = 0;
  const renderMedia = (module) => {
    const layoutClass = mediaPosition++ % 2 === 0 ? " project-media--flipped" : "";
    const kind = module.type === "media" ? module.kind : module.type;
    const url = deliveryMedia(String(module.url || "").trim());
    const squareArtwork = ["cover-art", "map-posters"].includes(p.slug);
    const image = `<img src="${esc(url)}" alt="${esc(p.title)} image" loading="lazy">`;
    if (kind === "image") return `<section class="project-media project-media--player project-media--image project-media--image-${esc(p.slug)}${layoutClass}">
        <div class="media-frame media-frame--image">${url ? (squareArtwork ? `<span class="square-artwork">${image}</span>` : image) : `<div class="media-placeholder"><span>Image coming soon</span></div>`}</div>
        <aside class="media-copy"><p>${esc(module.text || "A visual detail from the project.")}</p></aside>
      </section>`;
    if (kind === "soundcloud") return `<section class="project-media project-media--player project-media--soundcloud${layoutClass}">
        <div class="media-frame media-frame--soundcloud">${url ? `<iframe src="${soundcloudEmbed(url)}" title="${esc(p.title)} on SoundCloud" loading="lazy" allow="autoplay"></iframe>` : `<div class="media-placeholder"><span>SoundCloud player coming soon</span></div>`}</div>
        <aside class="media-copy"><p>${esc(module.text || "Listen to the full project here.")}</p></aside>
      </section>`;
    return kind === "youtube"
    ? `<section class="project-media project-media--player project-media--youtube${layoutClass}">
        <div class="media-frame media-frame--youtube">${url ? `<iframe src="${youtubeEmbed(url)}" title="${esc(p.title)} video" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>` : `<div class="media-placeholder"><span>Video coming soon</span></div>`}</div>
        <aside class="media-copy"><p>${esc(module.text || "A visual companion piece that carries the atmosphere of the project into a different space.")}</p></aside>
      </section>`
    : `<section class="project-media project-media--player project-media--spotify${layoutClass}">
        <div class="media-frame media-frame--spotify${isSpotifyPlaylist(url) ? " media-frame--spotify-playlist" : ""}">${url ? `<iframe src="${esc(spotifyEmbed(url))}" title="${esc(p.title)} on Spotify" loading="lazy" allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>` : '<div class="media-placeholder"><span>Spotify track coming soon</span></div>'}</div>
        <aside class="media-copy"><p>${esc(module.text || "A complete release, available to play here without leaving the project.")}</p></aside>
      </section>`;
  };
  const renderStory = (module) => `<section class="project-media project-media--story">
    <div class="story-card"><h2>${esc(module.title)}</h2>${String(module.text || "").split(/\n\s*\n/).filter(Boolean).map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}</div>
  </section>`;
  const renderExperience = (module) => `<section class="project-media project-media--experience">
    <div class="experience-card">
      <div class="experience-heading"><h2>${esc(module.title || "Experience")}</h2><span>Work history</span></div>
      <div class="experience-timeline">${(module.items || []).map((item) => `<article class="experience-item">
        <span class="experience-period">${esc(item.period)}</span>
        <h3>${esc(item.role)} <i>—</i> ${esc(item.org)}</h3>
        <ul>${(item.points || []).map((point) => `<li>${esc(point)}</li>`).join("")}</ul>
      </article>`).join("")}</div>
    </div>
  </section>`;
  const renderGallery = (images) => {
    const allImages = (images || []).map((item) => typeof item === "string" ? { src: deliveryMedia(item), context: "" } : { src: deliveryMedia(item?.src || item?.path || ""), context: item?.context || item?.caption || item?.text || "" }).filter((item) => item.src);
    const visibleImages = allImages.slice(0, 6);
    const remaining = Math.max(0, allImages.length - visibleImages.length);
    const galleryData = encodeURIComponent(JSON.stringify(allImages));
    const cards = visibleImages.map((image, index) => `<button class="project-gallery-card${remaining && index === visibleImages.length - 1 ? " project-gallery-card--more" : ""}" type="button" data-image-preview="${esc(image.src)}" data-image-alt="${esc(p.title)} image ${index + 1}" data-gallery="${galleryData}" data-gallery-index="${index}">
      <img src="${esc(image.src)}" alt="${esc(p.title)} image ${index + 1}" loading="lazy">
      ${remaining && index === visibleImages.length - 1 ? `<span class="gallery-more-count">+${remaining}</span>` : ""}
    </button>`).join("");
    return cards ? `<section class="project-media project-media--gallery"><div class="case-gallery">${cards}</div></section>` : "";
  };
  const renderLinks = (items) => {
    const links = (items || []).map((link) => `<a class="btn btn--sm" href="${link.url}"${link.sameTab ? "" : ' target="_blank" rel="noopener"'}>${esc(link.label)}${link.sameTab ? "" : " ↗"}</a>`).join("");
    return links ? `<div class="case-links">${links}</div>` : "";
  };
  const defaultExtras = !p.pageModules ? [
    ...mediaModules.map(renderMedia),
    ...(p.storyModules || []).map(renderStory),
    renderGallery(p.gallery),
    renderLinks(p.links),
  ].join("") : "";
  const orderedExtras = p.pageModules
    ? p.pageModules.map((module) => {
      if (module.type === "overview") return renderOverview(module);
      if (module.type === "development") return '<div data-development></div>';
      if (module.type === "media") return renderMedia(module);
      if (module.type === "story") return renderStory(module);
      if (module.type === "experience") return renderExperience(module);
      if (module.type === "gallery") return renderGallery(module.items) || (module.placeholder
        ? `<section class="project-media project-media--gallery" aria-label="Gallery"><div class="media-frame media-frame--image"><div class="media-placeholder"><span>${esc(module.placeholder)}</span></div></div></section>`
        : "");
      if (module.type === "links") return renderLinks(module.items);
      return "";
    }).join("")
    : defaultExtras;

  document.title = `${p.title} — Cristian Tassone`;
  const morphing = document.body.classList.contains("is-feature-morphing");
  document.body.className = `v-case v-case--feature${morphing ? " is-feature-morphing" : ""}`;
  setDockHomeControl();
  doc.innerHTML = `
    <article class="case case--feature" style="--acc:${c.accent};--g1:${c.g1};--g2:${c.g2}">
      <nav class="feature-nav" aria-label="Project navigation">
        <a class="feature-icon-btn" href="#/${channel}/start" data-back aria-label="Back to ${c.label}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 4 6.5 12l8 8M7.5 12h10"/></svg>
        </a>
        <div class="feature-nav-actions">
          <button class="feature-icon-btn feature-theme-btn" type="button" data-theme-toggle aria-label="enable dark mode">
            ${THEME_ICON}
          </button>
          <button class="feature-icon-btn" type="button" data-home aria-label="Home">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10 8.5-7 8.5 7v9.5a1.5 1.5 0 0 1-1.5 1.5h-14A1.5 1.5 0 0 1 3.5 19.5z"/><path d="M9.2 21v-6h5.6v6"/></svg>
          </button>
        </div>
      </nav>
      <figure class="feature-banner feature-banner--${p.slug}${hero ? "" : " feature-banner--art"}" style="--g1:${c.g1};--g2:${c.g2}">
        ${hero ? heroMarkup(p.tileMedia || p.cover, { alt: p.title, eager: true }) : ""}
        <figcaption>
          <h1>${esc(p.title)}</h1>
          ${p.client ? `<p>${esc(p.client)}</p>` : ""}
        </figcaption>
      </figure>
      ${p.pageModules ? (orderedExtras ? `<section class="feature-extras">${orderedExtras}</section>` : "") : `${renderOverview()}${orderedExtras ? `<section class="feature-extras">${orderedExtras}</section>` : ""}`}
      <nav class="case-pn feature-pn">
        <a class="btn btn--sm" href="#/${channel}/${prev.slug}">← ${esc(prev.title)}</a>
        <a class="btn btn--sm" href="#/${channel}/${next.slug}">${esc(next.title)} →</a>
      </nav>
    </article>
    <nav class="project-quick-nav" aria-label="Project quick navigation">
      <a class="project-quick-btn" href="#/${channel}/start" data-back aria-label="Back to ${c.label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 4 6.5 12l8 8M7.5 12h10"/></svg></a>
      <button class="project-quick-btn" type="button" data-home aria-label="Home">${HOME_ICON}</button>
    </nav>`;
  scr.innerHTML = "";
  window.scrollTo(0, 0);
  const development = doc.querySelector("[data-development]");
  if (development) mountDevelopment(development);
  setupProjectQuickNav();
  paintTheme();
  enableMagneticCoverGallery();
}

function enableMagneticCoverGallery() {
  const gallery = doc.querySelector("[data-magnetic-gallery]");
  if (!gallery || REDUCED) return;
  const cards = [...gallery.querySelectorAll(".cover-gallery-card")];
  let frame = 0;
  const reset = () => cards.forEach((card) => {
    card.style.setProperty("--pull-x", "0px");
    card.style.setProperty("--pull-y", "0px");
    card.style.setProperty("--pull-scale", "1");
  });
  gallery.addEventListener("pointermove", (event) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);
        const distance = Math.hypot(x, y);
        const pull = Math.max(0, 1 - distance / 360);
        card.style.setProperty("--pull-x", `${x * pull * .12}px`);
        card.style.setProperty("--pull-y", `${y * pull * .09}px`);
        card.style.setProperty("--pull-scale", String(1 + pull * .065));
      });
    });
  });
  gallery.addEventListener("pointerleave", reset);
  reset();
}

/* ---------------- routing ---------------- */
let quiet = false;

function parse() {
  const h = location.hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  if (!h) return { name: "menu" };
  const [cat, seg] = h.split("/");
  if (!CATEGORIES[cat]) return { name: "menu" };
  if (!seg) return { name: "splash", cat };
  if (cat === "genre-playground" && ["start", "version-1", "version-2", "version-3", "version-4"].includes(seg)) {
    return { name: "genre-playground", cat, mode: seg === "start" ? "version-4" : seg };
  }
  if (cat === "wave" && seg === "plaza") return { name: "plaza", cat };
  if (seg === "start") return { name: cat === "wave" ? "mii" : "grid", cat };
  // Slugs are the canonical project identity. Keeping the category check as
  // a fallback guard made browser-created projects open their channel when
  // metadata came from a different admin version.
  const p = PROJECTS.find((x) => x.slug === seg && !x.draftOnly);
  return p ? { name: "case", p, cat } : { name: "splash", cat };
}

let lastView;
const navMotion = matchMedia("(prefers-reduced-motion: no-preference)");
const settleEase = "cubic-bezier(.22,.74,.27,1)";

function riseIn(element, { delay = 0, duration = 390, distance = 11, blur = 3, scale = .98 } = {}) {
  if (!element) return;
  return element.animate([
    { opacity: 0, translate: `0 ${distance}px`, scale, ...(blur ? { filter: `blur(${blur}px)` } : {}) },
    { opacity: .89, translate: "0 2px", scale: .997, offset: .67, ...(blur ? { filter: "blur(.35px)" } : {}) },
    { opacity: 1, translate: "0 0", scale: 1, ...(blur ? { filter: "none" } : {}) },
  ], { duration, delay, easing: settleEase, fill: "backwards" });
}

let wakeStarted;
function endWake() {
  document.documentElement.classList.remove("console-cold", "is-waking");
  wakeStarted = undefined;
}

function animateArrival(route, previous) {
  const root = document.documentElement;
  if (root.classList.contains("console-cold")) {
    if (route.name !== "menu" || !navMotion.matches) endWake();
    else {
      if (wakeStarted === undefined) {
        wakeStarted = performance.now();
        root.classList.add("is-waking");
        riseIn(document.getElementById("dock"), { delay: 1160, duration: 740, distance: 70, scale: 1, blur: 0 });
        setTimeout(endWake, 1900);
      }
      const elapsed = performance.now() - wakeStarted;
      scr.querySelectorAll(".grid .chan").forEach((tile, i) => {
        const delay = Math.min(i, 11) * 95 - elapsed;
        if (delay > -760) riseIn(tile, { delay, duration: 760, distance: 32, scale: .84, blur: 0 });
      });
      return;
    }
  }
  // No entrance on project back: the existing hero morph owns that handoff.
  if (navMotion.matches && previous) {
    const home = route.name === "menu" && previous.name !== "menu";
    const start = route.name === "grid" && previous.name === "splash";
    if (home && !homeWipe) popHomeChannels();
    if (start) {
      scr.querySelectorAll(".grid .chan").forEach((tile, index) => {
          // The welcome-page wipe ends at 650ms. Reveal each pill as the
          // header comes into view, with no extra wait after the wipe.
          tile.animate([
            { opacity: 0, transform: "translateY(7px) scale(.975)", filter: "blur(6px)" },
            { opacity: 1, transform: "translateY(0) scale(1)", filter: "blur(0)" },
          ], { duration: 195, delay: 640 + index * 22, easing: settleEase, fill: "backwards" });
      });
      riseIn(scr.querySelector(".strip"), { duration: 330, distance: -8, scale: 1 });
      riseIn(scr.querySelector(".channel-intro"), { delay: 75 });
    } else if (previous.name === "splash" && (route.name === "mii" || route.name === "plaza")) {
      riseIn(doc.querySelector(".feature-nav"), { duration: 350, distance: -9, scale: 1 });
      riseIn(doc.querySelector(".peg-mii-workspace"), { delay: 52, duration: 435, blur: 1.6 });
      riseIn(doc.querySelector(".plaza-actions"), { delay: 125, duration: 360, distance: 9, scale: 1 });
    } else if (previous.name === "splash" && route.name === "genre-playground" && route.mode === "version-4") {
      riseIn(doc.querySelector(".feature-nav"), { duration: 360, distance: -9, scale: 1 });
    }
  }
  if (route.name === "genre-playground" && route.mode === "version-4") {
    const frame = doc.querySelector(".genre-radio-frame");
    const enter = () => frame?.contentWindow?.__pocketRadio?.playEntrance?.();
    enter(); // Warm frame: use the same instance and keep the trusted play gesture.
    frame?.addEventListener("load", enter, { once: true });
  }
}

// Hash routes are full page changes; don't let the browser restore the
// departing project's scroll position on the destination.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
let renderedHash;
function render(r) {
  const changedRoute = renderedHash !== location.hash;
  renderedHash = location.hash;
  const previous = lastView;
  lastView = r;
  clearTimeout(musicPostersHomeTimer);
  const retainRadio = r.name === "genre-playground" && r.mode === "version-4" && warmRadioFrame?.isConnected;
  if (!retainRadio) {
    disposeGenrePlayground?.();
    disposeGenrePlayground = null;
  }
  window.clearTimeout(splashSwapTimer);
  heroVisibility?.disconnect();
  const warm = r.name === "grid" && scr.querySelector(".splash")?.dataset.channel === r.cat
    ? [...scr.querySelectorAll('.splash [data-channel-warm] > video[src]:not([data-hero-fallback])')]
    : [];
  // Pausing a video doesn't stop its download. Abort media from the previous
  // view; the morph's moving hero is outside these containers and survives.
  for (const container of [scr, doc]) container.querySelectorAll(".hero-loop").forEach(video => {
    if (!warm.includes(video)) stopHero(video);
  });
  if (r.name === "case") viewCase(r.p, r.cat);
  else if (r.name === "mii") viewMiiCreator();
  else if (r.name === "plaza") viewMiiCreator(true);
  else if (r.name === "genre-playground") viewGenrePlayground(r.mode);
  else if (r.name === "grid") viewGrid(r.cat);
  else if (r.name === "splash") {
    viewSplash(r.cat);
    if (r.cat === "genre-playground") viewGenrePlayground("version-4", true);
  }
  else viewMenu();
  if (changedRoute) {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    doc.scrollTop = 0;
    const grid = scr.querySelector(".grid");
    if (grid) grid.scrollTop = 0;
    if (r.p?.slug === "portfolio-development" && history.state?.archive) {
      const visit = doc.querySelector("[data-development] .dev-caption a");
      const offset = history.state.archive.offset;
      const restore = () => {
        if (!visit?.isConnected) return;
        visit.scrollIntoView({ block: "start", behavior: "instant" });
        const scroller = document.body.scrollTop ? document.body : document.scrollingElement;
        scroller.scrollTop += visit.getBoundingClientRect().top - offset;
      };
      restore();
      requestAnimationFrame(restore);
    }
  }
  if (r.name === "splash" || r.name === "grid") {
    for (const video of warm) {
      const target = [...scr.querySelectorAll(".grid .chan video[data-loop-src]")].slice(0, 2)
        .find(placeholder => placeholder.dataset.loopSrc === video.dataset.loopSrc);
      if (target) target.replaceWith(video);
      else stopHero(video);
    }
    prepareChannelHeroes(scr);
  }
  if (r.name === "case") {
    if (!document.body.classList.contains("is-feature-morphing")) observeHeroes(doc);
  } else {
    observeHeroes(scr);
  }
  animateArrival(r, previous);
}

function trackPageView() {
  if (typeof window.gtag !== "function") return;
  const pagePath = `${location.pathname}${location.hash || "#/"}`;
  window.gtag("event", "page_view", {
    page_location: location.href,
    page_path: pagePath,
    page_title: document.title,
  });
}
const draw = () => {
  render(parse());
  trackPageView();
};

function go(hash) {
  if (location.hash !== hash) {
    quiet = true;
    location.hash = hash;
  }
  draw();
}

// Older browsers still get the same wipe from a console view. The outgoing
// layer is an inert still: never clone a running player or start a new request
// for a hero video just to display it for the duration of the wipe.
function consoleDeparture() {
  if (!document.body.matches(".v-menu, .v-grid, .v-splash")) return null;
  const tv = document.getElementById("tv");
  const replica = tv.cloneNode(true);
  const snapshots = [...replica.querySelectorAll("video")];
  tv.querySelectorAll("video").forEach((video, i) => {
    const clone = snapshots[i];
    const still = document.createElement("canvas");
    const poster = video.poster || video.dataset.heroPoster;
    const style = getComputedStyle(video);
    let image;
    if (video.readyState >= 2 && video.videoWidth) {
      still.width = Math.min(480, video.videoWidth);
      still.height = Math.round(video.videoHeight * still.width / video.videoWidth);
      try { still.getContext("2d").drawImage(video, 0, 0, still.width, still.height); image = still; } catch { /* Use its poster instead. */ }
    }
    if (!image && poster) {
      image = document.createElement("img");
      image.src = poster;
      image.alt = "";
    }
    if (!image) { clone.remove(); return; }
    image.className = video.className;
    Object.assign(image.style, { width: style.width, height: style.height, objectFit: style.objectFit,
      objectPosition: style.objectPosition, transform: style.transform, opacity: style.opacity });
    clone.replaceWith(image);
  });
  replica.removeAttribute("id");
  replica.querySelectorAll("[id]").forEach(node => {
    if (!(node instanceof SVGElement)) node.removeAttribute("id");
  });
  const cover = document.createElement("div");
  cover.className = `${document.body.className} home-departure`;
  cover.style.background = getComputedStyle(document.body).background;
  cover.setAttribute("aria-hidden", "true");
  cover.inert = true;
  cover.append(replica);
  document.body.append(cover);
  const grid = replica.querySelector(".grid");
  if (grid) grid.scrollTop = scr.querySelector(".grid")?.scrollTop || 0;
  return cover;
}

let homeWipe;
let channelStartWipe;
function startChannel(hash) {
  if (!navMotion.matches) { go(hash); return; }
  if (channelStartWipe) return;
  const cover = consoleDeparture();
  go(hash);
  if (!cover) return;
  cover.classList.add("channel-start-departure");
  channelStartWipe = cover;
  const exit = cover.animate([
    { opacity: 1, transform: "scale(1)", filter: "blur(0px)", offset: 0 },
    { opacity: .98, transform: "scale(1.012)", filter: "blur(0px)", offset: .27 },
    { opacity: 0, transform: "scale(1.16)", filter: "blur(11px)", offset: 1 },
  ], { duration: 650, easing: "cubic-bezier(.45,0,.65,1)", fill: "forwards" });
  const clean = () => { cover.remove(); channelStartWipe = null; };
  exit.finished.then(clean, clean);
}
function popHomeChannels() {
  if (lastView?.name !== "menu" || !navMotion.matches) return;
  const tiles = [...scr.querySelectorAll(".grid .chan")];
  const bounds = tiles.map(tile => tile.getBoundingClientRect());
  tiles.forEach((tile, i) => {
    const { top, left } = bounds[i];
    const delay = homeWipe ? 105 + 310 * top / innerHeight + 38 * left / innerWidth : i * 16;
    tile.animate([
      { opacity: 0, transform: "translateY(9px) scale(.87)", filter: "blur(6px)" },
      { filter: "blur(3px)", offset: .55 },
      { opacity: 1, transform: "translateY(0) scale(1.018)", filter: "blur(1px)", offset: .76 },
      { opacity: 1, transform: "translateY(0) scale(1)", filter: "blur(0px)" }
    ], { duration: 255, delay, easing: "cubic-bezier(.25,.52,.36,1)", fill: "backwards" });
  });
}
function goHome() {
  if (lastView?.name === "genre-playground") channelStartWipe?.remove();
  if (!navMotion.matches || lastView?.name === "menu") { go("#/"); return; }
  if (homeWipe) return;
  const splash = lastView?.name === "splash" && scr.querySelector(".splash");
  if (splash || document.body.classList.contains("v-grid")) {
    // Slide the already painted artwork, without capturing both screens or
    // freezing the Home button partway through its press animation.
    const layer = splash ? document.createElement("div") : consoleDeparture();
    if (splash) {
      layer.className = "home-departure v-splash";
      layer.inert = true;
      layer.style.background = getComputedStyle(document.body).background;
      const screen = document.createElement("div");
      screen.className = "screen";
      layer.append(screen);
      document.body.append(layer);
      screen.append(splash);
    }
    layer.style.willChange = "transform";
    homeWipe = layer;
    const finish = () => {
      layer.querySelectorAll("video").forEach(stopHero);
      layer.remove();
      homeWipe = null;
      if (lastView?.name === "menu" && window.Plaza?.enabled && !navigator.connection?.saveData)
        window.Plaza.previews().catch(() => {});
    };
    try {
      go("#/");
    } catch (error) {
      finish();
      throw error;
    }
    // Let the new grid paint once before starting the compositor clock.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (lastView?.name !== "menu") return finish();
      popHomeChannels();
      const slide = layer.animate([
        { transform: "translate3d(0,0,0)" },
        { transform: "translate3d(0,102%,0)" }
      ], { duration: 560, easing: "cubic-bezier(.34,.09,.38,1)", fill: "both" });
      slide.finished.then(finish, finish);
    }));
    return;
  }
  if (typeof document.startViewTransition === "function") {
    const root = document.documentElement;
    const from = location.hash;
    root.dataset.homeTransition = "";
    const transition = document.startViewTransition(() => {
      if (location.hash === from) go("#/");
    });
    homeWipe = transition;
    transition.ready.then(popHomeChannels, () => {});
    const clean = () => {
      delete root.dataset.homeTransition;
      homeWipe = null;
    };
    transition.finished.then(clean, clean);
  } else {
    go("#/");
  }
}

window.addEventListener("hashchange", () => {
  if (quiet) { quiet = false; return; }
  draw();
});

/* ---------------- interaction ---------------- */
document.addEventListener("click", (e) => {
  /* home, from anywhere */
  if (e.target.closest("[data-development-back]")) {
    SFX.back();
    history.back();
    return;
  }
  const home = e.target.closest("[data-home]");
  if (home) {
    e.preventDefault();
    if (busy) return;
    SFX.back();
    goHome();
    return;
  }
  /* a channel tile — zoom it open */
  const tile = e.target.closest(".chan[data-tile]");
  if (tile) {
    if (tile.target === "_blank") return;
    e.preventDefault();
    if (busy) return;
    warmProjectMedia(tile);
    const project = PROJECTS.find((p) => `p:${p.slug}` === tile.dataset.tile);
    if (project?.slug === "contact-me") {
      overlay("ov-contact", true);
      return;
    }
    if (project?.slug === "music-posters") {
      SFX.open();
      go(tile.getAttribute("href"));
      musicPostersReturnHome(100);
      return;
    }
    SFX.open();
    zoomIn(tile, () => go(tile.getAttribute("href")), project);
    return;
  }
  /* back out of a case study into its grid slot */
  const back = e.target.closest("[data-back]");
  if (back) {
    e.preventDefault();
    if (busy) return;
    SFX.back();
    const r = parse();
    if (r.name === "case") {
      closeProject(`[data-tile="p:${r.p.slug}"]`, () => go(back.getAttribute("href")));
    }
    else go(back.getAttribute("href"));
    return;
  }
  /* Start / arrows / prev-next: plain navigation */
  const a = e.target.closest("a[href^='#']");
  if (a?.closest(".case-pn") && a.getAttribute("href").endsWith("/music-posters")) {
    e.preventDefault();
    SFX.select();
    musicPostersReturnHome(300);
    return;
  }
  if (a) {
    SFX.select();
    if (a.matches("[data-start]") && lastView?.name === "splash") {
      startChannel(a.getAttribute("href"));
    } else go(a.getAttribute("href"));
    e.preventDefault();
  }
}, false);

/* click-to-load embeds */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-embed]");
  if (!b) return;
  SFX.select();
  const embed = b.parentElement;
  embed.classList.add("is-loading");
  embed.innerHTML = `<iframe src="${b.dataset.embed}" title="spotify player" loading="lazy"
    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
  const frame = embed.querySelector("iframe");
  frame.addEventListener("load", () => embed.classList.remove("is-loading"), { once: true });
  frame.addEventListener("error", () => embed.classList.remove("is-loading"), { once: true });
});

document.addEventListener("click", (event) => {
  const plazaButton = event.target.closest("[data-plaza-add], [data-plaza-browse], [data-plaza-back], [data-plaza-close], [data-plaza-card], [data-plaza-more]");
  if (plazaButton) {
    const dialog = doc.querySelector("[data-plaza-dialog]");
    const gallery = doc.querySelector("[data-plaza-gallery]");
    const shell = doc.querySelector(".peg-mii-loading-shell");
    if (plazaButton.hasAttribute("data-plaza-add")) {
      const source = getPegMiiCanvas();
      if (!source?.width || !source.height) {
        setPegMiiFinishStatus("Your character is still loading. Try again in a moment.", "error");
        return;
      }
      const preview = document.createElement("canvas");
      const scale = Math.min(1, 480 / Math.max(source.width, source.height));
      preview.width = Math.max(1, Math.round(source.width * scale));
      preview.height = Math.max(1, Math.round(source.height * scale));
      const context = preview.getContext("2d");
      const connected = window.Plaza?.enabled;
      if (connected) {
        context.fillStyle = "#e7eff2";
        context.fillRect(0, 0, preview.width, preview.height);
      }
      context.drawImage(source, 0, 0, preview.width, preview.height);
      let screenshot = preview.toDataURL(connected ? "image/jpeg" : "image/png", .86);
      if (connected && screenshot.length > 180000) screenshot = preview.toDataURL("image/jpeg", .7);
      dialog.querySelector("[data-plaza-image]").src = screenshot;
      dialog.querySelector("[data-plaza-form-status]").hidden = true;
      dialog.querySelector("[data-plaza-form]").hidden = false;
      dialog.showModal();
    } else if (plazaButton.hasAttribute("data-plaza-close")) {
      dialog.close();
    } else if (plazaButton.hasAttribute("data-plaza-more")) {
      void loadPlazaGallery(gallery, Number(plazaButton.dataset.plazaMore));
    } else if (plazaButton.hasAttribute("data-plaza-card")) {
      const detail = doc.querySelector("[data-plaza-detail]");
      const content = detail.querySelector("[data-plaza-detail-content]");
      const title = document.createElement("h2");
      title.id = "plaza-detail-title";
      title.textContent = plazaButton.textContent.trim();
      const note = document.createElement("p");
      note.textContent = plazaButton.dataset.plazaNote ??
        ["Just here to say hello!", "Out exploring.", "Hi, Plaza!", "Nice to meet you.", "See you around!", "Taking it easy."][Number(plazaButton.dataset.plazaCard)];
      content.replaceChildren(plazaButton.querySelector("svg, img").cloneNode(true), title);
      if (note.textContent) content.append(note);
      detail.showModal();
    } else {
      const browsing = plazaButton.hasAttribute("data-plaza-browse");
      const switcher = doc.querySelector("[data-plaza-switch]");
      if (plazaButton.closest("[data-plaza-switch]") && plazaButton.getAttribute("aria-pressed") === "true") return;
      SFX.select();
      if (dialog.open) dialog.close();
      gallery.hidden = !browsing;
      shell.hidden = browsing;
      document.body.classList.toggle("is-plaza-gallery", browsing);
      switcher.dataset.view = browsing ? "lineup" : "creator";
      switcher.querySelector("[data-plaza-back]").setAttribute("aria-pressed", String(!browsing));
      switcher.querySelector("[data-plaza-browse]").setAttribute("aria-pressed", String(browsing));
      if (browsing) void loadPlazaGallery(gallery);
      else if (!shell.querySelector("#peg-mii-root")) mountPegMii();
      window.scrollTo(0, 0);
      switcher.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    }
    return;
  }
  const saveButton = event.target.closest("[data-peg-mii-save]");
  if (saveButton) {
    savePegMii();
    return;
  }
  const downloadButton = event.target.closest("[data-peg-mii-download]");
  if (downloadButton) void downloadPegMiiJpeg();
});

/* cursor ticks */
document.addEventListener("pointerenter", (e) => {
  const projectTile = e.target instanceof Element ? e.target.closest(".chan[data-tile^='p:']") : null;
  if (projectTile) warmProjectMedia(projectTile);
  if (e.target instanceof Element && e.target.matches(".chan[data-tile], .orb, .sd, .theme-toggle, .btn, .feature-icon-btn, .arw, .tag")) SFX.hover();
}, true);

/* ---------------- the clock ---------------- */
const SEG = { a: [20, 6, 60, 16], b: [78, 20, 16, 60], c: [78, 96, 16, 60], d: [20, 158, 60, 16], e: [6, 96, 16, 60], f: [6, 20, 16, 60], g: [20, 82, 60, 16] };
const DIGIT = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg" };
const digit = (ch) => `<svg class="dg" viewBox="0 0 100 180" aria-hidden="true">${
  [...(DIGIT[ch] || "")].map((s) => { const [x, y, w, h] = SEG[s]; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}"/>`; }).join("")
}</svg>`;
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const tEl = document.getElementById("clock-time");
const starHunt = document.getElementById("star-hunt");
const starEffect = starHunt.querySelector(".star-hunt-grain");
starHunt.querySelector(".star-hunt-dust").innerHTML = Array.from({length: 44}, (_, i) =>
  `<i style="--angle:${i * 137.508}deg;--journey:${11 + i % 27}vmin;--lag:${-(i % 19) * .12}s;--grain:${2 + i % 3}px"></i>`).join("");
let starEffectRun = 0;
let starExitTimer = 0;
let disposeStarEffect;
const starStage = starEffect.parentElement;
let starTouch = null;
function resetStarTouch() {
  starTouch = null;
  starStage.classList.remove("is-touching");
  for (const grain of starStage.querySelectorAll(".star-hunt-dust i[style*='--dust-push']")) {
    grain.style.removeProperty("--dust-push-x");
    grain.style.removeProperty("--dust-push-y");
  }
}
starStage.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "touch" || !event.isPrimary) return;
  starTouch = event.pointerId;
  starStage.classList.add("is-touching");
});
starStage.addEventListener("pointermove", (event) => {
  if (starStage.classList.contains("is-retiring") || starEffect.hasAttribute("data-grain-active") ||
      (event.pointerType === "touch" && event.pointerId !== starTouch)) return;
  const reach = Math.min(innerWidth, innerHeight) * .12;
  const offsets = [...starStage.querySelectorAll(".star-hunt-dust i")].map(grain => {
    const rect = grain.getBoundingClientRect();
    const dx = rect.left + rect.width / 2 - event.clientX;
    const dy = rect.top + rect.height / 2 - event.clientY;
    const distance = Math.hypot(dx, dy);
    const push = Math.max(0, 1 - distance / reach);
    return [grain, dx * push, dy * push];
  });
  for (const [grain, x, y] of offsets) {
    grain.style.setProperty("--dust-push-x", `${x}px`);
    grain.style.setProperty("--dust-push-y", `${y}px`);
  }
});
starStage.addEventListener("pointerleave", () => { if (starTouch === null) resetStarTouch(); });
for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) {
  starStage.addEventListener(event, (signal) => { if (signal.pointerId === starTouch) resetStarTouch(); });
}
function finishStarExit() {
  clearTimeout(starExitTimer);
  starEffectRun++;
  resetStarTouch();
  disposeStarEffect?.();
  disposeStarEffect = undefined;
  if (starStage.classList.contains("is-retiring")) {
    starStage.classList.remove("is-retiring");
    starHunt.prepend(starStage);
  }
  starHunt.classList.remove("is-retiring");
  starHunt.inert = false;
}
starHunt.addEventListener("close", () => {
  if (!starHunt.open && !starStage.classList.contains("is-retiring")) finishStarExit();
});
starStage.addEventListener("animationend", event => {
  if (event.target === starStage && event.animationName === "star-particle-fade") finishStarExit();
});
function dismissStarHunt() {
  if (!starHunt.open) return;
  if (!navMotion.matches) { starHunt.close(); return; }
  starStage.classList.add("is-retiring");
  resetStarTouch();
  document.body.append(starStage);
  starHunt.close();
  starHunt.inert = true;
  starHunt.classList.add("is-retiring");
  starExitTimer = window.setTimeout(finishStarExit, 1250);
}
starHunt.addEventListener("cancel", (event) => { event.preventDefault(); dismissStarHunt(); });
starHunt.addEventListener("click", (event) => {
  if (event.target === starHunt) dismissStarHunt();
});
starHunt.querySelector(".star-hunt-dismiss button").addEventListener("click", (event) => {
  event.preventDefault();
  dismissStarHunt();
});
async function startStarEffect(fresh) {
  if (!navMotion.matches) return;
  const run = ++starEffectRun;
  try {
    const { mountGrainMass } = await import("../assets/grain-mass/bundle.js?v=8");
    if (starHunt.open && run === starEffectRun && navMotion.matches) {
      disposeStarEffect?.();
      disposeStarEffect = mountGrainMass(starEffect, fresh);
    }
  } catch {
    // The lightweight CSS particles remain usable if the module cannot load.
  }
}
const starProgress = new Set();
const STAR_TOTAL = 3;
function revealStar(id, showProgress = false) {
  const fresh = !starProgress.has(id);
  if (!fresh && !showProgress) return;
  if (starStage.classList.contains("is-retiring")) finishStarExit();
  starProgress.add(id);
  const complete = starProgress.size >= STAR_TOTAL;
  starHunt.querySelector("h2").textContent = complete ? "All stars found! Passcode coming soon." : "Get all stars for the passcode";
  const stars = starHunt.querySelector(".star-hunt-stars");
  stars.setAttribute("aria-label", `${Math.min(starProgress.size, STAR_TOTAL)} of ${STAR_TOTAL} stars collected`);
  stars.innerHTML = Array.from({length: STAR_TOTAL}, (_, i) => {
    const earned = fresh && i === starProgress.size - 1;
    const sparks = earned ? Array.from({length: 12}, (_, n) =>
      `<i style="--angle:${n * 30}deg;--spark-delay:${n % 4 * 28}ms"></i>`).join("") : "";
    return `<span class="star-hunt-star${i < starProgress.size ? " is-found" : ""}${earned ? " is-new" : ""}"><svg viewBox="0 0 44 44"><path d="m22 3 5.8 12.1L41 17l-9.5 9.5L33.8 40 22 33.6 10.2 40l2.3-13.5L3 17l13.2-1.9z"/></svg>${sparks}</span>`;
  }).join("");
  starHunt.classList.toggle("is-complete", complete);
  starHunt.classList.toggle("is-discovery", fresh);
  if (!starHunt.open) {
    disposeStarEffect?.();
    disposeStarEffect = undefined;
    starHunt.showModal();
  }
  void startStarEffect(fresh);
  if (fresh) SFX.firework();
}
tEl.addEventListener("click", () => {
  if (document.body.classList.contains("v-menu")) revealStar("clock", true);
});
window.addEventListener("message", (event) => {
  const radio = doc.querySelector(".genre-radio-frame");
  if (event.origin === location.origin && event.source === radio?.contentWindow &&
      document.body.classList.contains("v-genre-radio") && event.data === "ct-star-radio-999") {
    revealStar("radio-999");
  }
});
const dEl = document.getElementById("clock-date");

function tick() {
  const d = new Date();
  let h = d.getHours();
  const ap = h < 12 ? "AM" : "PM";
  h = h % 12 || 12;
  const mm = String(d.getMinutes()).padStart(2, "0");
  const colon = `<svg class="cln ${d.getSeconds() % 2 ? "off" : ""}" viewBox="0 0 20 180" aria-hidden="true">
                   <rect x="2" y="50" width="16" height="16" rx="8"/><rect x="2" y="112" width="16" height="16" rx="8"/>
                 </svg>`;
  tEl.innerHTML = String(h).split("").map(digit).join("") + colon + mm.split("").map(digit).join("") +
                  `<span class="clock-ap">${ap}</span>`;
  dEl.textContent = `${DAYS[d.getDay()]} ${d.getMonth() + 1}/${d.getDate()}`;
}
tick();
setInterval(tick, 1000);

/* ---------------- overlays ---------------- */
function overlay(id, open) {
  const el = document.getElementById(id);
  if (el.classList.contains("open") === open) return;
  el.classList.toggle("open", open);
  el.setAttribute("aria-hidden", String(!open));
  if (!open && id === "ov-player") {
    document.querySelector(".player-frame-wrap").classList.remove("is-loading");
    setTimeout(() => { document.getElementById("player-frame").src = ""; }, 260);
  }
  if (open) SFX.pop(); else SFX.back();
}

function youtubeEmbed(url) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    const id = host === "youtu.be"
      ? parsed.pathname.slice(1)
      : parsed.searchParams.get("v") || (parsed.pathname.startsWith("/embed/") || parsed.pathname.startsWith("/shorts/") ? parsed.pathname.split("/")[2] : "");
    const origin = /^https?:$/.test(window.location.protocol) ? `&origin=${encodeURIComponent(window.location.origin)}` : "";
    return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=0&rel=0${origin}` : url;
  } catch (e) {
    return url;
  }
}

function openVideoPlayer(p) {
  const source = p.videoUrl || p.youtube || (p.links || []).find((link) => /youtube\.com|youtu\.be/.test(link.url))?.url;
  if (!source) return;
  const frame = document.getElementById("player-frame");
  const playerWrap = document.querySelector(".player-frame-wrap");
  playerWrap.classList.add("is-loading");
  frame.addEventListener("load", () => playerWrap.classList.remove("is-loading"), { once: true });
  frame.addEventListener("error", () => playerWrap.classList.remove("is-loading"), { once: true });
  frame.src = youtubeEmbed(source);
  overlay("ov-player", true);
}

let imageGallery = [];
let imageGalleryIndex = 0;
let imageGalleryAlt = "Artwork preview";

function paintImageGallery() {
  const preview = document.getElementById("image-preview");
  const total = imageGallery.length;
  const active = imageGallery[imageGalleryIndex] || { src: "", context: "" };
  preview.src = active.src;
  renderArchiveClock(preview.parentElement, active.src);
  preview.alt = total > 1 ? `${imageGalleryAlt} — image ${imageGalleryIndex + 1} of ${total}` : imageGalleryAlt;
  document.getElementById("image-count").textContent = total > 1 ? `${imageGalleryIndex + 1} / ${total}` : "";
  const context = document.getElementById("image-context");
  const contextCopy = document.getElementById("image-context-copy");
  context.hidden = !active.context;
  contextCopy.textContent = active.context || "";
  document.querySelectorAll("[data-image-prev], [data-image-next]").forEach((button) => { button.hidden = total < 2; });
}

function openImageGallery(images, index, alt) {
  imageGallery = images.map((item) => typeof item === "string" ? { src: item, context: "" } : { src: item?.src || item?.path || "", context: item?.context || item?.caption || item?.text || "" }).filter((item) => item.src);
  imageGalleryIndex = Math.max(0, Math.min(Number.isFinite(index) ? index : 0, imageGallery.length - 1));
  imageGalleryAlt = alt;
  paintImageGallery();
  overlay("ov-image", true);
}

function cycleGallery(step) {
  if (imageGallery.length < 2) return;
  imageGalleryIndex = (imageGalleryIndex + step + imageGallery.length) % imageGallery.length;
  paintImageGallery();
}

document.getElementById("orb-about").addEventListener("click", () => overlay("ov-about", true));
document.getElementById("orb-mail").addEventListener("click", () => overlay("ov-contact", true));
document.querySelectorAll(".ov").forEach((ov) => {
  ov.addEventListener("click", (e) => { if (e.target === ov || e.target.closest("[data-close]")) overlay(ov.id, false); });
});
document.addEventListener("click", (e) => {
  const watch = e.target.closest("[data-watch]");
  if (watch) {
    const project = PROJECTS.find((p) => p.slug === watch.dataset.watch);
    if (project) openVideoPlayer(project);
    return;
  }
  const image = e.target.closest("[data-image-preview]");
  if (image) {
    let images = [image.dataset.imagePreview];
    try { images = JSON.parse(decodeURIComponent(image.dataset.gallery || "")); } catch { /* A single image still opens. */ }
    openImageGallery(images, Number(image.dataset.galleryIndex || 0), image.dataset.imageAlt || "Artwork preview");
    return;
  }
  if (e.target.closest("[data-image-prev]")) cycleGallery(-1);
  if (e.target.closest("[data-image-next]")) cycleGallery(1);
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.querySelectorAll(".ov.open").forEach((ov) => overlay(ov.id, false));
  if (document.getElementById("ov-image").classList.contains("open") && e.key === "ArrowLeft") cycleGallery(-1);
  if (document.getElementById("ov-image").classList.contains("open") && e.key === "ArrowRight") cycleGallery(1);
});

document.getElementById("about-body").innerHTML = `
  <section class="ab-mini">
    <figure class="ab-portrait"><img src="${ABOUT.portrait}" alt="Cristian Tassone"></figure>
    <div class="ab-copy">
      <p class="ab-lead">${esc(ABOUT.lead)}</p>
      ${ABOUT.body.map((t) => `<p class="ab-p">${esc(t)}</p>`).join("")}
    </div>
    <div class="ab-more-wrap"><button class="btn btn--sm ab-more" type="button" data-about-more>Learn more</button></div>
  </section>`;

document.addEventListener("click", (event) => {
  if (!event.target.closest("[data-about-more]")) return;
  overlay("ov-about", false);
  go("#/about/start");
});

const SOCIAL_ICONS = {
  instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.15"/><circle cx="17.6" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>`,
  spotify: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M7.2 9.5c3.7-1.1 7.7-.65 10.1.75M7.8 12.5c3-.8 6.4-.42 8.7.65M8.5 15.25c2.2-.5 4.7-.22 6.45.55"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12c0 3.1-.35 5.1-.86 6.25a2.8 2.8 0 0 1-1.55 1.55C17.4 20.3 15.2 20.5 12 20.5s-5.4-.2-6.59-.7a2.8 2.8 0 0 1-1.55-1.55C3.35 17.1 3 15.1 3 12s.35-5.1.86-6.25A2.8 2.8 0 0 1 5.41 4.2C6.6 3.7 8.8 3.5 12 3.5s5.4.2 6.59.7a2.8 2.8 0 0 1 1.55 1.55C20.65 6.9 21 8.9 21 12Z"/><path d="m10 8.9 5.1 3.1-5.1 3.1z" fill="currentColor" stroke="none"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.25" y="3.25" width="17.5" height="17.5" rx="2.2"/><path d="M8 10.3v5.7M8 7.8v.05M11.2 16v-3.2c0-1.55.82-2.5 2.12-2.5 1.3 0 2.08.95 2.08 2.5V16M11.2 12.75c.4-1.55 1.18-2.45 2.45-2.45"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M13.75 20.75v-7h2.35l.35-2.72h-2.7V9.3c0-.8.22-1.33 1.37-1.33h1.47V5.54c-.25-.03-1.1-.1-2.1-.1-2.07 0-3.5 1.26-3.5 3.59v2H8.65v2.72h2.34v7"/></svg>`,
};
const iconForSocial = (label) => SOCIAL_ICONS[label.includes("spotify") ? "spotify" : label.includes("youtube") ? "youtube" : label.includes("linkedin") ? "linkedin" : label.includes("facebook") ? "facebook" : "instagram"];
document.getElementById("contact-body").innerHTML = `
  <p class="contact-intro">Open to creative work, sport-media opportunities and collaborations.</p>
  <div class="contact-email">
    <a class="contact-email-link" href="mailto:${SITE.email}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3.5 6 8.5 6.6L20.5 6"/></svg><span>${SITE.email}</span></a>
    <button class="contact-copy" type="button" data-copy-email="${SITE.email}" aria-label="Copy email address">Copy</button>
  </div>
  <p class="contact-social-label">Find me elsewhere</p>
  <div class="contact-socials">${SITE.socials.map((s) => `<a class="contact-social${s.label.includes("music") ? " contact-social--music" : ""}" href="${s.url}" target="_blank" rel="noopener" aria-label="${esc(s.label)}" title="${esc(s.label)}">${iconForSocial(s.label)}${s.label.includes("music") ? '<i class="contact-social-music-note" aria-hidden="true">♪</i>' : ""}<span>${esc(s.label)}</span></a>`).join("")}</div>`;

document.addEventListener("click", async (event) => {
  const copyButton = event.target.closest("[data-copy-email]");
  if (!copyButton) return;
  const address = copyButton.dataset.copyEmail;
  try {
    await navigator.clipboard.writeText(address);
    copyButton.textContent = "Copied";
    SFX.select();
    window.setTimeout(() => { copyButton.textContent = "Copy"; }, 1600);
  } catch (_) {
    copyButton.textContent = "Copy failed";
  }
});

/* sound switch */
const sd = document.getElementById("btn-sound");
const paintSd = () => { sd.classList.toggle("is-muted", SFX.muted); sd.title = SFX.muted ? "sound off" : "sound on"; };
sd.addEventListener("click", () => { SFX.toggle(); paintSd(); });
paintSd();

const themeMeta = document.querySelector('meta[name="theme-color"]');
const themeButtons = () => [...document.querySelectorAll("[data-theme-toggle]")];
function paintTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeButtons().forEach((button) => {
    button.classList.toggle("is-dark", dark);
    button.setAttribute("aria-label", dark ? "enable light mode" : "enable dark mode");
    button.title = dark ? "light mode" : "dark mode";
  });
  if (themeMeta) themeMeta.content = dark ? "#151c21" : "#e2e3e5";
  if (pegMiiHost) pegMiiHost.dataset.theme = dark ? "dark" : "light";
}
let themeEclipse;
document.addEventListener("click", (event) => {
  const themeButton = event.target.closest("[data-theme-toggle]");
  if (!themeButton || themeEclipse || homeWipe) return;
  const root = document.documentElement;
  const dark = root.dataset.theme !== "dark";
  const applyTheme = () => {
    root.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("ct-theme", root.dataset.theme); } catch (_) {}
    paintTheme();
  };
  SFX.select();
  if (!navMotion.matches || !document.startViewTransition || !CSS.supports("clip-path", "circle(1px at 1px 1px)")) {
    applyTheme();
    return;
  }
  const rect = themeButton.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
  root.style.setProperty("--eclipse-center", `${x}px ${y}px`);
  root.style.setProperty("--eclipse-x", `${x}px`);
  root.style.setProperty("--eclipse-y", `${y}px`);
  root.style.setProperty("--eclipse-radius", `${radius}px`);
  root.dataset.themeEclipse = "";
  const transition = document.startViewTransition(applyTheme);
  themeEclipse = transition;
  transition.ready.catch(() => {});
  const finish = () => {
    delete root.dataset.themeEclipse;
    root.style.removeProperty("--eclipse-center");
    root.style.removeProperty("--eclipse-x");
    root.style.removeProperty("--eclipse-y");
    root.style.removeProperty("--eclipse-radius");
    themeEclipse = undefined;
  };
  transition.finished.then(finish, finish);
});
paintTheme();

/* ---------------- go ---------------- */
draw();
PortfolioMedia.hydrate(PROJECTS).then((media) => {
  if (!media.size) return;
  PROJECTS.forEach((project) => {
    if (media.has(project.tileMedia)) project.tileMedia = media.get(project.tileMedia);
    if (media.has(project.cover)) project.cover = media.get(project.cover);
  });
  draw();
}).catch(() => {});
