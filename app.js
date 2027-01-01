(function () {
  "use strict";

  const DATA = window.HAU_HAU_DATA;

  const state = {
    activeCategory: "all",
    searchQuery: ""
  };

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

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.hidden = true;
    }, 2800);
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

  // --- Render Full Showroom Menu ---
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
        <div class="empty-search" style="text-align:center;padding:36px;background:#fff;border-radius:16px;border:1px dashed var(--line);">
          <p><strong>Không tìm thấy món phù hợp với "${escapeHtml(state.searchQuery)}"</strong></p>
          <p style="color:var(--mut);margin:6px 0 14px;">Thử tìm tên ngắn hơn như "trà đào", "kem trứng", "sữa chua", "bánh tráng".</p>
          <button type="button" class="btn btn-line" id="resetMenuFilterBtn">Xem tất cả thực đơn</button>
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
                    ${item.tag || item.badge ? `<span class="tag-mini">${item.tag || item.badge}</span>` : ""}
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

  // --- Slider Combo Nhóm ---
  function initGroupSlider() {
    const slider = document.getElementById("gs-home");
    const out = document.getElementById("gsOut");
    if (!slider || !out) return;

    function update() {
      const count = Math.max(1, parseInt(slider.value, 10) || 10);
      out.textContent = `${count} ly`;
      document.querySelectorAll("[data-g-out]").forEach((el) => {
        el.textContent = String(count);
      });
      document.querySelectorAll("[data-p-out]").forEach((el) => {
        const unit = parseInt(el.getAttribute("data-p-out"), 10) || 0;
        el.textContent = formatVnd(unit * count);
      });
    }
    slider.addEventListener("input", update);
    update();
  }

  // --- Phiếu Đặt Nhanh (Ticket) ---
  function initQuickTicket() {
    const form = document.getElementById("quickTicketForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const cat = document.getElementById("tkCategory").value;
      const qty = document.getElementById("tkQty").value || "1";
      const size = document.getElementById("tkSize").value;
      const note = document.getElementById("tkNote").value.trim();

      const msg = [
        "🍉 ĐẶT MÓN TRÀ HẤU HẤU",
        `Nhóm: ${cat}`,
        `Số lượng: ${qty} · ${size}`,
        note ? `Ghi chú: ${note}` : null
      ]
        .filter(Boolean)
        .join("\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).catch(() => {});
      }
      showToast("Đã sao chép phiếu đặt! Đang mở Zalo 0937.400.444...");
      window.open(DATA.shop.zaloUrl, "_blank", "noopener");
    });
  }

  // --- Quotes Tabs ---
  function initQuotes() {
    const box = document.querySelector("[data-quotes]");
    if (!box) return;
    box.querySelectorAll(".quote-tabs button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = btn.getAttribute("data-q");
        box.querySelectorAll("blockquote").forEach((bq) => {
          bq.hidden = bq.getAttribute("data-q") !== q;
        });
        box.querySelectorAll(".quote-tabs button").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
      });
    });
  }

  // --- Bind Events ---
  function bindEvents() {
    const burger = document.getElementById("burgerBtn");
    const drawer = document.getElementById("drawer");
    const drawerClose = document.getElementById("drawerCloseBtn");

    function setDrawer(open) {
      drawer.hidden = !open;
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("noscroll", open);
    }
    if (burger && drawer) {
      burger.addEventListener("click", () => setDrawer(true));
      drawerClose.addEventListener("click", () => setDrawer(false));
      drawer.querySelectorAll("[data-drawer-close]").forEach((a) => {
        a.addEventListener("click", () => setDrawer(false));
      });
    }

    document.addEventListener("click", (e) => {
      const spot = e.target.closest("[data-spotlight]");
      if (spot) {
        e.preventDefault();
        openSpotlight(spot.getAttribute("data-spotlight"));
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

      const closeId = e.target.closest("[data-close-modal]")?.getAttribute("data-close-modal");
      if (closeId) {
        document.getElementById(closeId).hidden = true;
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

    ["openOriginalMenuBtn", "featureMenuImgBtn", "footerMenuImgBtn", "drawerMenuImgBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("click", () => {
          if (drawer) setDrawer(false);
          document.getElementById("menuImgModal").hidden = false;
        });
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((el) => {
          el.hidden = true;
        });
        if (drawer && !drawer.hidden) setDrawer(false);
      }
    });
  }

  // --- Boot ---
  renderCategoryTabs();
  renderMenu();
  initGroupSlider();
  initQuickTicket();
  initQuotes();
  bindEvents();
})();
