import { createRoot } from "react-dom/client";
import CorollaGleam from "./corolla-gleam";
import PersimmonWaft from "./persimmon-waft";

const titles = [
  "Soft Country", "Sad Country", "Techno", "Ambient", "Etheral", "Happy Pop", "Latin Swing",
];
const sources: Partial<Record<number, string>> = {
  0: "assets/corolla-gleam/soft-country-softer-v2.mp3",
  1: "assets/corolla-gleam/sad-country.mp3",
  2: "assets/corolla-gleam/techno.mp3",
  3: "assets/corolla-gleam/ambient.mp3",
  4: "assets/corolla-gleam/etheral.mp3",
  5: "assets/corolla-gleam/happy-pop.mp3",
  6: "assets/corolla-gleam/latin-swing.mp3",
};
const palettes = {
  light: {
    warm: "#78a9be", cool: "#b6d9e9",
    glass: { pinkColor: "#627d8e", deepColor: "#284e6d", lightColor: "#f2fbff", tealColor: "#61a5bb", hotColor: "#d7f4ff",
      contact: 19, shadow: 0, specular: 46, shininess: 54, sheen: 12, filmShift: 32, rimFilm: 44, vignette: 0 },
    fish: { cap: "#5b9ec1", body: "#367caa", fins: "#a3d4eb" },
  },
  dark: {
    warm: "#397695", cool: "#74b5d5",
    glass: { pinkColor: "#253b51", deepColor: "#112d4a", lightColor: "#cbeeff", tealColor: "#43a4c6", hotColor: "#abddfb",
      contact: 25, shadow: 3, specular: 56, shininess: 64, sheen: 16, filmShift: 37, rimFilm: 46, vignette: 0 },
    fish: { cap: "#62b7da", body: "#235b99", fins: "#71c5eb" },
  },
};

