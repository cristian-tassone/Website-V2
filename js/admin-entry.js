(() => {
  const dialog = document.querySelector("#admin-signin");
  const form = document.querySelector("#admin-signin-form");
  const input = document.querySelector("#admin-password");
  const status = document.querySelector("#admin-signin-status");
  const submit = form.querySelector("[type=submit]");
  let pending;
  const showOnAbout = () => {
    if (location.hash !== "#/about") {
      if (dialog.open) dialog.close();
      return;
    }
    if (dialog.open) return;
    status.textContent = "";
    dialog.showModal();
  };
  window.addEventListener("hashchange", showOnAbout);
  showOnAbout();
  document.querySelector("#admin-signin-cancel").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => { pending?.abort(); form.reset(); });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (pending) return;
    pending = new AbortController();
    submit.disabled = true;
    status.textContent = "Signing in…";
    const body = JSON.stringify({ password: input.value });
    input.value = "";
    try {
      const response = await fetch("/api/admin-session", {
        method: "POST", redirect: "error", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body, signal: pending.signal,
      });
      if (response.status === 204) location.assign("/admin.html");
      else status.textContent = response.status === 401 ? "Could not sign in." :
        response.status === 429 ? "Too many attempts. Try again later." : "Admin sign-in is unavailable.";
    } catch (error) {
      if (error.name !== "AbortError") status.textContent = "Admin sign-in is unavailable.";
    } finally {
      pending = undefined;
      submit.disabled = false;
    }
  });
})();
