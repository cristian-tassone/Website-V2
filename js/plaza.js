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
      throw new Error(options.method === "POST"
        ? "The submission couldn’t be confirmed. Please try again later."
        : "The Plaza couldn’t load. Please try again.");
    }
    return response;
  }

  window.Plaza = Object.freeze({
    enabled,
    async submit({ screenshot, nickname, note, anonymous }) {
      if (!isScreenshot(screenshot)) throw new Error("Couldn’t capture your character. Close this preview and try again.");
      await request("", {
        method: "POST",
        headers: { "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ screenshot, nickname: anonymous ? null : nickname.trim() || null, note: note.trim() || null }),
      });
    },
    async list(offset = 0) {
      const query = new URLSearchParams({
        select: "id,nickname,note,screenshot,created_at",
        order: "created_at.desc,id.desc",
        limit: String(pageSize + 1),
        offset: String(offset),
      });
      const rows = await (await request("?" + query)).json();
      return { entries: rows.slice(0, pageSize).filter((row) => isScreenshot(row.screenshot)), next: rows.length > pageSize ? offset + pageSize : null };
    },
  });
})();
