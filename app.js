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

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderOptionsBlock(optionsStr) {
  if (!optionsStr || optionsStr.trim().toLowerCase() === "none") {
    return "";
  }

  const rows = optionsStr
    .split("•")
    .map(part => part.trim())
    .filter(Boolean)
    .map(part => {
      const colonIdx = part.indexOf(":");
      if (colonIdx === -1) {
        return `<li class="cmd-option-row"><span class="cmd-opt-desc">${escapeHtml(part)}</span></li>`;
      }

      const rawKey = part.slice(0, colonIdx).trim();
      const rawDesc = part.slice(colonIdx + 1).trim();

      const reqMatch = rawKey.match(/^(.*?)\s*(\((?:required|optional[^\)]*)\))$/i);
      const optName = reqMatch ? reqMatch[1].trim() : rawKey;
      const optTag = reqMatch ? reqMatch[2].trim() : "";

      return `
        <li class="cmd-option-row">
          <code class="cmd-opt-name">${escapeHtml(optName)}</code>
          ${optTag ? `<span class="cmd-opt-req">${escapeHtml(optTag)}</span>` : ""}
          <span class="cmd-opt-desc">— ${escapeHtml(rawDesc)}</span>
        </li>
      `;
    })
    .join("");

  return `
    <div class="cmd-options-box">
      <div class="cmd-options-label">Options</div>
      <ul class="cmd-options-list">${rows}</ul>
    </div>
  `;
}

function formatCommandCards(items, emptyMessage) {
  return items.length
    ? items.map(c => `
      <div class="cmd-item">
        <div class="announcement-meta">
          <span class="tag">${escapeHtml(c.category || "Player")}</span>
          ${c.perm ? `<span class="tag warn">${escapeHtml(c.perm)}</span>` : ""}
        </div>
        <div class="cmd-name">${escapeHtml(c.name)}</div>
        <div class="cmd-desc">${escapeHtml(c.desc)}</div>
        ${renderOptionsBlock(c.options)}
      </div>
    `).join("")
    : `<div class="card"><p>${escapeHtml(emptyMessage)}</p></div>`;
}

function renderCommands(filter = "") {
  const cmdListEl = document.getElementById("cmdList");
  if (!cmdListEl) return;

  const q = filter.trim().toLowerCase();
  const matches = playerCommands.filter(c =>
    c.name.toLowerCase().includes(q) ||
    (c.category && c.category.toLowerCase().includes(q)) ||
    c.desc.toLowerCase().includes(q) ||
    (c.options && c.options.toLowerCase().includes(q))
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

const poolBoxes = document.querySelectorAll("details.pool-box");

poolBoxes.forEach(box => {
  box.addEventListener("toggle", () => {
    if (!box.open) return;
    poolBoxes.forEach(other => {
      if (other !== box) other.open = false;
    });
  });
});

document.addEventListener("click", event => {
  poolBoxes.forEach(box => {
    if (box.open && !box.contains(event.target)) {
      box.open = false;
    }
  });
});
