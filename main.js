const grid = document.querySelector(".species-grid");
const modal = document.getElementById("species-modal");
const modalBody = modal?.querySelector(".modal-body");
const yearEl = document.getElementById("year");

if (yearEl) yearEl.textContent = new Date().getFullYear();

function statusClass(status) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

function renderCard(species) {
  const article = document.createElement("article");
  article.className = "species-card";
  article.setAttribute("role", "listitem");
  article.style.setProperty("--card-accent", species.color);
  article.innerHTML = `
    <div class="card-visual" aria-hidden="true">${species.emoji}</div>
    <div class="card-body">
      <span class="status-badge ${statusClass(species.status)}">${species.status}</span>
      <h3>${species.name}</h3>
      <p class="latin">${species.latin}</p>
      <p class="card-meta"><strong>${species.population}</strong> · ${species.region}</p>
      <button type="button" class="card-link" data-id="${species.id}">Read more</button>
    </div>
  `;
  return article;
}

function openModal(species) {
  if (!modal || !modalBody) return;
  modalBody.innerHTML = `
    <div class="modal-header" style="--card-accent: ${species.color}">
      <span class="modal-emoji" aria-hidden="true">${species.emoji}</span>
      <div>
        <span class="status-badge ${statusClass(species.status)}">${species.status}</span>
        <h2 id="modal-title">${species.name}</h2>
        <p class="latin">${species.latin}</p>
      </div>
    </div>
    <dl class="modal-facts">
      <div><dt>Population</dt><dd>${species.population}</dd></div>
      <div><dt>Region</dt><dd>${species.region}</dd></div>
      <div><dt>Habitat</dt><dd>${species.habitat}</dd></div>
      <div><dt>Primary threats</dt><dd>${species.threats.join(", ")}</dd></div>
    </dl>
    <p class="modal-summary">${species.summary}</p>
  `;
  modal.showModal();
}

if (grid && typeof SPECIES !== "undefined") {
  SPECIES.forEach((s) => grid.appendChild(renderCard(s)));

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".card-link");
    if (!btn) return;
    const species = SPECIES.find((s) => s.id === btn.dataset.id);
    if (species) openModal(species);
  });
}

modal?.querySelector(".modal-close")?.addEventListener("click", () => modal.close());
modal?.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

const navToggle = document.querySelector(".nav-toggle");
const mobileMenu = document.getElementById("mobile-menu");

navToggle?.addEventListener("click", () => {
  const open = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!open));
  navToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  if (mobileMenu) mobileMenu.hidden = open;
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.hidden = true;
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Open menu");
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const id = anchor.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
