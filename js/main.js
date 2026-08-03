(() => {
  "use strict";

  const doc = document;
  const root = doc.documentElement;

  /* Theme — default light */
  const storedTheme = localStorage.getItem("ya-theme-v2");
  const initialTheme = storedTheme || "light";
  root.setAttribute("data-theme", initialTheme);
  syncThemeIcons(initialTheme);

  const themeToggle = doc.getElementById("themeToggle");
  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ya-theme-v2", next);
    syncThemeIcons(next);
    const meta = doc.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#070B14" : "#F8FAFC");
  });

  function syncThemeIcons(theme) {
    const sun = doc.getElementById("iconSun");
    const moon = doc.getElementById("iconMoon");
    if (!sun || !moon) return;
    const isDark = theme === "dark";
    sun.hidden = !isDark;
    moon.hidden = isDark;
  }

  /* Loader */
  const hideLoader = () => doc.getElementById("pageLoader")?.classList.add("is-done");
  if (doc.readyState === "complete") hideLoader();
  else window.addEventListener("load", hideLoader);
  setTimeout(hideLoader, 1200);

  /* Year */
  const year = doc.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Mobile nav */
  const menuToggle = doc.getElementById("menuToggle");
  const mobileNav = doc.getElementById("mobileNav");
  menuToggle?.addEventListener("click", () => {
    const open = mobileNav?.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(!!open));
  });
  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* Header CTA visibility */
  const headerCta = doc.getElementById("headerCta");
  if (headerCta && window.matchMedia("(min-width: 960px)").matches) {
    headerCta.style.display = "inline-flex";
  }

  /* Reveal on scroll */
  const reveals = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* Stats counter */
  const counters = doc.querySelectorAll("[data-count]");
  const animateCount = (el) => {
    const target = Number(el.getAttribute("data-count") || 0);
    const duration = 1200;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased)) + (target >= 12 && el.parentElement?.textContent?.includes("K+") ? "" : "");
      if (el.parentElement?.querySelector(".stat-label")?.textContent?.includes("K+")) {
        el.textContent = String(Math.round(target * eased));
      }
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => cio.observe(c));
  }

  /* Project filters */
  doc.querySelectorAll(".filter-btn[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      doc.querySelectorAll(".filter-btn[data-filter]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      doc.querySelectorAll(".project-card").forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(/\s+/);
        const show = filter === "all" || cats.includes(filter || "");
        card.hidden = !show;
      });
    });
  });

  /* Behance filters */
  doc.querySelectorAll(".filter-btn[data-bfilter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-bfilter");
      doc.querySelectorAll(".filter-btn[data-bfilter]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      doc.querySelectorAll(".masonry-item").forEach((item) => {
        const cat = item.getAttribute("data-bcat");
        const show = filter === "all" || cat === filter;
        item.hidden = !show;
      });
    });
  });

  /* Magnetic buttons */
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (canHover) {
    doc.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* Custom cursor */
  const dot = doc.getElementById("cursorDot");
  const ring = doc.getElementById("cursorRing");
  if (canHover && dot && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
    });
    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(loop);
    };
    loop();
    doc.querySelectorAll("a, button, .card, .tech-item").forEach((el) => {
      el.addEventListener("mouseenter", () => doc.body.classList.add("is-hovering"));
      el.addEventListener("mouseleave", () => doc.body.classList.remove("is-hovering"));
    });
  } else {
    dot?.remove();
    ring?.remove();
  }

  /* Smooth active nav (optional polish) */
  const sections = [...doc.querySelectorAll("main section[id]")];
  const navLinks = [...doc.querySelectorAll(".nav a")];
  if ("IntersectionObserver" in window && navLinks.length) {
    const nio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${id}`;
            link.style.color = active ? "var(--primary)" : "";
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => nio.observe(s));
  }
})();