export function mountCorolla(element: HTMLElement) {
  const drawing = document.createElement("div");
  drawing.className = "corolla-drawing";
  drawing.tabIndex = 0;
  drawing.setAttribute("aria-label", "Song petals. Use the arrow keys to choose a title and Enter to select it.");
  element.setAttribute("role", "group");
  element.setAttribute("aria-label", "Genre Playground song previews");
  element.append(drawing);
  const root = createRoot(drawing);
  const water = document.createElement("div");
  water.className = "genre-fish-overlay";
  water.setAttribute("aria-hidden", "true");
  document.body.append(water);
  const fish = createRoot(water);
  const syncPalette = () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const { warm, cool, glass, fish: fishColors } = palettes[theme];
    root.render(<CorollaGleam background="transparent" scale={90} innerRadius={40} spin={3} warm={warm} cool={cool} advanced={glass} />);
    fish.render(<PersimmonWaft background="transparent" orandaColors={fishColors} />);
  };
  const themeObserver = new MutationObserver(syncPalette);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  syncPalette();

  const hover = document.createElement("span");
  hover.className = "corolla-track-label";
  hover.setAttribute("aria-hidden", "true");
  hover.hidden = true;
  const ui = document.createElement("div");
  ui.className = "corolla-player";
  ui.setAttribute("aria-label", "Song preview player");
  ui.hidden = true;
  ui.innerHTML = `
    <strong class="corolla-track-name" aria-live="polite"></strong>
    <div class="corolla-dial">
      <svg class="corolla-countdown" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="29" class="corolla-countdown-track"/>
        <circle cx="32" cy="32" r="29" pathLength="100" class="corolla-countdown-fill"/>
      </svg>
      <button class="corolla-play" type="button" aria-label="Play">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path class="corolla-play-icon" d="M8.5 5.5v13l10-6.5z"/><path class="corolla-pause-icon" d="M8.5 6v12m7-12v12"/></svg>
      </button>
    </div>
    <span class="corolla-time"></span>`;
  const name = ui.querySelector<HTMLElement>(".corolla-track-name")!;
  const button = ui.querySelector<HTMLButtonElement>(".corolla-play")!;
  const dial = ui.querySelector<HTMLElement>(".corolla-dial")!;
  const countdown = ui.querySelector<SVGCircleElement>(".corolla-countdown-fill")!;
  const time = ui.querySelector<HTMLElement>(".corolla-time")!;
  const audio = document.createElement("audio");
  audio.preload = "none";
  const cue = document.createElement("span");
  cue.className = "corolla-selection-cue";
  cue.setAttribute("aria-hidden", "true");
  element.append(hover, ui, cue, audio);

  let selected = -1;
  let keyboardChoice = -1;
  let loadError = false;
  const events = new AbortController();
  const options = { signal: events.signal };
  const painted = () => {
    if (selected < 0) return;
    const playable = Boolean(sources[selected]);
    const duration = audio.duration;
    dial.hidden = !playable;
    dial.classList.toggle("is-playing", !audio.paused);
    name.hidden = true;
    button.setAttribute("aria-label", audio.paused ? "Play" : "Pause");
    countdown.style.strokeDashoffset = String(duration > 0 ? Math.min(100, audio.currentTime / duration * 100) : 0);
    time.textContent = !playable ? "Coming soon" : loadError ? "Tap Play to retry" : "";
    time.hidden = !time.textContent;
  };
  const play = () => {
    loadError = false;
    const requested = selected;
    audio.play().catch(() => {
      if (selected === requested && sources[selected] && audio.paused && !events.signal.aborted) {
        loadError = true;
        painted();
      }
    });
  };
  const choose = (index: number) => {
    const track = index % titles.length;
    const changed = selected !== track;
    if (changed) {
      audio.pause();
      if (audio.readyState > 0) audio.currentTime = 0;
      selected = track;
    }
    const source = sources[track];
    if (source && audio.getAttribute("src") !== source) audio.src = source;
    ui.hidden = false;
    name.textContent = titles[track];
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cue.getAnimations().forEach(animation => animation.cancel());
      cue.animate([
        { opacity: .72, transform: "translate(-50%, -50%) scale(.72)" },
        { opacity: 0, transform: "translate(-50%, -50%) scale(1.2)" },
      ], { duration: 570, easing: "ease-out" });
    }
    if (source && audio.paused) {
      if (audio.ended) audio.currentTime = 0;
      play();
    }
    painted();
  };
  for (const event of ["play", "pause", "ended", "loadedmetadata", "timeupdate"]) {
    audio.addEventListener(event, painted, options);
  }
  audio.addEventListener("error", () => { loadError = true; painted(); }, options);
  button.addEventListener("click", () => {
    if (audio.paused) {
      if (audio.ended) audio.currentTime = 0;
      play();
    } else audio.pause();
  }, options);
  button.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const box = button.getBoundingClientRect();
    button.style.setProperty("--light-x", `${(event.clientX - box.left) / box.width * 100}%`);
    button.style.setProperty("--light-y", `${(event.clientY - box.top) / box.height * 100}%`);
  }, options);
  button.addEventListener("pointerleave", () => {
    button.style.removeProperty("--light-x");
    button.style.removeProperty("--light-y");
  }, options);
  element.addEventListener("corolla-preview", (event) => {
    const hit = (event as CustomEvent<{index: number; x: number; y: number} | null>).detail;
    hover.hidden = !hit;
    drawing.classList.toggle("is-over-petal", Boolean(hit));
    element.classList.toggle("is-previewing", Boolean(hit));
    if (!hit) return;
    hover.textContent = titles[hit.index % titles.length];
  }, options);
  element.addEventListener("corolla-select", (event) => {
    choose((event as CustomEvent<{index: number}>).detail.index);
  }, options);
  drawing.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(Math.max(0, keyboardChoice));
    } else if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      const previous = event.key === "ArrowLeft" || event.key === "ArrowUp";
      keyboardChoice = keyboardChoice < 0 ? (previous ? titles.length - 1 : 0)
        : (keyboardChoice + (previous ? -1 : 1) + titles.length) % titles.length;
      audio.pause();
      selected = -1;
      ui.hidden = false;
      name.hidden = false;
      name.textContent = titles[keyboardChoice];
      dial.hidden = true;
      time.hidden = false;
      time.textContent = "Enter to select";
    }
  }, options);
  return () => {
    events.abort();
    themeObserver.disconnect();
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    root.unmount();
    fish.unmount();
    water.remove();
    element.replaceChildren();
  };
}
