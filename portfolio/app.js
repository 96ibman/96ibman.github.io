(function () {
  const sections = window.PORTFOLIO_SECTIONS || [];
  const mainEl = document.getElementById("portfolio-main");
  const jumpNav = document.getElementById("portfolio-jump-nav");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalImg = document.getElementById("modal-img");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalTitle = document.getElementById("modal-title");
  const modalDetails = document.getElementById("modal-details");
  const modalTags = document.getElementById("modal-tags");
  const modalLinks = document.getElementById("modal-links");
  const modalClose = document.getElementById("modal-close");

  function createLinkEl(link) {
    const a = document.createElement("a");
    a.className = "btn-link" + (link.primary ? " primary" : "");
    a.href = link.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = link.label + " ↗";
    a.addEventListener("click", (e) => e.stopPropagation());
    return a;
  }

  function openModal(item) {
    modalImg.src = item.image;
    modalImg.alt = item.title;
    modalSubtitle.textContent = item.subtitle;
    modalTitle.textContent = item.title;
    modalDetails.textContent = item.details || item.summary;

    modalTags.innerHTML = "";
    (item.tags || []).forEach((t) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = t;
      modalTags.appendChild(span);
    });

    modalLinks.innerHTML = "";
    (item.links || []).forEach((link) => {
      modalLinks.appendChild(createLinkEl(link));
    });

    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
      closeModal();
    }
  });

  sections.forEach((section) => {
    if (jumpNav) {
      const navLink = document.createElement("a");
      navLink.href = "#" + section.id;
      navLink.textContent = section.title;
      jumpNav.appendChild(navLink);
    }

    const secEl = document.createElement("section");
    secEl.className = "portfolio-section";
    secEl.id = section.id;

    const header = document.createElement("div");
    header.className = "section-header";

    const h2 = document.createElement("h2");
    h2.textContent = section.title;

    const desc = document.createElement("p");
    desc.className = "section-desc";
    desc.textContent = section.description;

    header.appendChild(h2);
    header.appendChild(desc);
    secEl.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "cards-grid" + (section.items.length <= 2 ? " single-col-limit" : "");

    section.items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", "View details for " + item.title);

      const media = document.createElement("div");
      media.className = "card-media";
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title;
      img.loading = "lazy";
      media.appendChild(img);

      const body = document.createElement("div");
      body.className = "card-body";

      const sub = document.createElement("div");
      sub.className = "card-subtitle";
      sub.textContent = item.subtitle;

      const title = document.createElement("h3");
      title.className = "card-title";
      title.textContent = item.title;

      const summary = document.createElement("p");
      summary.className = "card-summary";
      summary.textContent = item.summary;

      const tagsWrap = document.createElement("div");
      tagsWrap.className = "card-tags";
      (item.tags || []).forEach((t) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = t;
        tagsWrap.appendChild(span);
      });

      const actions = document.createElement("div");
      actions.className = "card-actions";
      (item.links || []).forEach((link) => {
        actions.appendChild(createLinkEl(link));
      });

      body.appendChild(sub);
      body.appendChild(title);
      body.appendChild(summary);
      body.appendChild(tagsWrap);
      body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);

      card.addEventListener("click", () => openModal(item));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(item);
        }
      });

      grid.appendChild(card);
    });

    secEl.appendChild(grid);
    mainEl.appendChild(secEl);
  });
})();
