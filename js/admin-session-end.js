document.querySelector("#admin-signout").addEventListener("submit", async event => {
  event.preventDefault();
  try {
    const response = await fetch("/api/admin-session", { method: "DELETE", redirect: "error" });
    if (!response.ok) throw new Error();
    location.replace("/");
  } catch { window.alert("Could not sign out. Please try again."); }
});
