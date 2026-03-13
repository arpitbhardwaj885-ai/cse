// ===== SHOW ROADMAP =====
function showRoadmap(domainId) {
  const domain = DOMAINS[domainId];
  if (!domain) return;

  // Hide domains, show roadmap
  document.getElementById("domains").style.display = "none";
  const roadmapSection = document.getElementById("roadmap");
  roadmapSection.style.display = "block";

  // Set header
  document.getElementById("roadmapIcon").textContent = domain.emoji;
  document.getElementById("roadmapTitle").textContent = domain.name;
  document.getElementById("roadmapDesc").textContent = domain.tagline;

  // Render all tabs
  renderTimeline(domain);
  renderResources(domain);
  renderCareers(domain);
  renderProjects(domain);

  // Reset to first tab
  showTab("timeline");

  roadmapSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function hidRoadmap() {
  document.getElementById("roadmap").style.display = "none";
  document.getElementById("domains").style.display = "block";
  document.getElementById("domains").scrollIntoView({ behavior: "smooth" });
}

// ===== TAB SWITCHING =====
function showTab(name) {
  document.querySelectorAll(".tab-btn").forEach((btn, i) => {
    btn.classList.toggle("active", btn.onclick.toString().includes(name));
  });
  document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
  document.getElementById(`tab-${name}`).classList.add("active");
}

// Override tab buttons to work correctly
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      this.classList.add("active");
    });
  });
});

// ===== TIMELINE =====
function renderTimeline(domain) {
  const container = document.getElementById("tab-timeline");
  container.innerHTML = `
    <div class="timeline">
      ${domain.timeline.map((item, i) => `
        <div class="timeline-item" style="animation-delay:${i * 0.1}s">
          <div class="timeline-dot">${item.label}</div>
          <div class="timeline-year">${item.year}</div>
          <div class="timeline-card">
            <h4>${item.heading}</h4>
            <ul>${item.topics.map(t => `<li>${t}</li>`).join("")}</ul>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

// ===== RESOURCES =====
function renderResources(domain) {
  const container = document.getElementById("tab-resources");

  const typeIcons = { video: "📺", course: "🎓", cert: "🏅", docs: "📖", practice: "⚡" };

  container.innerHTML = `
    <div class="resources-grid">
      ${domain.resources.map(r => `
        <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="resource-card">
          <div class="resource-icon" style="background:var(--surface2)">${r.icon}</div>
          <div class="resource-info">
            <div class="resource-name">${r.name}</div>
            <div class="resource-desc">${r.desc}</div>
            <div class="resource-meta">
              <span class="resource-type type-${r.type}">${typeIcons[r.type] || "📚"} ${r.type}</span>
              <span class="resource-difficulty">· ${r.difficulty}</span>
            </div>
          </div>
        </a>
      `).join("")}
    </div>
  `;
}

// ===== CAREERS =====
function renderCareers(domain) {
  const container = document.getElementById("tab-careers");
  const c = domain.careers;

  container.innerHTML = `
    <div class="careers-layout">
      <div>
        <h3 style="font-family:var(--font-display);font-size:1.2rem;margin-bottom:1.25rem;color:var(--text2)">Job Roles</h3>
        <div class="roles-list">
          ${c.roles.map(r => `
            <div class="role-item">
              <div class="role-dot"></div>
              <div class="role-name">${r.title}</div>
              <div class="role-demand">${r.demand}</div>
            </div>
          `).join("")}
        </div>
      </div>
      <div>
        <div class="salary-card">
          <div class="salary-title">💰 Expected Salary (India)</div>
          <div class="salary-amounts">
            <div class="salary-item">
              <div class="salary-amount">${c.salaryEntry}</div>
              <div class="salary-level">Entry Level</div>
            </div>
            <div style="width:1px;background:var(--border);margin:0 0.5rem"></div>
            <div class="salary-item">
              <div class="salary-amount">${c.salaryMid}</div>
              <div class="salary-level">Mid Level</div>
            </div>
            <div style="width:1px;background:var(--border);margin:0 0.5rem"></div>
            <div class="salary-item">
              <div class="salary-amount">${c.salaryExp}</div>
              <div class="salary-level">Senior Level</div>
            </div>
          </div>
        </div>

        <div style="margin-top:1.5rem;padding:1.5rem;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm)">
          <h4 style="font-family:var(--font-display);margin-bottom:1rem;color:var(--accent2)">🔗 Find Jobs</h4>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
            <a href="https://linkedin.com/jobs" target="_blank" class="tag" style="text-decoration:none;color:var(--text2)">LinkedIn Jobs</a>
            <a href="https://internshala.com" target="_blank" class="tag" style="text-decoration:none;color:var(--text2)">Internshala</a>
            <a href="https://wellfound.com/jobs" target="_blank" class="tag" style="text-decoration:none;color:var(--text2)">WellFound</a>
            <a href="https://naukri.com" target="_blank" class="tag" style="text-decoration:none;color:var(--text2)">Naukri</a>
            <a href="https://unstop.com" target="_blank" class="tag" style="text-decoration:none;color:var(--text2)">Unstop</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== PROJECTS =====
function renderProjects(domain) {
  const container = document.getElementById("tab-projects");

  container.innerHTML = `
    <div style="margin-bottom:1.5rem;padding:1.25rem 1.5rem;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm)">
      <p style="color:var(--text2);font-size:0.9rem;line-height:1.6">
        💡 <strong style="color:var(--text)">Pro tip:</strong> Build 2–3 of these projects, put them on GitHub, write a blog about your process, and deploy them live. That's how you stand out as a fresher.
      </p>
    </div>
    <div class="projects-grid">
      ${domain.projects.map(p => `
        <div class="project-card">
          <span class="project-level level-${p.level}">${p.level}</span>
          <div class="project-name">${p.name}</div>
          <div class="project-desc">${p.desc}</div>
          <div class="project-tech">
            ${p.tech.map(t => `<span>${t}</span>`).join("")}
          </div>
        </div>
      `).join("")}
    </div>
  `;
}
