/**
 * Bhosale Agro Mart - Shared Navigation & Utilities
 */
document.addEventListener("DOMContentLoaded", () => {
  // ---------- Navigation Drawer ----------
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const menuOverlay = document.getElementById("menuOverlay");
  const navigation = document.getElementById("mainNavigation");

  const openMenu = () => {
    navigation?.classList.add("active");
    menuOverlay?.classList.add("active");
    menuToggle?.classList.add("active");
    menuToggle?.setAttribute("aria-expanded", "true");
    navigation?.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
  };

  const closeMenu = () => {
    navigation?.classList.remove("active");
    menuOverlay?.classList.remove("active");
    menuToggle?.classList.remove("active");
    menuToggle?.setAttribute("aria-expanded", "false");
    navigation?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = navigation?.classList.contains("active");
    isOpen ? closeMenu() : openMenu();
  });

  menuClose?.addEventListener("click", closeMenu);
  menuOverlay?.addEventListener("click", closeMenu);

  // Close on nav link click (mobile)
  document.querySelectorAll("#mainNavigationLinks a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 900px)").matches) {
        closeMenu();
      }
    });
  });

  // Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navigation?.classList.contains("active")) {
      closeMenu();
    }
  });

  // ---------- Menu Search Filter ----------
  const menuSearch = document.getElementById("menuSearch");
  if (menuSearch) {
    menuSearch.addEventListener("input", () => {
      const q = menuSearch.value.trim().toLowerCase();
      document.querySelectorAll("#mainNavigationLinks .nav-link").forEach((link) => {
        const text = link.textContent.toLowerCase();
        link.style.display = text.includes(q) ? "" : "none";
      });
    });
  }

  // ---------- Announcement Bar ----------
  const announcementClose = document.getElementById("announcementClose");
  const announcementBar = document.getElementById("announcementBar");
  if (announcementClose && announcementBar) {
    if (sessionStorage.getItem("announcementClosed") === "1") {
      announcementBar.style.display = "none";
    }
    announcementClose.addEventListener("click", () => {
      announcementBar.style.display = "none";
      sessionStorage.setItem("announcementClosed", "1");
    });
  }

  // ---------- Back to Top ----------
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    const updateBackToTop = () => {
      backToTop.classList.toggle("show", window.scrollY > 300);
    };
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
  }

  // ---------- Current Year ----------
  const currentYear = document.getElementById("currentYear");
  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  // ---------- Highlight current page in nav ----------
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#mainNavigationLinks .nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});
