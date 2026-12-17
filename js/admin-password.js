(() => {
  const params = new URLSearchParams(location.hash.slice(1));
  let token = ["invite", "recovery"].includes(params.get("type")) ? params.get("access_token") : null;
  history.replaceState(null, "", location.pathname);
  const status = document.querySelector("#setup-status");
  const form = document.querySelector("#admin-password-form");
  const input = form.querySelector("input");
  const submit = form.querySelector("button");
  if (!token) {
    status.textContent = "Open this page using a fresh invite or password reset email from Supabase.";
    return;
  }
  status.textContent = "Choose a unique password for your portfolio admin account.";
  form.hidden = false;
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (submit.disabled || !token) return;
    submit.disabled = true;
    try {
      const response = await fetch("/api/admin-password", { method: "POST", redirect: "error",
        credentials: "omit", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ password: input.value }) });
      if (response.status === 204) {
        token = null;
        form.reset();
        form.hidden = true;
        status.textContent = "Password set. Go back to About to sign in.";
      } else if (response.status === 401) {
        token = null;
        form.reset();
        form.hidden = true;
        status.textContent = "This link is invalid or expired. Request a fresh link.";
      } else {
        status.textContent = await response.text();
      }
    } catch { status.textContent = "Couldn’t reach password setup. Please try again."; }
    finally { submit.disabled = false; }
  });
})();
