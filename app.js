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

function renderCommands(filter = "") {
  const q = filter.trim().toLowerCase();
  const matches = COMMANDS.filter(c =>
    c.name.toLowerCase().includes(q) ||
    (c.category && c.category.toLowerCase().includes(q)) ||
    c.desc.toLowerCase().includes(q) ||
    c.options.toLowerCase().includes(q)
  );
  document.getElementById("cmdList").innerHTML = matches.length
    ? matches.map(c => `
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
    : `<div class="card"><p>No matching commands found.</p></div>`;
}

document.getElementById("cmdSearch").addEventListener("input", e => renderCommands(e.target.value));
renderCommands();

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