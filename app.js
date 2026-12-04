document.getElementById("announcementList").innerHTML = ANNOUNCEMENTS.map(a => `
  <article class="card">
    <div class="announcement-meta">
      <span class="tag">${a.tag}</span>
      <span>${a.date}</span>
    </div>
    <h3>${a.title}</h3>
    <p>${a.body}</p>
  </article>
`).join("");

const playerCommands = COMMANDS.filter(c => c.category !== "Admin");
const adminCommands = COMMANDS.filter(c => c.category === "Admin");

function formatCommandCards(items, emptyMessage) {
  return items.length
    ? items.map(c => `
      <div class="cmd-item">
        <div class="announcement-meta">
          <span class="tag">${c.category || "Player"}</span>
          ${c.perm ? `<span class="tag warn">${c.perm}</span>` : ""}
        </div>
        <div class="cmd-name">${c.name}</div>
        <div class="cmd-desc">${c.desc}</div>
        <div class="cmd-options"><strong>Options:</strong> ${c.options}</div>
      </div>
    `).join("")
    : `<div class="card"><p>${emptyMessage}</p></div>`;
}

function renderCommands(filter = "") {
  const cmdListEl = document.getElementById("cmdList");
  if (!cmdListEl) return;

  const q = filter.trim().toLowerCase();
  const matches = playerCommands.filter(c =>
    c.name.toLowerCase().includes(q) ||
    (c.category && c.category.toLowerCase().includes(q)) ||
    c.desc.toLowerCase().includes(q) ||
    c.options.toLowerCase().includes(q)
  );
  cmdListEl.innerHTML = formatCommandCards(
    matches,
    "No matching commands found."
  );
}

function renderAdminCommands() {
  const toggleEl = document.getElementById("admin-commands-toggle");
  const adminListEl = document.getElementById("admin-commands-list");
  if (!toggleEl || !adminListEl) return;

  const isChecked = toggleEl.checked;
  adminListEl.classList.toggle("hidden", !isChecked);
  adminListEl.innerHTML = isChecked
    ? formatCommandCards(adminCommands, "No admin commands available.")
    : "";
}

document.getElementById("cmdSearch")?.addEventListener("input", e => renderCommands(e.target.value));
document.getElementById("admin-commands-toggle")?.addEventListener("change", renderAdminCommands);

renderCommands();
renderAdminCommands();

function renderRoadmapCards(items, targetId) {
  document.getElementById(targetId).innerHTML = items.length
    ? items.map(item => `
      <div class="card">
        <div class="announcement-meta">
          <span class="tag ${item.style}">${item.badge}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `).join("")
    : `<div class="card"><p>Nothing listed here right now.</p></div>`;
}

renderRoadmapCards(ROADMAP.bugs, "bugList");
renderRoadmapCards(ROADMAP.improvements, "improvementList");
renderRoadmapCards(ROADMAP.ideas, "ideaList");
