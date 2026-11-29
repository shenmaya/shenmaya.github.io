/* ==========================================================================
   Maya Shen — Minimal Vanilla JS
   Handles: light/dark theme toggle, mobile nav, publication drawers & filters
   ========================================================================== */

(function () {
  const root = document.documentElement;

  // 1. Theme toggle
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (_) {}
      themeBtn.setAttribute(
        "aria-label",
        next === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    });
  }

  // 2. Mobile menu toggle
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 3. Publication Abstract & BibTeX drawers
  document.querySelectorAll("[data-drawer-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-drawer-target");
      const drawer = document.getElementById(targetId);
      if (!drawer) return;

      const wasOpen = drawer.classList.contains("open");
      const item = btn.closest(".pub-item");

      // Close sibling drawers inside the same publication entry
      if (item) {
        item.querySelectorAll(".pub-drawer.open").forEach((d) => {
          d.classList.remove("open");
        });
        item.querySelectorAll("[data-drawer-target]").forEach((b) => {
          b.setAttribute("aria-expanded", "false");
        });
      }

      if (!wasOpen) {
        drawer.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 4. Copy BibTeX button
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const codeEl = document.getElementById(targetId);
      if (!codeEl) return;

      try {
        await navigator.clipboard.writeText(codeEl.textContent.trim());
        const original = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch (_) {
        btn.textContent = "Select & copy";
      }
    });
  });

  // 5. Publications category filter
  const filterBtns = document.querySelectorAll("[data-pub-filter]");
  if (filterBtns.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-pub-filter");
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));

        document.querySelectorAll(".pub-item").forEach((item) => {
          const category = item.getAttribute("data-category");
          const show = filter === "all" || category === filter;
          item.classList.toggle("is-hidden", !show);
        });

        // Hide year groups that have zero visible items
        document.querySelectorAll(".pub-year-group").forEach((group) => {
          const visible = group.querySelectorAll(".pub-item:not(.is-hidden)").length;
          group.classList.toggle("is-hidden", visible === 0);
        });
      });
    });
  }
})();
