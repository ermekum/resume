(() => {
  const root = document.documentElement;
  const key = "ermek-cv-theme";
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  let chosen = null;
  try { const saved = localStorage.getItem(key); if (["light","dark"].includes(saved)) chosen = saved; } catch {}
  const apply = () => {
    root.dataset.theme = chosen || (media.matches ? "dark" : "light");
    document.getElementById("theme")?.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  };
  apply();
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    document.getElementById("theme").addEventListener("click", () => {
      chosen = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(key, chosen); } catch {}
      apply();
    });
  });
  media.addEventListener?.("change", () => { if (!chosen) apply(); });
})();