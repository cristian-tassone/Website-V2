(function () {
  "use strict";

  const projectUrl = "https://hnptejriekmgbezvnlmn.supabase.co";
  // Only a publishable key belongs here. Leave blank for a no-network preview.
  const publishableKey = "sb_publishable_KqFpGfCrkpS2nUp6qMzS2w_O9shK7-v";
  const enabled = /^sb_publishable_[\w-]+$/.test(publishableKey);
  const endpoint = projectUrl + "/rest/v1/plaza_submissions";
  const pageSize = 12;
  const isScreenshot = (value) => typeof value === "string" && value.length >= 100 &&
    value.length <= 180000 && /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(value);

  async function request(query, options = {}) {
    if (!enabled) throw new Error("The Plaza is not connected.");
    const response = await fetch(endpoint + query, {
      ...options,
      headers: { apikey: publishableKey, ...options.headers },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) {
      if (response.status === 429) throw new Error("The review queue is busy. Please try again later.");
      if (response.status === 401 && query.includes("status=eq.pending")) {
        throw new Error("Pending access is not enabled in Supabase yet. Run supabase/plaza-review.sql in the SQL Editor.");
      }
      throw new Error(options.method === "POST"
        ? "The submission couldn’t be confirmed. Please try again later."
        : "The Plaza couldn’t load. Please try again.");
    }
    return response;
  }

  // Cache only the five public splash portraits. Validate membership by ID
  // before reusing them, so a removed character doesn't live on in storage.
  const cacheKey = "plaza-previews-v1";
  const thumbPattern = /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/]+=*$/;
  let warm;
  function invalidate() { warm = null; }
  async function thumbnail(src) {
    const image = new Image();
    image.src = src;
    await image.decode();
    const scale = Math.min(1, 320 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const webp = canvas.toDataURL("image/webp", .82);
    const result = webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/jpeg", .8);
    return result.length < src.length ? result : src;
  }
  async function loadPreviews() {
    let cached = {};
    try { cached = JSON.parse(localStorage.getItem(cacheKey)) || {}; } catch {}
    const hasCache = Object.keys(cached).length > 0;
    const query = new URLSearchParams({
      select: hasCache ? "id,nickname" : "id,nickname,screenshot",
      order: "created_at.desc,id.desc", limit: "5",
    });
    const rows = await (await request("?" + query)).json();
    const missing = rows.filter(row => !row.screenshot && !thumbPattern.test(cached[row.id]));
    if (missing.length) {
      const ids = missing.map(row => row.id).join(",");
      const params = new URLSearchParams({ select: "id,screenshot", id: "in.(" + ids + ")" });
      const fresh = await (await request("?" + params)).json();
      for (const row of missing) row.screenshot = fresh.find(item => item.id === row.id)?.screenshot;
    }
    const next = {};
    await Promise.all(rows.map(async row => {
      if (isScreenshot(row.screenshot)) {
        row.screenshot = await thumbnail(row.screenshot).catch(() => row.screenshot);
      } else row.screenshot = cached[row.id];
      if (thumbPattern.test(row.screenshot)) next[row.id] = row.screenshot;
    }));
    try { localStorage.setItem(cacheKey, JSON.stringify(next)); } catch {}
    return rows.filter(row => next[row.id]);
  }
  function previews() {
    if (!warm || Date.now() >= warm.expires) {
      const promise = loadPreviews();
      warm = { promise, expires: Date.now() + 15000 };
      promise.catch(() => { if (warm?.promise === promise) invalidate(); });
    }
    return warm.promise;
  }
  window.Plaza = Object.freeze({
    enabled,
    previews,
    async checkEditPin(code) {
      const result = await editRequest({p_pin:code});
      return result === "verified";
    },
    async edit(entry, changes, code) {
      const result = await editRequest({
        p_pin:code, p_id:entry.id, p_nickname:changes.nickname, p_note:changes.note,
        p_previous_name:entry.nickname, p_previous_note:entry.note
      });
      if (result === "conflict") throw new Error("Character changed elsewhere. Cancel and refresh before editing again.");
      if (result !== "saved") throw new Error("Edit not authorised. Reopen the manager and try again.");
      invalidate();
    },
    async managerList(tab, pin) {
      const result = await editRequest({p_pin:pin,p_action:tab === "pending" ? "pending" : "list"}, "plaza_visibility");
      if (!Array.isArray(result)) throw new Error("Reopen the manager to load characters.");
      return result;
    },
    async visibility(id, action, pin) {
      if (!pin) throw new Error("Hide and Show require supabase/plaza-edit.sql in Supabase.");
      const result = await editRequest({p_pin:pin,p_action:action,p_id:id}, "plaza_visibility");
      if (result !== true) throw new Error("Character changed. Refresh and try again.");
      invalidate();
    },
    async submit({ screenshot, nickname, note, anonymous }) {
      if (!isScreenshot(screenshot)) throw new Error("Couldn’t capture your character. Close this preview and try again.");
      await request("", {
        method: "POST",
        headers: { "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ screenshot, nickname: anonymous ? null : nickname.trim() || null, note: note.trim() || null }),
      });
      invalidate();
    },
    async list(offset = 0, count = pageSize) {
      const query = new URLSearchParams({
        select: "id,nickname,note,screenshot,created_at",
        order: "created_at.desc,id.desc",
        limit: String(count + 1),
        offset: String(offset),
      });
      const rows = await (await request("?" + query)).json();
      return { entries: rows.slice(0, count).filter((row) => isScreenshot(row.screenshot)), next: rows.length > count ? offset + count : null };
    },
  });
  async function editRequest(body, rpc = "plaza_edit_submission") {
    const response = await fetch(projectUrl + "/rest/v1/rpc/" + rpc, {
      method:"POST", headers:{apikey:publishableKey, "Content-Type":"application/json"},
      body:JSON.stringify(body), signal:AbortSignal.timeout(12000)
    });
    if (response.status === 404) throw new Error("The Plaza manager needs the Supabase update.");
    if (!response.ok) throw new Error("Could not reach the Plaza editor. Please try again.");
    const result = await response.json();
    if (result === "locked") throw new Error("Too many attempts. Try again in a minute.");
    return result;
  }
})();
