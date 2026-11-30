const links = Array.isArray(window.PORTAL_LINKS) ? window.PORTAL_LINKS : [];
const grid = document.querySelector("#resource-grid");
const filters = document.querySelector("#category-filters");
const search = document.querySelector("#resource-search");
const emptyState = document.querySelector("#empty-state");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

let activeCategory = "All";

function getDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function makeCard(link) {
  const card = document.createElement("a");
  card.className = "resource-card";
  card.href = link.url;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.setAttribute("aria-label", `${link.title} (opens in a new tab)`);

  const topLine = document.createElement("div");
  topLine.className = "resource-topline";

  const category = document.createElement("span");
  category.className = "resource-category";
  category.textContent = link.category;

  const arrow = document.createElement("span");
  arrow.className = "external-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";

  const title = document.createElement("h3");
  title.textContent = link.title;

  const description = document.createElement("p");
  description.textContent = link.description;

  const domain = document.createElement("span");
  domain.className = "resource-domain";
  domain.textContent = getDomain(link.url);

  topLine.append(category, arrow);
  card.append(topLine, title, description, domain);

  return card;
}

function renderLinks() {
  const query = search.value.trim().toLowerCase();
  const visibleLinks = links.filter((link) => {
    const matchesCategory =
      activeCategory === "All" || link.category === activeCategory;
    const searchableText =
      `${link.title} ${link.description} ${link.category}`.toLowerCase();
    return matchesCategory && searchableText.includes(query);
  });

  grid.replaceChildren(...visibleLinks.map(makeCard));
  emptyState.hidden = visibleLinks.length > 0;
}

function renderFilters() {
  const categories = ["All", ...new Set(links.map((link) => link.category))];

  const buttons = categories.map((category) => {
    const button = document.createElement("button");
    button.className = `filter-button${category === activeCategory ? " active" : ""}`;
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));

    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderLinks();
    });

    return button;
  });

  filters.replaceChildren(...buttons);
}

search.addEventListener("input", renderLinks);

navToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderFilters();
renderLinks();
