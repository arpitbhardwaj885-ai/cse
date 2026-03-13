// ===== THEME =====
const themeToggle = document.getElementById("themeToggle");
let currentTheme = localStorage.getItem("theme") || "dark";

function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  themeToggle.querySelector(".theme-icon").textContent = t === "dark" ? "☀" : "🌙";
  localStorage.setItem("theme", t);
  currentTheme = t;
}

themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

applyTheme(currentTheme);

// ===== NAV SCROLL =====
window.addEventListener("scroll", () => {
  const nav = document.getElementById("nav");
  nav.style.boxShadow = window.scrollY > 20 ? "0 4px 32px rgba(0,0,0,0.3)" : "none";
});

// ===== SCROLL HELPER =====
function scrollTo(selector) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ===== RENDER DOMAINS GRID =====
function renderDomains() {
  const grid = document.getElementById("domainsGrid");

  Object.values(DOMAINS).forEach((domain, i) => {
    const card = document.createElement("div");
    card.className = "domain-card";
    card.style.cssText = `--card-color:${domain.color};--card-grad:${domain.grad};animation:fadeUp 0.5s ease ${i * 0.07}s both`;

    card.innerHTML = `
      <div class="domain-arrow">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M7 17L17 7M17 7H7M17 7v10"/>
        </svg>
      </div>
      <span class="domain-emoji">${domain.emoji}</span>
      <div class="domain-name">${domain.name}</div>
      <div class="domain-tagline">${domain.tagline}</div>
      <div class="domain-tags">
        ${domain.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
    `;

    card.addEventListener("click", () => {
      showRoadmap(domain.id);
    });

    grid.appendChild(card);
  });
}

// ===== INTERSECTION OBSERVER (scroll reveal) =====
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  document.querySelectorAll(".section-header, .internship-card").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  renderDomains();
  initReveal();
});
