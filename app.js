(function () {
  "use strict";

  const DATA = window.HAU_HAU_DATA;
  const STORAGE_CART_KEY = "trahauhau_cart_v1";
  const STORAGE_ORDERS_KEY = "trahauhau_orders_v1";

  const state = {
    activeCategory: "all",
    searchQuery: "",
    cart: loadJson(STORAGE_CART_KEY, []),
    orders: loadJson(STORAGE_ORDERS_KEY, []),
    deliveryMode: "delivery", // "pickup" | "delivery"
    paymentMethod: "cash",
    customizer: {
      item: null,
      qty: 1,
      sizeId: "M",
      sugar: "",
      ice: "",
      temp: "Đá",
      flavor: "",
      variantId: "50k",
      toppings: []
    }
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(state.cart));
    } catch {}
  }

  function saveOrders() {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(state.orders));
    } catch {}
  }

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
    }, 2600);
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
          <article class="feat-card" data-open-item="${item.id}">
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
              <button type="button" class="btn btn-primary btn-sm" data-open-item="${item.id}">Chọn mua</button>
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

  // --- Render Full Menu Grouped ---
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

    // Group by subGroup while preserving menu order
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
          <div class="menu-list-grid">
            ${items
              .map((item) => {
                const isSnack = item.customType === "snack";
                const btnLabel = isSnack ? "+ Thêm" : "Chọn món";
                return `
                  <article class="menu-row-card" data-open-item="${item.id}">
                    <div class="menu-row-left">
                      <img class="menu-row-thumb" src="${item.image}" alt="${item.name}" loading="lazy">
                      <div class="menu-row-info">
                        <div class="menu-row-title">
                          <span>${item.name}</span>
                          ${item.tag ? `<span class="tag-mini is-season">${item.tag}</span>` : ""}
                          ${item.badge ? `<span class="tag-mini">${item.badge}</span>` : ""}
                        </div>
                        <p class="menu-row-desc">${item.desc}</p>
                      </div>
                    </div>
                    <div class="menu-row-right">
                      <div class="menu-row-price">
                        <strong>${formatVnd(item.price)}</strong>
                        ${item.unit ? `<small>/${item.unit}</small>` : ""}
                      </div>
                      <button type="button" class="btn-select-item" data-open-item="${item.id}">${btnLabel}</button>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    });

    container.innerHTML = html;
  }

  // --- Customizer Modal ---
  function openCustomizer(itemId) {
    const item = DATA.items.find((i) => i.id === itemId);
    if (!item) return;

    const cfg = DATA.optionConfigs[item.customType] || DATA.optionConfigs.snack;
    state.customizer = {
      item,
      qty: 1,
      sizeId: cfg.sizes && cfg.sizes.length ? cfg.sizes[0].id : "",
      sugar: cfg.sugars && cfg.sugars.length ? cfg.sugars[0] : "",
      ice: cfg.ices && cfg.ices.length ? cfg.ices[0] : "",
      temp: cfg.temps && cfg.temps.length ? cfg.temps[0] : "",
      flavor: cfg.flavors && cfg.flavors.length ? cfg.flavors[0] : "",
      variantId: cfg.variants && cfg.variants.length ? cfg.variants[0].id : "",
      toppings: []
    };

    document.getElementById("custImg").src = item.image;
    document.getElementById("custImg").alt = item.name;
    document.getElementById("custCat").textContent = item.subGroup;
    document.getElementById("custTitle").textContent = item.name;
    document.getElementById("custDesc").textContent = item.desc;
    document.getElementById("custBasePrice").textContent =
      formatVnd(item.price) + (item.unit ? " / " + item.unit : "");
    document.getElementById("custNote").value = "";
    document.getElementById("custQtyVal").textContent = "1";

    renderCustomizerOptions();
    updateCustomizerTotal();

    const modal = document.getElementById("customizerModal");
    modal.hidden = false;
  }

  function renderCustomizerOptions() {
    const { item, sizeId, sugar, ice, temp, flavor, variantId, toppings } = state.customizer;
    const cfg = DATA.optionConfigs[item.customType] || DATA.optionConfigs.snack;
    const box = document.getElementById("custOptionsContainer");
    let html = "";

    // Combo variants (50k / 70k / 100k)
    if (cfg.variants && cfg.variants.length) {
      html += `
        <div class="cust-group">
          <span class="cust-label">Chọn phần Combo</span>
          <div class="chip-row">
            ${cfg.variants
              .map(
                (v) => `
              <button type="button" class="opt-chip ${variantId === v.id ? "selected" : ""}" data-opt="variant" data-val="${v.id}">
                ${v.label}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    // Hot or Cold toggle (Cacao Đá / Nóng)
    if (cfg.temps && cfg.temps.length) {
      html += `
        <div class="cust-group">
          <span class="cust-label">Cách pha</span>
          <div class="chip-row">
            ${cfg.temps
              .map(
                (t) => `
              <button type="button" class="opt-chip ${temp === t ? "selected" : ""}" data-opt="temp" data-val="${t}">
                ${t}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    // Flavor selector (Latte Nóng: Dâu / Đào / Xoài / Việt Quất)
    if (cfg.flavors && cfg.flavors.length) {
      html += `
        <div class="cust-group">
          <span class="cust-label">Chọn vị Latte Nóng</span>
          <div class="chip-row">
            ${cfg.flavors
              .map(
                (f) => `
              <button type="button" class="opt-chip ${flavor === f ? "selected" : ""}" data-opt="flavor" data-val="${f}">
                ${f}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    // Size selector
    if (cfg.sizes && cfg.sizes.length) {
      html += `
        <div class="cust-group">
          <span class="cust-label">Chọn Size</span>
          <div class="chip-row">
            ${cfg.sizes
              .map(
                (s) => `
              <button type="button" class="opt-chip ${sizeId === s.id ? "selected" : ""}" data-opt="size" data-val="${s.id}">
                ${s.label}${s.price ? " +" + formatVnd(s.price) : ""}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    // Sugar selector
    if (cfg.sugars && cfg.sugars.length) {
      html += `
        <div class="cust-group">
          <span class="cust-label">Mức đường</span>
          <div class="chip-row">
            ${cfg.sugars
              .map(
                (sg) => `
              <button type="button" class="opt-chip ${sugar === sg ? "selected" : ""}" data-opt="sugar" data-val="${sg}">
                ${sg}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    // Ice selector (hidden when temp === "Nóng")
    if (cfg.ices && cfg.ices.length && temp !== "Nóng") {
      html += `
        <div class="cust-group">
          <span class="cust-label">Mức đá</span>
          <div class="chip-row">
            ${cfg.ices
              .map(
                (ic) => `
              <button type="button" class="opt-chip ${ice === ic ? "selected" : ""}" data-opt="ice" data-val="${ic}">
                ${ic}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    // Toppings
    if (cfg.toppings && cfg.toppings.length) {
      html += `
        <div class="cust-group">
          <span class="cust-label">Topping thêm (chọn nhiều)</span>
          <div class="chip-row">
            ${cfg.toppings
              .map((tp) => {
                const active = toppings.includes(tp.id);
                return `
                  <button type="button" class="opt-chip ${active ? "selected" : ""}" data-opt="topping" data-val="${tp.id}">
                    ${tp.label} +${formatVnd(tp.price)}
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }

    box.innerHTML = html;
  }

  function computeCustomizerUnitPrice() {
    const { item, sizeId, variantId, toppings } = state.customizer;
    if (!item) return 0;
    const cfg = DATA.optionConfigs[item.customType] || DATA.optionConfigs.snack;
    let total = item.price;

    if (cfg.sizes && sizeId) {
      const sz = cfg.sizes.find((s) => s.id === sizeId);
      if (sz) total += sz.price;
    }
    if (cfg.variants && variantId) {
      const vr = cfg.variants.find((v) => v.id === variantId);
      if (vr) total += vr.price;
    }
    if (cfg.toppings && toppings.length) {
      toppings.forEach((tid) => {
        const tp = cfg.toppings.find((t) => t.id === tid);
        if (tp) total += tp.price;
      });
    }
    return total;
  }

  function updateCustomizerTotal() {
    const unit = computeCustomizerUnitPrice();
    const sum = unit * state.customizer.qty;
    document.getElementById("custAddBtn").textContent = `Thêm vào giỏ · ${formatVnd(sum)}`;
  }

  function addCurrentCustomizerToCart(openCartAfter) {
    const { item, qty, sizeId, sugar, ice, temp, flavor, variantId, toppings } = state.customizer;
    if (!item) return;

    const cfg = DATA.optionConfigs[item.customType] || DATA.optionConfigs.snack;
    const note = document.getElementById("custNote").value.trim();
    const unitPrice = computeCustomizerUnitPrice();

    // Build readable meta parts
    const parts = [];
    if (cfg.variants && variantId) {
      const vr = cfg.variants.find((v) => v.id === variantId);
      if (vr) parts.push(vr.label);
    }
    if (cfg.temps && temp) parts.push(temp);
    if (cfg.flavors && flavor) parts.push("Vị " + flavor);
    if (cfg.sizes && sizeId) {
      const sz = cfg.sizes.find((s) => s.id === sizeId);
      if (sz) parts.push(sz.label);
    }
    if (cfg.sugars && sugar) parts.push("Đường " + sugar);
    if (cfg.ices && ice && temp !== "Nóng") parts.push(ice);
    if (cfg.toppings && toppings.length) {
      const tNames = toppings
        .map((id) => {
          const f = cfg.toppings.find((t) => t.id === id);
          return f ? f.label : "";
        })
        .filter(Boolean);
      if (tNames.length) parts.push("+ " + tNames.join(", "));
    }
    if (note) parts.push(`Ghi chú: "${note}"`);

    const signature = JSON.stringify({
      id: item.id,
      sizeId,
      sugar,
      ice: temp === "Nóng" ? "" : ice,
      temp,
      flavor,
      variantId,
      toppings: [...toppings].sort(),
      note
    });

    const existing = state.cart.find((c) => c.signature === signature);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        signature,
        itemId: item.id,
        name: item.name,
        image: item.image,
        meta: parts.join(" · "),
        unitPrice,
        qty
      });
    }

    saveCart();
    updateCartBadges();
    document.getElementById("customizerModal").hidden = true;

    if (openCartAfter) {
      openCartDrawer();
    } else {
      showToast(`Đã thêm ${qty} × ${item.name} vào giỏ`);
    }
  }

  // --- Cart & Checkout ---
  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const qualifiesFree = subtotal >= DATA.shop.freeShipThreshold;
    let shipFee = 0;
    if (state.deliveryMode === "delivery" && subtotal > 0 && !qualifiesFree) {
      shipFee = DATA.shop.shipFee;
    }
    return {
      subtotal,
      count,
      qualifiesFree,
      remainingForFree: Math.max(0, DATA.shop.freeShipThreshold - subtotal),
      shipFee,
      total: subtotal + shipFee
    };
  }

  function updateCartBadges() {
    const { count, total } = getCartTotals();
    document.getElementById("headerCartCount").textContent = String(count);

    const mobileBar = document.getElementById("mobileCartBar");
    if (count > 0) {
      mobileBar.hidden = false;
      document.getElementById("mobileCartCount").textContent = `${count} món trong giỏ`;
      document.getElementById("mobileCartHint").textContent = "Bấm để xem & đặt đơn";
      document.getElementById("mobileCartTotal").textContent = formatVnd(total);
    } else {
      mobileBar.hidden = true;
    }
  }

  function buildTimeSlotOptions() {
    const slots = [`<option value="Càng sớm càng tốt (20–30 phút)">Càng sớm càng tốt (20–30 phút)</option>`];
    for (let h = 9; h <= 21; h++) {
      for (const m of ["00", "30"]) {
        if (h === 21 && m === "30") continue;
        const label = `${String(h).padStart(2, "0")}:${m}`;
        slots.push(`<option value="Hẹn nhận lúc ${label}">Hẹn nhận lúc ${label}</option>`);
      }
    }
    return slots.join("");
  }

  function openCartDrawer() {
    renderCartDrawer();
    document.getElementById("cartDrawer").hidden = false;
  }

  function renderCartDrawer() {
    const body = document.getElementById("cartDrawerBody");
    const totals = getCartTotals();

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <p style="font-size:2.2rem;margin:0 0 8px;">🍉</p>
          <p><strong>Giỏ hàng Trà Hấu Hấu đang trống</strong></p>
          <p>Chọn ly trà trái cây hoặc món ăn vặt yêu thích để bắt đầu nhé!</p>
          <button type="button" class="btn btn-primary btn-sm" id="emptyExploreBtn" style="margin-top:10px;">Chọn món ngay</button>
        </div>
      `;
      document.getElementById("emptyExploreBtn").addEventListener("click", () => {
        document.getElementById("cartDrawer").hidden = true;
        document.getElementById("thuc-don").scrollIntoView({ behavior: "smooth" });
      });
      return;
    }

    const progressPct = Math.min(100, Math.round((totals.subtotal / DATA.shop.freeShipThreshold) * 100));
    const shipMsg = totals.qualifiesFree
      ? "🎉 Bạn đã đủ điều kiện Miễn phí giao hàng (bán kính 3 km)!"
      : `Mua thêm ${formatVnd(totals.remainingForFree)} để được miễn phí giao hàng.`;

    const itemsHtml = state.cart
      .map(
        (item, idx) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <div class="cart-item-meta">${item.meta || "Mặc định"}</div>
          <div class="cart-item-actions">
            <div class="qty-control">
              <button type="button" data-cart-dec="${idx}" aria-label="Giảm">−</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-inc="${idx}" aria-label="Tăng">+</button>
            </div>
            <button type="button" class="cart-item-remove" data-cart-del="${idx}">Xóa</button>
          </div>
        </div>
        <div class="cart-item-price">${formatVnd(item.unitPrice * item.qty)}</div>
      </div>
    `
      )
      .join("");

    const shipDisplay =
      state.deliveryMode === "pickup"
        ? "Nhận tại quầy"
        : totals.shipFee === 0
        ? "Miễn phí"
        : formatVnd(totals.shipFee);

    body.innerHTML = `
      <div class="ship-progress-box">
        <div class="ship-progress-text">${shipMsg}</div>
        <div class="ship-bar-track">
          <div class="ship-bar-fill" style="width:${progressPct}%"></div>
        </div>
      </div>

      <div class="cart-list">${itemsHtml}</div>

      <form class="checkout-box" id="checkoutForm">
        <h4>Hình thức nhận hàng &amp; Thanh toán</h4>
        <div class="delivery-options">
          <div class="deliv-card ${state.deliveryMode === "pickup" ? "active" : ""}" data-deliv="pickup">
            <strong>Nhận tại quầy</strong>
            <small>Pha sẵn đúng giờ hẹn</small>
          </div>
          <div class="deliv-card ${state.deliveryMode === "delivery" ? "active" : ""}" data-deliv="delivery">
            <strong>Giao tận nơi</strong>
            <small>${DATA.shop.deliveryRadius}</small>
          </div>
        </div>

        <div class="form-field">
          <label for="custNameInput">Tên người nhận *</label>
          <input type="text" id="custNameInput" required placeholder="VD: Minh Anh">
        </div>

        <div class="form-field">
          <label for="custPhoneInput">Số điện thoại / Zalo *</label>
          <input type="tel" id="custPhoneInput" required placeholder="VD: 0909 123 456">
        </div>

        ${
          state.deliveryMode === "delivery"
            ? `
          <div class="form-field">
            <label for="custAddrInput">Địa chỉ giao hàng *</label>
            <input type="text" id="custAddrInput" required placeholder="Số nhà, đường, phường/xã...">
          </div>
        `
            : ""
        }

        <div class="form-field">
          <label for="custTimeSelect">Thời gian nhận</label>
          <select id="custTimeSelect">${buildTimeSlotOptions()}</select>
        </div>

        <div class="form-field">
          <label for="custPaySelect">Phương thức thanh toán</label>
          <select id="custPaySelect">
            <option value="Tiền mặt khi nhận hàng" ${
              state.paymentMethod === "cash" ? "selected" : ""
            }>Tiền mặt khi nhận hàng</option>
            <option value="Chuyển khoản / Quét mã QR" ${
              state.paymentMethod === "bank" ? "selected" : ""
            }>Chuyển khoản / Quét mã QR</option>
          </select>
        </div>

        <div class="summary-rows">
          <div class="summary-row"><span>Tạm tính (${totals.count} món)</span><span>${formatVnd(totals.subtotal)}</span></div>
          <div class="summary-row"><span>Phí giao hàng</span><span>${shipDisplay}</span></div>
          <div class="summary-row total"><span>Tổng cộng</span><span>${formatVnd(totals.total)}</span></div>
        </div>

        <button type="submit" class="btn btn-primary btn-lg">Đặt hàng ngay · ${formatVnd(totals.total)}</button>
        <small style="color:var(--ink-muted);text-align:center;">Hoặc gọi nhanh quầy Trà Hấu Hấu: <strong>${DATA.shop.phoneDisplay}</strong></small>
      </form>
    `;

    // Bind checkout events
    body.querySelectorAll("[data-deliv]").forEach((card) => {
      card.addEventListener("click", () => {
        state.deliveryMode = card.getAttribute("data-deliv");
        renderCartDrawer();
      });
    });

    const form = document.getElementById("checkoutForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleOrderSubmit();
    });
  }

  function handleOrderSubmit() {
    const name = document.getElementById("custNameInput").value.trim();
    const phone = document.getElementById("custPhoneInput").value.trim();
    const addrEl = document.getElementById("custAddrInput");
    const address = addrEl ? addrEl.value.trim() : "Nhận tại quầy Trà Hấu Hấu";
    const timeSlot = document.getElementById("custTimeSelect").value;
    const payment = document.getElementById("custPaySelect").value;

    if (!name || !phone) {
      showToast("Vui lòng nhập tên và số điện thoại nhận hàng.");
      return;
    }
    if (state.deliveryMode === "delivery" && !address) {
      showToast("Vui lòng nhập địa chỉ giao hàng.");
      return;
    }

    const totals = getCartTotals();
    const orderCode = "HH-" + Math.floor(1000 + Math.random() * 9000);
    const order = {
      code: orderCode,
      createdAt: new Date().toLocaleString("vi-VN"),
      customerName: name,
      customerPhone: phone,
      deliveryMode: state.deliveryMode === "pickup" ? "Nhận tại quầy" : "Giao tận nơi",
      address,
      timeSlot,
      payment,
      items: state.cart.map((i) => ({ ...i })),
      subtotal: totals.subtotal,
      shipFee: totals.shipFee,
      total: totals.total,
      status: "Mới đặt"
    };

    state.orders.unshift(order);
    saveOrders();

    state.cart = [];
    saveCart();
    updateCartBadges();

    document.getElementById("cartDrawer").hidden = true;
    showReceiptModal(order);
  }

  function formatOrderForZalo(order) {
    const lines = [
      `🍉 ĐƠN HÀNG ${order.code} - TRÀ HẤU HẤU`,
      `Khách: ${order.customerName} (${order.customerPhone})`,
      `Nhận hàng: ${order.deliveryMode} - ${order.timeSlot}`,
      order.deliveryMode === "Giao tận nơi" ? `Địa chỉ: ${order.address}` : null,
      `Thanh toán: ${order.payment}`,
      `--- CHI TIẾT MÓN ---`,
      ...order.items.map(
        (i, idx) =>
          `${idx + 1}. ${i.name} x${i.qty} (${formatVnd(i.unitPrice * i.qty)})${
            i.meta ? ` [${i.meta}]` : ""
          }`
      ),
      `Tạm tính: ${formatVnd(order.subtotal)}`,
      `Phí giao: ${order.shipFee === 0 ? "Miễn phí" : formatVnd(order.shipFee)}`,
      `TỔNG CỘNG: ${formatVnd(order.total)}`
    ].filter(Boolean);
    return lines.join("\n");
  }

  function showReceiptModal(order) {
    const box = document.getElementById("receiptContent");
    const zaloText = formatOrderForZalo(order);

    box.innerHTML = `
      <div style="text-align:center;margin-bottom:14px;">
        <span style="display:inline-block;padding:4px 12px;border-radius:999px;background:var(--surface-green);color:var(--green);font-weight:800;font-size:0.8rem;">ĐẶT HÀNG THÀNH CÔNG</span>
        <h3 id="receiptTitle" style="margin:8px 0 4px;">Mã đơn: ${order.code}</h3>
        <small style="color:var(--ink-muted);">Cảm ơn ${escapeHtml(order.customerName)}! Quầy Trà Hấu Hấu đã ghi nhận đơn của bạn.</small>
      </div>
      <div class="receipt-box">
        <p style="margin:0 0 6px;font-size:0.88rem;"><strong>Hình thức:</strong> ${order.deliveryMode} · ${order.timeSlot}</p>
        ${
          order.deliveryMode === "Giao tận nơi"
            ? `<p style="margin:0 0 6px;font-size:0.88rem;"><strong>Địa chỉ:</strong> ${escapeHtml(order.address)}</p>`
            : ""
        }
        <p style="margin:0 0 10px;font-size:0.88rem;"><strong>Thanh toán:</strong> ${order.payment}</p>
        <div style="border-top:1px dashed var(--border);padding-top:10px;display:flex;flex-direction:column;gap:6px;">
          ${order.items
            .map(
              (i) => `
            <div style="display:flex;justify-content:space-between;font-size:0.86rem;gap:8px;">
              <span><strong>${i.name}</strong> × ${i.qty}<br><small style="color:var(--ink-muted);">${escapeHtml(i.meta || "")}</small></span>
              <span style="font-weight:700;white-space:nowrap;">${formatVnd(i.unitPrice * i.qty)}</span>
            </div>
          `
            )
            .join("")}
        </div>
        <div style="border-top:1px solid var(--border);margin-top:10px;padding-top:10px;display:flex;justify-content:space-between;font-weight:800;color:var(--brand);font-size:1.05rem;">
          <span>Tổng cộng</span>
          <span>${formatVnd(order.total)}</span>
        </div>
      </div>
      <div class="receipt-actions">
        <button type="button" class="btn btn-primary btn-sm" id="copyAndZaloBtn" style="flex:1;">Sao chép &amp; Gửi qua Zalo 0937.400.444</button>
        <button type="button" class="btn btn-outline btn-sm" data-close-modal="receiptModal">Đóng</button>
      </div>
    `;

    document.getElementById("copyAndZaloBtn").addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(zaloText).catch(() => {});
      }
      showToast("Đã sao chép chi tiết đơn hàng! Đang mở Zalo...");
      window.open(DATA.shop.zaloUrl, "_blank", "noopener");
    });

    document.getElementById("receiptModal").hidden = false;
  }

  // --- Admin Panel (Order Management Preview) ---
  function renderAdminModal() {
    const body = document.getElementById("adminBody");
    const totalRevenue = state.orders.reduce((s, o) => s + o.total, 0);
    const totalDrinks = state.orders.reduce(
      (s, o) => s + o.items.reduce((is, it) => is + it.qty, 0),
      0
    );

    const ordersHtml = state.orders.length
      ? state.orders
          .map(
            (o, idx) => `
          <div class="admin-order-card">
            <div class="admin-order-top">
              <div>
                <strong>${o.code}</strong> · ${escapeHtml(o.customerName)} (${escapeHtml(o.customerPhone)})
                <div style="font-size:0.78rem;color:var(--ink-muted);">${o.createdAt} · ${o.deliveryMode} · ${o.timeSlot}</div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <strong style="color:var(--brand);">${formatVnd(o.total)}</strong>
                <select class="status-select" data-order-status="${idx}" aria-label="Trạng thái đơn ${o.code}">
                  <option value="Mới đặt" ${o.status === "Mới đặt" ? "selected" : ""}>Mới đặt</option>
                  <option value="Đang pha chế" ${o.status === "Đang pha chế" ? "selected" : ""}>Đang pha chế</option>
                  <option value="Đã giao / Hoàn tất" ${o.status === "Đã giao / Hoàn tất" ? "selected" : ""}>Đã giao / Hoàn tất</option>
                </select>
              </div>
            </div>
            <div style="font-size:0.84rem;color:var(--ink);">
              ${o.items
                .map((i) => `${i.name} ×${i.qty}${i.meta ? ` (${escapeHtml(i.meta)})` : ""}`)
                .join(" · ")}
            </div>
          </div>
        `
          )
          .join("")
      : `<p style="text-align:center;color:var(--ink-muted);padding:24px;">Chưa có đơn hàng nào được đặt trong phiên này. Hãy thử đặt một ly để xem đơn hiện tại đây!</p>`;

    body.innerHTML = `
      <div class="admin-kpis">
        <div class="admin-kpi"><span>Tổng đơn đã đặt</span><strong>${state.orders.length}</strong></div>
        <div class="admin-kpi"><span>Số món đã bán</span><strong>${totalDrinks}</strong></div>
        <div class="admin-kpi"><span>Tổng doanh thu</span><strong>${formatVnd(totalRevenue)}</strong></div>
      </div>
      ${ordersHtml}
    `;

    body.querySelectorAll("[data-order-status]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const idx = Number(sel.getAttribute("data-order-status"));
        if (state.orders[idx]) {
          state.orders[idx].status = sel.value;
          saveOrders();
          showToast(`Đã cập nhật ${state.orders[idx].code} → ${sel.value}`);
        }
      });
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // --- Global Event Delegation ---
  function bindEvents() {
    // Open customizer on item click
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-item]");
      if (trigger) {
        e.preventDefault();
        openCustomizer(trigger.getAttribute("data-open-item"));
        return;
      }

      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        state.activeCategory = catBtn.getAttribute("data-cat");
        renderCategoryTabs();
        renderMenu();
        return;
      }

      const jumpCat = e.target.closest("[data-cat-jump]");
      if (jumpCat) {
        state.activeCategory = jumpCat.getAttribute("data-cat-jump");
        renderCategoryTabs();
        renderMenu();
      }

      const closeModalId = e.target.closest("[data-close-modal]")?.getAttribute("data-close-modal");
      if (closeModalId) {
        document.getElementById(closeModalId).hidden = true;
      }

      const closeDrawerId = e.target.closest("[data-close-drawer]")?.getAttribute("data-close-drawer");
      if (closeDrawerId) {
        document.getElementById(closeDrawerId).hidden = true;
      }
    });

    // Backdrop click to close modals/drawers
    document.querySelectorAll(".modal-backdrop, .drawer-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.hidden = true;
      });
    });

    // Customizer options interaction
    document.getElementById("custOptionsContainer").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-opt]");
      if (!chip) return;
      const opt = chip.getAttribute("data-opt");
      const val = chip.getAttribute("data-val");

      if (opt === "size") state.customizer.sizeId = val;
      if (opt === "sugar") state.customizer.sugar = val;
      if (opt === "ice") state.customizer.ice = val;
      if (opt === "temp") state.customizer.temp = val;
      if (opt === "flavor") state.customizer.flavor = val;
      if (opt === "variant") state.customizer.variantId = val;
      if (opt === "topping") {
        const idx = state.customizer.toppings.indexOf(val);
        if (idx >= 0) state.customizer.toppings.splice(idx, 1);
        else state.customizer.toppings.push(val);
      }

      renderCustomizerOptions();
      updateCustomizerTotal();
    });

    document.getElementById("custQtyMinus").addEventListener("click", () => {
      if (state.customizer.qty > 1) {
        state.customizer.qty--;
        document.getElementById("custQtyVal").textContent = String(state.customizer.qty);
        updateCustomizerTotal();
      }
    });

    document.getElementById("custQtyPlus").addEventListener("click", () => {
      if (state.customizer.qty < 30) {
        state.customizer.qty++;
        document.getElementById("custQtyVal").textContent = String(state.customizer.qty);
        updateCustomizerTotal();
      }
    });

    document.getElementById("custAddBtn").addEventListener("click", () => {
      addCurrentCustomizerToCart(false);
    });

    document.getElementById("custBuyNowBtn").addEventListener("click", () => {
      addCurrentCustomizerToCart(true);
    });

    // Cart quantity/remove actions
    document.getElementById("cartDrawerBody").addEventListener("click", (e) => {
      const dec = e.target.closest("[data-cart-dec]");
      if (dec) {
        const idx = Number(dec.getAttribute("data-cart-dec"));
        if (state.cart[idx].qty > 1) state.cart[idx].qty--;
        else state.cart.splice(idx, 1);
        saveCart();
        updateCartBadges();
        renderCartDrawer();
        return;
      }

      const inc = e.target.closest("[data-cart-inc]");
      if (inc) {
        const idx = Number(inc.getAttribute("data-cart-inc"));
        state.cart[idx].qty++;
        saveCart();
        updateCartBadges();
        renderCartDrawer();
        return;
      }

      const del = e.target.closest("[data-cart-del]");
      if (del) {
        const idx = Number(del.getAttribute("data-cart-del"));
        state.cart.splice(idx, 1);
        saveCart();
        updateCartBadges();
        renderCartDrawer();
      }
    });

    // Search input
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

    // Cart / Menu Image / Admin triggers
    ["openCartBtn", "ctaOpenCartBtn", "mobileCartOpenBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", openCartDrawer);
    });

    ["openOriginalMenuBtn", "footerMenuImgBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el)
        el.addEventListener("click", () => {
          document.getElementById("menuImgModal").hidden = false;
        });
    });

    ["openAdminBtn", "footerAdminBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el)
        el.addEventListener("click", () => {
          renderAdminModal();
          document.getElementById("adminModal").hidden = false;
        });
    });

    // Escape closes active overlay
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop, .drawer-backdrop").forEach((el) => {
          el.hidden = true;
        });
      }
    });
  }

  // --- Boot ---
  renderFeatured();
  renderCategoryTabs();
  renderMenu();
  updateCartBadges();
  bindEvents();
})();
