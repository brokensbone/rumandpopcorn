const root = document.documentElement;
try {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;
} catch {
  // Storage may be disabled.
}

document.addEventListener("DOMContentLoaded", () => {
  const selectors = document.querySelectorAll(".theme-picker select");
  for (const select of selectors) {
    select.value = root.dataset.theme || "system";
    select.parentElement.hidden = false;
    select.addEventListener("change", () => {
      root.dataset.theme = select.value;
      for (const other of selectors) other.value = select.value;
      try {
        localStorage.setItem("theme", select.value);
      } catch {
        // The choice still applies to this page.
      }
    });
  }
});
