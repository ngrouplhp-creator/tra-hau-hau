(function () {
  "use strict";

  const DATA = window.HAU_HAU_DATA;

  const state = {
    activeCategory: "all",
    searchQuery: ""
  };

  const COLLECTIONS = [
    {
      catId: "tra-trai-cay",
      title: "Trà Trái Cây Tươi",
      subtitle: "17 hương vị · Từ 20k",
      pill: "Thanh mát giải nhiệt",
      image: "./assets/tra-trai-cay.jpg"
    },
    {
      catId: "tra-sua",
      title: "Trà Sữa & Chè Flan",
      subtitle: "16 món · Kem trứng, kem muối",
      pill: "Up Size L +10k",
      image: "./assets/tra-sua-kem.jpg"
    },
    {
      catId: "sua-tuoi-latte",
      title: "Sữa Tươi · Cacao · Latte",
      subtitle: "26 món · Dừa nướng, Oreo",
      pill: "Béo mịn thơm lừng",
      image: "./assets/tra-sua-kem.jpg"
    },
    {
      catId: "nuoc-ep-sua-chua",
      title: "Nước Ép & Sữa Chua",
      subtitle: "22 món · Dưa hấu ép nguyên chất",
      pill: "Tươi ngon mỗi ngày",
      image: "./assets/nuoc-ep-dua-hau.jpg"
    },
    {
      catId: "soda",
      title: "Soda & Đồ Nóng",
      subtitle: "Soda 20k · Cà phê SG 20k–30k",
      pill: "Sảng khoái & Tỉnh táo",
      image: "./assets/sua-chua-soda.jpg"
    },
    {
      catId: "an-vat",
      title: "Ăn Vặt Hấu Hấu",
      subtitle: "Combo chiên 50k–100k · Bánh tráng 10k",
      pill: "Nóng giòn tụ họp",
      image: "./assets/an-vat-combo.jpg"
    }
  ];

  function formatVnd(amount) {
    return Number(amount || 0).toLocaleString("vi-VN") + "đ";
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCategoryLabel(catId) {
    const found = DATA.categories.find((c) => c.id === catId);
    return found ? found.label : "";
  }

  // --- Render Showroom Collections ---
  function renderCollections() {
    const grid = document.getElementById("collectionsGrid");
    grid.innerHTML = COLLECTIONS.map(
      (col) => `
      <article class="collection-card" data-jump-cat="${col.catId}">
        <img src="${col.image}" alt="${col.title}" loading="lazy">
        <div class="collection-overlay">
          <span class="collection-pill">${col.pill}</span>
          <h3>${col.title}</h3>
          <p>${col.subtitle}</p>
        </div>
      </article>
    `
    ).join("");
  }

  // --- Render Featured Best-Sellers ---
  function renderFeatured() {
    const grid = document.getElementById("featuredGrid");
    const featured = DATA.items.filter((i) => i.featured).slice(0, 8);
    grid.innerHTML = featured
      .map((item) => {
        const badgeClass =
          item.badge && /bán chạy|best|đặc sản|signature/i.test(item.badge)
            ? "item-badge is-hot"
            : "item-badge";
        return `
          <article class="feat-card" data-spotlight="${item.id}">
            <div>
              <div class="feat-img-wrap">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                ${item.badge ? `<span class="${badgeClass}">${item.badge}</span>` : ""}
              </div>
              <h3>${item.name}</h3>
              <p>${item.desc}</p>
            </div>
            <div class="feat-foot">
              <span class="price-tag">${formatVnd(item.price)}${item.unit ? "/" + item.unit : ""}</span>
              <span class="view-hint">Xem chi tiết →</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // --- Render Category Tabs ---
  function renderCategoryTabs() {
    const container = document.getElementById("categoryTabs");
    container.innerHTML = DATA.categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? DATA.items.length
            : DATA.items.filter((i) => i.category === cat.id).length;
        const active = state.activeCategory === cat.id ? "active" : "";
        return `
          <button type="button" class="cat-tab ${active}" role="tab" aria-selected="${
            active ? "true" : "false"
          }" data-cat="${cat.id}">
            <span>${cat.icon} ${cat.label}</span>
            <span class="cat-count">${count}</span>
          </button>
        `;
      })
      .join("");
  }

  // --- Render Full Showroom Menu Gallery ---
  function renderMenu() {
    const container = document.getElementById("menuContainer");
    const q = normalizeText(state.searchQuery.trim());

    const filtered = DATA.items.filter((item) => {
      const matchCat = state.activeCategory === "all" || item.category === state.activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const hay = normalizeText(`${item.name} ${item.subGroup} ${item.desc} ${getCategoryLabel(item.category)}`);
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-search">
          <p><strong>Không tìm thấy món phù hợp với "${escapeHtml(state.searchQuery)}"</strong></p>
          <p class="section-sub">Thử tìm tên ngắn hơn như "trà đào", "kem trứng", "sữa chua", "bánh tráng".</p>
          <button type="button" class="btn btn-outline btn-sm" id="resetMenuFilterBtn" style="margin-top:12px;">Xem tất cả thực đơn</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetMenuFilterBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeCategory = "all";
          state.searchQuery = "";
          document.getElementById("menuSearchInput").value = "";
          document.getElementById("clearSearchBtn").hidden = true;
          renderCategoryTabs();
          renderMenu();
        });
      }
      return;
    }

    const groupsMap = new Map();
    filtered.forEach((item) => {
      if (!groupsMap.has(item.subGroup)) {
        groupsMap.set(item.subGroup, []);
      }
      groupsMap.get(item.subGroup).push(item);
    });

    let html = "";
    groupsMap.forEach((items, groupName) => {
      const hasUpSize = items.some((i) => {
        const cfg = DATA.optionConfigs[i.customType];
        return cfg && cfg.sizes && cfg.sizes.length > 1;
      });
      html += `
        <section class="menu-group">
          <div class="menu-group-header">
            <h3>${groupName}</h3>
            ${hasUpSize ? `<span class="upsize-pill">Up Size L +10k</span>` : ""}
          </div>
          <div class="menu-gallery-grid">
            ${items
              .map(
                (item) => `
              <article class="showroom-item-card" data-spotlight="${item.id}">
                <img class="showroom-item-thumb" src="${item.image}" alt="${item.name}" loading="lazy">
                <div class="showroom-item-body">
                  <div class="showroom-item-title">${item.name}</div>
                  <div class="showroom-item-meta">
                    <span class="showroom-item-price">${formatVnd(item.price)}${item.unit ? "/" + item.unit : ""}</span>
                    ${
                      item.tag
                        ? `<span class="tag-mini is-season">${item.tag}</span>`
                        : item.badge
                        ? `<span class="tag-mini">${item.badge}</span>`
                        : ""
                    }
                  </div>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </section>
      `;
    });

    container.innerHTML = html;
  }

  // --- Product Spotlight Modal ---
  function openSpotlight(itemId) {
    const item = DATA.items.find((i) => i.id === itemId);
    if (!item) return;

    const cfg = DATA.optionConfigs[item.customType] || DATA.optionConfigs.snack;
    document.getElementById("spotImg").src = item.image;
    document.getElementById("spotImg").alt = item.name;
    document.getElementById("spotGroup").textContent = item.subGroup;
    document.getElementById("spotTitle").textContent = item.name;
    document.getElementById("spotPrice").textContent =
      formatVnd(item.price) + (item.unit ? " / " + item.unit : "");
    document.getElementById("spotDesc").textContent = item.desc;

    const badgeEl = document.getElementById("spotBadge");
    if (item.badge || item.tag) {
      badgeEl.textContent = item.badge || item.tag;
      badgeEl.hidden = false;
    } else {
      badgeEl.hidden = true;
    }

    const specs = [];
    if (cfg.variants && cfg.variants.length) {
      specs.push(`<div><strong>Các phần:</strong> 50.000đ · 70.000đ · 100.000đ</div>`);
    }
    if (cfg.temps && cfg.temps.length) {
      specs.push(`<div><strong>Cách pha:</strong> ${cfg.temps.join(" / ")}</div>`);
    }
    if (cfg.flavors && cfg.flavors.length) {
      specs.push(`<div><strong>Chọn vị:</strong> ${cfg.flavors.join(" · ")}</div>`);
    }
    if (cfg.sizes && cfg.sizes.length > 1) {
      specs.push(`<div><strong>Size ly:</strong> Size M (chuẩn) · Up Size L (+10.000đ)</div>`);
    }
    if (cfg.sugars && cfg.sugars.length) {
      specs.push(`<div><strong>Mức đường:</strong> ${cfg.sugars.join(" · ")}</div>`);
    }
    if (cfg.ices && cfg.ices.length) {
      specs.push(`<div><strong>Mức đá:</strong> ${cfg.ices.join(" · ")}</div>`);
    }
    if (cfg.toppings && cfg.toppings.length) {
      const topTxt = cfg.toppings.map((t) => `${t.label} (+${formatVnd(t.price)})`).join(" · ");
      specs.push(`<div><strong>Topping thêm:</strong> ${topTxt}</div>`);
    }
    if (!specs.length) {
      specs.push(`<div><strong>Phục vụ:</strong> Chế biến nóng giòn / đóng gói sạch sẽ ngay khi đặt.</div>`);
    }

    document.getElementById("spotSpecs").innerHTML = specs.join("");
    document.getElementById("spotlightModal").hidden = false;
  }

  // --- Events ---
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const spotTrigger = e.target.closest("[data-spotlight]");
      if (spotTrigger) {
        e.preventDefault();
        openSpotlight(spotTrigger.getAttribute("data-spotlight"));
        return;
      }

      const jumpCol = e.target.closest("[data-jump-cat]");
      if (jumpCol) {
        state.activeCategory = jumpCol.getAttribute("data-jump-cat");
        renderCategoryTabs();
        renderMenu();
        document.getElementById("thuc-don").scrollIntoView({ behavior: "smooth" });
        return;
      }

      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        state.activeCategory = catBtn.getAttribute("data-cat");
        renderCategoryTabs();
        renderMenu();
        return;
      }

      const jumpLink = e.target.closest("[data-cat-jump]");
      if (jumpLink) {
        state.activeCategory = jumpLink.getAttribute("data-cat-jump");
        renderCategoryTabs();
        renderMenu();
        return;
      }

      const closeModalId = e.target.closest("[data-close-modal]")?.getAttribute("data-close-modal");
      if (closeModalId) {
        document.getElementById(closeModalId).hidden = true;
      }
    });

    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.hidden = true;
      });
    });

    const searchInput = document.getElementById("menuSearchInput");
    const clearBtn = document.getElementById("clearSearchBtn");
    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      clearBtn.hidden = !state.searchQuery;
      renderMenu();
    });
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.searchQuery = "";
      clearBtn.hidden = true;
      renderMenu();
    });

    ["openOriginalMenuBtn", "bannerMenuImgBtn", "footerMenuImgBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("click", () => {
          document.getElementById("menuImgModal").hidden = false;
        });
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((el) => {
          el.hidden = true;
        });
      }
    });
  }

  // --- Boot ---
  renderCollections();
  renderFeatured();
  renderCategoryTabs();
  renderMenu();
  bindEvents();
})();
