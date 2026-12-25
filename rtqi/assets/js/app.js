// RTQI_IIITS Unified Portal JS (Zero dependencies, offline-safe)
document.addEventListener("DOMContentLoaded", () => {
  // Mobile sidebar toggle
  const menuBtn = document.querySelector(".menu-btn");
  const sidebar = document.querySelector(".sidebar");
  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));
    document.querySelectorAll(".nav a").forEach(a =>
      a.addEventListener("click", () => sidebar.classList.remove("open"))
    );
  }

  // Live filter for Reports & Docs library
  const search = document.getElementById("doc-search");
  if (search) {
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      document.querySelectorAll("[data-filter-item]").forEach(el => {
        const text = el.textContent.toLowerCase();
        el.style.display = !q || text.includes(q) ? "" : "none";
      });
    });
  }
});
