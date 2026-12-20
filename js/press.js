// Shared by the console and the radio. Composed events also reach the Plaza editor.
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const buttons = 'button, a[href], [role="button"], [role="tab"], .tab, .feature-item';
  const animations = new WeakMap();
  let active;

  function press(event, id) {
    const el = event.composedPath().find(node => node.matches?.(buttons));
    if (!el || el.matches(':disabled, [aria-disabled="true"], .plaza-jumper') || active) return;
    const compact = el.matches(".chan, .plaza-card, .project-gallery-card, .cover-gallery-card");
    const flat = el.matches(".arw, .clock-time, .sd, .theme-toggle, .tab, .feature-item, .gloss, .plaza-review *, a:not([class])");
    const rest = { filter: "brightness(1)" };
    const down = { filter: "brightness(.89)" };
    if (!flat) {
      rest.boxShadow = "inset 0 0 0 #08253400";
      down.boxShadow = "inset 0 3px 7px #08253455";
    }
    // Add to existing transforms so arrows, centered controls and zooms stay aligned.
    if (!reduced.matches) {
      Object.assign(rest, { scale: "1", translate: "0 0" });
      Object.assign(down, { scale: compact ? ".968" : ".94", translate: "0 2px" });
    }
    animations.get(el)?.cancel();
    const motion = el.animate([rest, down], {
      composite: "add", duration: 65, easing: "ease-out", fill: "forwards"
    });
    animations.set(el, motion);
    active = { id, el, motion, down, rest };
  }

  function release(id, cancel = false) {
    if (!active || active.id !== id) return;
    const { el, motion, down, rest } = active;
    active = null;
    const progress = motion.effect.getComputedTiming().progress ?? 0;
    motion.cancel();
    if (cancel || !el.isConnected) return;
    // Even a very short tap gets a visible press without delaying the click.
    const frames = progress < .65 ? [rest, { ...down, offset: .17 }] : [down];
    if (down.scale) frames.push({ ...rest, scale: "1.012", offset: .67 });
    frames.push(rest);
    animations.set(el, el.animate(frames, {
      composite: "add", duration: down.scale ? 185 : 90, easing: "ease-out"
    }));
  }

  document.addEventListener("pointerdown", e => {
    if (e.isPrimary && e.button === 0) press(e, e.pointerId);
  }, true);
  window.addEventListener("pointerup", e => release(e.pointerId), true);
  window.addEventListener("pointercancel", e => release(e.pointerId, true), true);
  window.addEventListener("blur", () => release(active?.id, true));
  document.addEventListener("keydown", e => {
    if (!e.repeat && (e.key === "Enter" || e.key === " ")) press(e, e.key);
  }, true);
  window.addEventListener("keyup", e => release(e.key), true);
})();
