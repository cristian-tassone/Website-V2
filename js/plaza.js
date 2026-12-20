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

  window.Plaza = Object.freeze({
    enabled,
    async pending() {
      const query = new URLSearchParams({ select: "id,nickname,note,screenshot,created_at", status: "eq.pending", order: "created_at.asc", limit: "50" });
      const response = await request("?" + query);
      return response.json();
    },
    async approved() {
      const query = new URLSearchParams({ select: "id,nickname,note,screenshot,created_at", status: "eq.approved", order: "created_at.desc", limit: "100" });
      return (await request("?" + query)).json();
    },
    async hide(id) {
      return protectedAction("plaza_hide_submission", id);
    },
    async remove(id) {
      return protectedAction("plaza_delete_submission", id);
    },
    async review(id, status) {
      if (!["approved", "rejected"].includes(status) || !/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Invalid review action.");
      const response = await fetch(projectUrl + "/rest/v1/rpc/plaza_review_submission", {
        method: "POST",
        headers: { apikey: publishableKey, "Content-Type": "application/json" },
        body: JSON.stringify({ p_id: id, p_status: status }),
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) throw new Error("Could not update this character. Check the Plaza review function.");
      if (await response.json() !== true) throw new Error("This character is no longer pending.");
    },
    async submit({ screenshot, nickname, note, anonymous }) {
      if (!isScreenshot(screenshot)) throw new Error("Couldn’t capture your character. Close this preview and try again.");
      await request("", {
        method: "POST",
        headers: { "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ screenshot, nickname: anonymous ? null : nickname.trim() || null, note: note.trim() || null }),
      });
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
  async function protectedAction(name, id) {
    if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Invalid character.");
    const response = await fetch(projectUrl + "/rest/v1/rpc/" + name, {
      method: "POST",
      headers: { apikey: publishableKey, "Content-Type": "application/json" },
      body: JSON.stringify({ p_id: id }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error("This action needs protected admin access in Supabase. It has not been enabled yet.");
    if (await response.json() !== true) throw new Error("This character has already changed.");
  }
})();
