/* ============================================================
   APP — router, views, channel-zoom transition.
   Menu → channel splash → project grid → case study.
   ("start" is a reserved second path segment — see README.)
   ============================================================ */

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const scr = document.getElementById("scr");
const doc = document.getElementById("doc");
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
function heroMarkup(source, { alt = "", eager = false } = {}) {
  const loop = loopFor(source);
  if (!loop?.poster) return `<img src="${esc(loop?.src || deliveryMedia(source))}" alt="${esc(alt)}" draggable="false"${eager ? "" : ' loading="lazy"'}>`;
  const label = alt ? `role="img" aria-label="${esc(alt)}"` : 'aria-hidden="true"';
  return `<video class="hero-loop" data-loop-src="${esc(loop.src)}" poster="${esc(loop.poster)}" ${label} autoplay muted loop playsinline preload="none" draggable="false"></video>`;
}
function playHero(video) {
  video.muted = true;
  if (!video.hasAttribute("src")) video.src = video.dataset.loopSrc;
  video.play()?.catch(() => {}); // The poster stays visible when autoplay is denied.
}
const heroVisibility = typeof IntersectionObserver === "function" ? new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (!target.isConnected) heroVisibility.unobserve(target);
    else if (isIntersecting && !target.closest(".is-morph-target")) playHero(target);
    else if (!target.closest(".zoomer")) target.pause();
  }
}) : null;
function observeHeroes(container) {
  container.querySelectorAll("video[data-loop-src]").forEach((video) => {
    if (heroVisibility) heroVisibility.observe(video);
    else playHero(video);
  });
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
  link.download = `${(name || "peg-mii").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "peg-mii"}.jpg`;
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
    shadow.innerHTML = `<link rel="stylesheet" href="assets/mii-creator/dist/main.css?t=140"><link rel="stylesheet" href="assets/mii-creator/portfolio.css?v=20261206-pegmii-finish"><div class="peg-mii-native-mount"></div>`;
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
    pegMiiModule = import("/assets/mii-creator/dist/main.js?peg-mii-native=11")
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
    ? `<span class="face-icon face-icon--gameface"><img src="assets/gameface-mark.png?v=1" alt="" draggable="false"></span>`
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
              ${heroMarkup(p.tileMedia || p.cover)}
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
function matchHeroFraming(zoomer, media) {
  if (!media) return;
  const style = getComputedStyle(media);
  zoomer.style.setProperty("--morph-fit", style.objectFit);
  zoomer.style.setProperty("--morph-position", style.objectPosition);
  zoomer.style.setProperty("--morph-scale", style.transform);
}
function morphingClone(tile, html) {
  const z = clone("");
  const media = tile.querySelector(".face--photo :is(img, video)");
  if (media) {
    matchHeroFraming(z, media);
    z.classList.add("zoomer--media");
    z.appendChild(media);
    z.movingMedia = media;
  } else {
    z.innerHTML = html;
  }
  return z;
}
/* Tile grows to fill the screen, or morphs directly into a matching feature banner. */
function zoomIn(tile, html, go, targetSelector = "") {
  if (REDUCED || busy) { go(); return; }
  busy = true;
  setBusyCursor(true);
  const z = targetSelector ? morphingClone(tile, html) : clone(html);
  Object.assign(z.style, asRect(tile.getBoundingClientRect()));
  if (z.movingMedia) z.style.borderRadius = getComputedStyle(tile).borderRadius;

  if (targetSelector) {
    document.body.classList.add("is-feature-morphing");
    go();
    setBusyCursor(true);
    const target = document.querySelector(targetSelector);
    z.getBoundingClientRect();
    z.classList.add("fly");
    if (target) {
      Object.assign(z.style, asRect(target.getBoundingClientRect()));
      z.style.borderRadius = getComputedStyle(target).borderRadius;
      matchHeroFraming(z, target.querySelector("img, video"));
    }
    setTimeout(() => {
      const bannerImage = target?.querySelector("img, video");
      if (z.movingMedia && bannerImage) {
        for (const attribute of ["alt", "role", "aria-label", "aria-hidden"]) {
          if (bannerImage.hasAttribute(attribute)) z.movingMedia.setAttribute(attribute, bannerImage.getAttribute(attribute));
          else z.movingMedia.removeAttribute(attribute);
        }
        bannerImage.replaceWith(z.movingMedia);
      }
      if (target) observeHeroes(target);
      z.remove();
      document.body.classList.replace("is-feature-morphing", "is-feature-morph-complete");
      setTimeout(() => document.body.classList.remove("is-feature-morph-complete"), 850);
      busy = false;
      setBusyCursor(false);
    }, 620);
    return;
  }

  z.getBoundingClientRect();
  z.classList.add("fly");
  Object.assign(z.style, { left: "0px", top: "0px", width: "100vw", height: "100vh", borderRadius: "0px" });
  setTimeout(go, 430);
  setTimeout(() => z.classList.add("gone"), 640);
  setTimeout(() => { z.remove(); busy = false; setBusyCursor(false); }, 1040);
}

/* Music Posters is an intentional fake-out: it opens like any other project,
   flashes a faulty preview, and then drops the visitor back at the Wii menu. */
let musicPostersGlitchTimer = 0;
function openMusicPostersGlitch(tile) {
  const hash = tile.getAttribute("href");
  clearTimeout(musicPostersGlitchTimer);
  zoomIn(tile, tile.querySelector(".face").outerHTML, () => {
    go(hash);
    document.body.classList.add("is-music-posters-glitch");
    window.setTimeout(() => document.body.classList.add("is-music-posters-pop"), REDUCED ? 40 : 670);
    musicPostersGlitchTimer = window.setTimeout(() => {
      if (location.hash !== hash) return;
      document.body.classList.remove("is-music-posters-glitch", "is-music-posters-pop");
      go("#/");
    }, REDUCED ? 460 : 1280);
  }, ".feature-banner");
}
/* and back down into whichever tile it came from */
function zoomOut(html, selector, go, sourceSelector = "") {
  if (REDUCED || busy) { go(); return; }
  busy = true;
  if (sourceSelector) {
    const source = document.querySelector(sourceSelector);
    const sourceMedia = source?.querySelector("img, video");
    const z = clone("");
    if (sourceMedia) {
      matchHeroFraming(z, sourceMedia);
      z.classList.add("zoomer--media", "zoomer--reverse");
      z.style.borderRadius = getComputedStyle(source).borderRadius;
      z.appendChild(sourceMedia);
      z.movingMedia = sourceMedia;
    } else {
      z.innerHTML = html;
    }
    Object.assign(z.style, asRect(source.getBoundingClientRect()));
    document.body.classList.add("is-feature-reversing");
    go();
    setBusyCursor(true);
    const tile = scr.querySelector(selector);
    tile?.classList.add("is-morph-target");
    z.getBoundingClientRect();
    z.classList.add("fly");
    if (tile) {
      Object.assign(z.style, asRect(tile.getBoundingClientRect()));
      z.style.borderRadius = getComputedStyle(tile).borderRadius;
      matchHeroFraming(z, tile.querySelector(".face--photo :is(img, video)"));
    }
    setTimeout(() => {
      const tileImage = tile?.querySelector(".face--photo :is(img, video)");
      if (z.movingMedia && tileImage) {
        if (z.movingMedia.matches("video")) {
          heroVisibility?.unobserve(tileImage);
          z.movingMedia.removeAttribute("role");
          z.movingMedia.removeAttribute("aria-label");
          z.movingMedia.setAttribute("aria-hidden", "true");
        } else {
          z.movingMedia.alt = "";
        }
        tileImage.replaceWith(z.movingMedia);
      }
      z.remove();
      tile?.classList.remove("is-morph-target");
      if (tile) observeHeroes(tile);
      document.body.classList.remove("is-feature-reversing");
      busy = false;
      setBusyCursor(false);
    }, 620);
    return;
  }
  const z = clone(html);
  Object.assign(z.style, { left: "0px", top: "0px", width: "100vw", height: "100vh", borderRadius: "0px" });
  go();
  setBusyCursor(true);
  const tile = scr.querySelector(selector);
  z.getBoundingClientRect();
  z.classList.add("fly");
  if (tile) {
    Object.assign(z.style, asRect(tile.getBoundingClientRect()));
    z.style.borderRadius = "1.56vw";
  }
  setTimeout(() => z.classList.add("gone"), 520);
  setTimeout(() => { z.remove(); busy = false; setBusyCursor(false); }, 950);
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
  ["brady-series"].map((slug) => PROJECTS.find((project) => project.slug === slug)).filter(Boolean).forEach((featured) => {
    tiles.push(`<a class="chan chan--featured" href="#/${featured.category}/${featured.slug}" data-tile="p:${featured.slug}" aria-label="Featured project: ${esc(featured.title)}">${projFace(featured)}<span class="featured-badge">Featured</span></a>`);
  });
  scr.innerHTML = `<div class="grid">${pad(tiles)}</div>`;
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
    const cells = [...banner.querySelectorAll(".bn[data-cover]")];
    if (cells.length) {
      const cell = cells[Math.floor(Math.random() * cells.length)];
      const choices = covers.filter((cover) => cover !== cell.dataset.cover);
      const next = choices[Math.floor(Math.random() * choices.length)];
      const loop = loopFor(next);
      const preview = new Image();
      preview.src = loop?.poster || loop?.src || deliveryMedia(next);
      try {
        await preview.decode();
        if (!isCurrent()) return;
        cell.classList.add("is-swapping");
        window.setTimeout(() => {
          if (!isCurrent()) return;
          if (cell.firstElementChild?.matches("video")) heroVisibility?.unobserve(cell.firstElementChild);
          cell.innerHTML = heroMarkup(next, { eager: true });
          cell.dataset.cover = next;
          observeHeroes(cell);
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
  const i = CATEGORY_ORDER.indexOf(id);
  const prev = CATEGORY_ORDER[(i + CATEGORY_ORDER.length - 1) % CATEGORY_ORDER.length];
  const next = CATEGORY_ORDER[(i + 1) % CATEGORY_ORDER.length];

  /* the banner mirrors the Mii crowd — covers where they exist, name plates where they don't */
  let cells = list.map((p) => p.cover
    ? `<span class="bn" data-cover="${esc(p.cover)}">${heroMarkup(p.cover)}</span>`
    : `<span class="bn bn--txt">${esc(p.title)}</span>`);
  while (cells.length && cells.length < 7) cells = cells.concat(cells);   // fill the strip
  cells = cells.slice(0, 9);

  scr.innerHTML = `
    <div class="splash" style="--acc:${c.accent};--g1:${c.g1};--g2:${c.g2}">
      <h1 class="splash-title">${standaloneTitle ? c.label : `The ${c.label} Channel`}</h1>
      <div class="splash-banner">${cells.join("")}</div>
      <div class="splash-btns">
        <button class="btn" type="button" data-home>Home</button>
        <a class="btn" href="#/${id}/start" data-start>Start</a>
      </div>
      <a class="arw arw--l" href="#/${prev}" aria-label="${CATEGORIES[prev].label} Channel">${ARROW}</a>
      <a class="arw arw--r" href="#/${next}" aria-label="${CATEGORIES[next].label} Channel">${ARROW}</a>
    </div>`;
  scheduleSplashSwap(list);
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
function viewGenrePlayground(mode) {
  clearProjectQuickNav();
  document.title = "Genre Playground — Cristian Tassone";
  document.body.className = mode === "version-1" ? "v-case v-genre-playground"
    : mode === "version-2" ? "v-case v-genre-bookshelf"
    : mode === "version-3" ? "v-case v-genre-paper"
    : mode === "version-4" ? "v-case v-genre-radio" : "v-case";
  setDockHomeControl();
  doc.innerHTML = `
    <article class="case${mode === "version-2" ? " case--bookshelf" : mode === "version-3" || mode === "version-4" ? " case--paper" : ""}">
      <nav class="feature-nav" aria-label="Genre Playground navigation">
        <a class="feature-icon-btn" href="#/genre-playground" aria-label="Back to Genre Playground">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 4 6.5 12l8 8M7.5 12h10"/></svg>
        </a>
        <div class="feature-nav-actions">
          <button class="feature-icon-btn feature-theme-btn" type="button" data-theme-toggle aria-label="enable dark mode">${THEME_ICON}</button>
          <button class="feature-icon-btn" type="button" data-home aria-label="Home">${HOME_ICON}</button>
        </div>
      </nav>
      ${mode === "version-1"
        ? '<div class="corolla-stage" role="img" aria-label="Corolla Gleam, an animated ring of iridescent glass"></div>'
        : mode === "version-4" ? '<iframe class="genre-radio-frame" src="assets/genre-radio/radio.html?v=15" title="Pocket Radio station player"></iframe>'
        : mode === "version-3" ? '<div class="paper-stage"></div>' : '<div class="bookshelf-stage"></div>'}
    </article>`;
  if (mode === "version-4") {
    const frame = doc.querySelector(".genre-radio-frame");
    const syncTheme = () => {
      if (frame.contentDocument) frame.contentDocument.documentElement.dataset.theme =
        document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    };
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    frame.addEventListener("load", syncTheme);
    disposeGenrePlayground = () => {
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

function viewMiiCreator() {
  clearProjectQuickNav();
  document.title = "The Plaza — Cristian Tassone";
  document.body.className = "v-case v-mii-creator";
  setDockHomeControl();
  const saved = readPegMiiSave();
  doc.innerHTML = `
    <article class="case case--feature case--peg-mii" style="--acc:${CATEGORIES.wave.accent};--g1:${CATEGORIES.wave.g1};--g2:${CATEGORIES.wave.g2}">
      <nav class="feature-nav" aria-label="The Plaza navigation">
        <a class="feature-icon-btn" href="#/wave" aria-label="Back to The Plaza">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 4 6.5 12l8 8M7.5 12h10"/></svg>
        </a>
        <div class="feature-nav-actions">
          <button class="feature-icon-btn feature-theme-btn" type="button" data-theme-toggle aria-label="enable dark mode">${THEME_ICON}</button>
          <button class="feature-icon-btn" type="button" data-home aria-label="Home">${HOME_ICON}</button>
        </div>
      </nav>
      <div class="peg-mii-loading-shell">
        <section class="peg-mii-workspace" aria-label="Character creator"></section>
        <section class="peg-mii-finish" aria-labelledby="peg-mii-finish-title">
          <div class="peg-mii-finish-copy">
            <h1 id="peg-mii-finish-title">Step into the Plaza.</h1>
            <p>Make a character, give them a name and message, then get them ready for the Plaza.</p>
            <p class="peg-mii-finish-note">Leave the name blank to stay anonymous.</p>
          </div>
          <div class="peg-mii-finish-controls">
            <label class="peg-mii-field">Name your character <span>optional</span>
              <input data-peg-mii-name type="text" maxlength="32" autocomplete="off" placeholder="Anonymous" value="${esc(saved?.name || "")}">
            </label>
            <label class="peg-mii-field">Speech bubble <span>optional</span>
              <input data-peg-mii-speech type="text" maxlength="110" autocomplete="off" placeholder="Say something memorable" value="${esc(saved?.message || "")}">
            </label>
            <div class="peg-mii-finish-actions">
              <button class="peg-mii-action" type="button" data-peg-mii-save>Save character</button>
              <button class="peg-mii-action peg-mii-action--primary" type="button" data-peg-mii-download>Download JPEG</button>
            </div>
            <p class="peg-mii-finish-status" data-peg-mii-status aria-live="polite"></p>
          </div>
        </section>
        <div class="peg-mii-skeleton" aria-hidden="true">
          <div class="peg-mii-skeleton-creator"><span></span><i></i><i></i></div>
          <div class="peg-mii-skeleton-panel"><span></span><i></i><i></i><b></b><b></b></div>
        </div>
      </div>
    </article>`;
  scr.innerHTML = "";
  mountPegMii();
  window.scrollTo(0, 0);
  paintTheme();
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
  if (seg === "start") return { name: cat === "wave" ? "mii" : "grid", cat };
  // Slugs are the canonical project identity. Keeping the category check as
  // a fallback guard made browser-created projects open their channel when
  // metadata came from a different admin version.
  const p = PROJECTS.find((x) => x.slug === seg);
  return p ? { name: "case", p, cat } : { name: "splash", cat };
}

function render(r) {
  disposeGenrePlayground?.();
  disposeGenrePlayground = null;
  window.clearTimeout(splashSwapTimer);
  heroVisibility?.disconnect();
  for (const container of [scr, doc]) container.querySelectorAll(".hero-loop").forEach((video) => video.pause());
  if (r.name === "case") viewCase(r.p, r.cat);
  else if (r.name === "mii") viewMiiCreator();
  else if (r.name === "genre-playground") viewGenrePlayground(r.mode);
  else if (r.name === "grid") viewGrid(r.cat);
  else if (r.name === "splash") viewSplash(r.cat);
  else viewMenu();
  if (r.name === "case") {
    if (!document.body.classList.contains("is-feature-morphing")) observeHeroes(doc);
  } else {
    observeHeroes(scr);
  }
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
  quiet = true;
  location.hash = hash;
  draw();
}

window.addEventListener("hashchange", () => {
  if (quiet) { quiet = false; return; }
  draw();
});

/* ---------------- interaction ---------------- */
document.addEventListener("click", (e) => {
  /* home, from anywhere */
  const home = e.target.closest("[data-home]");
  if (home) {
    e.preventDefault();
    if (busy) return;
    SFX.back();
    if (home.classList.contains("dock-menu")) {
      go("#/");
      return;
    }
    const r = parse();
    const cat = r.name === "case" ? r.p.category : r.cat;
    if (cat && document.body.classList.contains("v-grid")) zoomOut(catFace(cat), `[data-tile="c:${cat}"]`, () => go("#/"));
    else go("#/");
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
      SFX.select();
      overlay("ov-contact", true);
      return;
    }
    if (project?.slug === "music-posters") {
      SFX.open();
      openMusicPostersGlitch(tile);
      return;
    }
    SFX.open();
    const featureTarget = project && isFeatureProject(project) ? ".feature-banner" : "";
    zoomIn(tile, tile.querySelector(".face").outerHTML, () => go(tile.getAttribute("href")), featureTarget);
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
      const featureSource = isFeatureProject(r.p) ? ".feature-banner" : "";
      zoomOut(projFace(r.p), `[data-tile="p:${r.p.slug}"]`, () => go(back.getAttribute("href")), featureSource);
    }
    else go(back.getAttribute("href"));
    return;
  }
  /* Start / arrows / prev-next: plain navigation */
  const a = e.target.closest("a[href^='#']");
  if (a) { SFX.select(); go(a.getAttribute("href")); e.preventDefault(); }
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
document.addEventListener("click", (event) => {
  const themeButton = event.target.closest("[data-theme-toggle]");
  if (!themeButton) return;
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  try { localStorage.setItem("ct-theme", dark ? "dark" : "light"); } catch (_) {}
  SFX.select();
  paintTheme();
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
