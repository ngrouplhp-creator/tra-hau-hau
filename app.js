(function () {
  "use strict";

  const DATA = window.HAU_HAU_DATA;
  const STORAGE_CART_KEY = "trahauhau_bobo_cart_v1";

  const state = {
    activeCategory: "tra-trai-cay",
    searchQuery: "",
    cart: loadJson(STORAGE_CART_KEY, []),
    deliveryMode: "delivery",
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

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.classList.remove("show");
    }, 2600);
  }

  // --- Featured Grid (.pgrid) ---
  function renderFeatured() {
    const grid = document.getElementById("featuredGrid");
    const featured = DATA.items.filter((i) => i.featured).slice(0, 8);
    grid.innerHTML = featured
      .map(
        (item) => `
      <article class="pcard">
        <a class="pcard-img" href="#thuc-don" data-open-item="${item.id}" tabindex="-1" aria-hidden="true">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          ${item.badge ? `<span class="pcard-off">${item.badge}</span>` : ""}
        </a>
        <div class="pcard-b">
          <h3><a href="#thuc-don" data-open-item="${item.id}">${item.name}</a></h3>
          <p>${item.desc}</p>
          <div class="pcard-f">
            <span class="price">${formatVnd(item.price)}</span>
            <button type="button" class="btn btn-primary btn-sm" data-open-item="${item.id}">Chọn mua</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  // --- Category Tabs (.tabs) ---
  function renderCategoryTabs() {
    const container = document.getElementById("categoryTabs");
    container.innerHTML = DATA.categories
      .map((cat) => {
        const active = state.activeCategory === cat.id;
        return `
          <button type="button" class="tab" role="tab" aria-selected="${active ? "true" : "false"}" data-cat="${cat.id}">
            ${cat.label}
          </button>
        `;
      })
      .join("");
  }

  // --- Menu List (.dish-row) ---
  function renderMenu() {
    const container = document.getElementById("menuContainer");
    const q = normalizeText(state.searchQuery.trim());

    const filtered = DATA.items.filter((item) => {
      const matchCat = q ? true : state.activeCategory === "all" || item.category === state.activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return normalizeText(`${item.name} ${item.subGroup} ${item.desc}`).includes(q);
    });

    if (!filtered.length) {
      container.innerHTML = `<p class="muted" style="padding:24px 0;">Không tìm thấy món phù hợp với "${escapeHtml(state.searchQuery)}".</p>`;
      return;
    }

    const groupsMap = new Map();
    filtered.forEach((item) => {
      if (!groupsMap.has(item.subGroup)) groupsMap.set(item.subGroup, []);
      groupsMap.get(item.subGroup).push(item);
    });

    let html = "";
    groupsMap.forEach((items, groupName) => {
      const hasUpSize = items.some((i) => {
        const cfg = DATA.optionConfigs[i.customType];
        return cfg && cfg.sizes && cfg.sizes.length > 1;
      });
      html += `
        <div>
          <h3 class="menu-group-ttl">
            <span>${groupName}</span>
            ${hasUpSize ? `<small>Up Size L +10k</small>` : ""}
          </h3>
          ${items
            .map(
              (item) => `
            <div class="dish-row">
              <h3>
                <a href="#chon" data-open-item="${item.id}">${item.name}</a>
                ${item.tag ? `<span class="v">${item.tag}</span>` : ""}
              </h3>
              <span class="pr">${formatVnd(item.price)}</span>
              <p>${item.desc}</p>
              <button type="button" class="btn btn-ghost btn-sm dish-buy" data-open-item="${item.id}">Chọn mua</button>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    });

    container.innerHTML = html;
  }

  // --- Customizer Modal (.optdlg) ---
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
    document.getElementById("custBasePrice").textContent = formatVnd(item.price);
    document.getElementById("custNote").value = "";
    document.getElementById("custQtyVal").textContent = "1";

    renderCustomizerOptions();
    updateCustomizerTotal();
    document.getElementById("customizerModal").hidden = false;
  }

  function renderCustomizerOptions() {
    const { item, sizeId, sugar, ice, temp, flavor, variantId, toppings } = state.customizer;
    const cfg = DATA.optionConfigs[item.customType] || DATA.optionConfigs.snack;
    const box = document.getElementById("custOptionsContainer");
    let html = "";

    if (cfg.variants && cfg.variants.length) {
      html += `<div class="opt"><span class="opt-lbl">Chọn phần Combo</span><div class="ochips">
        ${cfg.variants.map((v) => `<button type="button" class="ochip-btn ${variantId === v.id ? "on" : ""}" data-opt="variant" data-val="${v.id}">${v.label}</button>`).join("")}
      </div></div>`;
    }
    if (cfg.temps && cfg.temps.length) {
      html += `<div class="opt"><span class="opt-lbl">Cách pha</span><div class="ochips">
        ${cfg.temps.map((t) => `<button type="button" class="ochip-btn ${temp === t ? "on" : ""}" data-opt="temp" data-val="${t}">${t}</button>`).join("")}
      </div></div>`;
    }
    if (cfg.flavors && cfg.flavors.length) {
      html += `<div class="opt"><span class="opt-lbl">Chọn vị</span><div class="ochips">
        ${cfg.flavors.map((f) => `<button type="button" class="ochip-btn ${flavor === f ? "on" : ""}" data-opt="flavor" data-val="${f}">${f}</button>`).join("")}
      </div></div>`;
    }
    if (cfg.sizes && cfg.sizes.length) {
      html += `<div class="opt"><span class="opt-lbl">Size</span><div class="ochips">
        ${cfg.sizes.map((s) => `<button type="button" class="ochip-btn ${sizeId === s.id ? "on" : ""}" data-opt="size" data-val="${s.id}">${s.label}${s.price ? " +" + formatVnd(s.price) : ""}</button>`).join("")}
      </div></div>`;
    }
    if (cfg.sugars && cfg.sugars.length) {
      html += `<div class="opt"><span class="opt-lbl">Mức đường</span><div class="ochips">
        ${cfg.sugars.map((sg) => `<button type="button" class="ochip-btn ${sugar === sg ? "on" : ""}" data-opt="sugar" data-val="${sg}">${sg}</button>`).join("")}
      </div></div>`;
    }
    if (cfg.ices && cfg.ices.length && temp !== "Nóng") {
      html += `<div class="opt"><span class="opt-lbl">Mức đá</span><div class="ochips">
        ${cfg.ices.map((ic) => `<button type="button" class="ochip-btn ${ice === ic ? "on" : ""}" data-opt="ice" data-val="${ic}">${ic}</button>`).join("")}
      </div></div>`;
    }
    if (cfg.toppings && cfg.toppings.length) {
      html += `<div class="opt"><span class="opt-lbl">Topping thêm</span><div class="ochips">
        ${cfg.toppings.map((tp) => `<button type="button" class="ochip-btn ${toppings.includes(tp.id) ? "on" : ""}" data-opt="topping" data-val="${tp.id}">${tp.label} +${formatVnd(tp.price)}</button>`).join("")}
      </div></div>`;
    }
    box.innerHTML = html;
  }

  function computeUnitPrice() {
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
    const sum = computeUnitPrice() * state.customizer.qty;
    document.getElementById("custAddBtn").textContent = `Thêm vào giỏ · ${formatVnd(sum)}`;
  }

  function addCurrentToCart(openCartAfter) {
    const { item, qty, sizeId, sugar, ice, temp, flavor, variantId, toppings } = state.customizer;
    if (!item) return;
    const cfg = DATA.optionConfigs[item.customType] || DATA.optionConfigs.snack;
    const note = document.getElementById("custNote").value.trim();
    const unitPrice = computeUnitPrice();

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
      const tNames = toppings.map((id) => cfg.toppings.find((t) => t.id === id)?.label).filter(Boolean);
      if (tNames.length) parts.push("+ " + tNames.join(", "));
    }
    if (note) parts.push(`Ghi chú: "${note}"`);

    const signature = JSON.stringify({ id: item.id, sizeId, sugar, ice: temp === "Nóng" ? "" : ice, temp, flavor, variantId, toppings: [...toppings].sort(), note });
    const existing = state.cart.find((c) => c.signature === signature);
    if (existing) existing.qty += qty;
    else state.cart.push({ signature, itemId: item.id, name: item.name, meta: parts.join(" · "), unitPrice, qty });

    saveCart();
    updateCartBadge();
    document.getElementById("customizerModal").hidden = true;
    if (openCartAfter) openCartModal();
    else showToast(`Đã thêm ${qty} × ${item.name} vào giỏ`);
  }

  // --- Cart Modal ---
  function getCartTotals() {
    const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    const free = subtotal >= DATA.shop.freeShipThreshold;
    const shipFee = state.deliveryMode === "delivery" && subtotal > 0 && !free ? DATA.shop.shipFee : 0;
    return { subtotal, count, free, remaining: Math.max(0, DATA.shop.freeShipThreshold - subtotal), shipFee, total: subtotal + shipFee };
  }

  function updateCartBadge() {
    const { count } = getCartTotals();
    const el = document.getElementById("headerCartCount");
    el.textContent = String(count);
    el.hidden = count === 0;
  }

  function openCartModal() {
    renderCartModal();
    document.getElementById("cartModal").hidden = false;
  }

  function buildTimeOptions() {
    let opts = `<option value="Càng sớm càng tốt">Càng sớm càng tốt (20–30 phút)</option>`;
    for (let h = 9; h <= 21; h++) {
      for (const m of ["00", "30"]) {
        if (h === 21 && m === "30") continue;
        const t = `${String(h).padStart(2, "0")}:${m}`;
        opts += `<option value="Nhận lúc ${t}">Nhận lúc ${t}</option>`;
      }
    }
    return opts;
  }

  function renderCartModal() {
    const box = document.getElementById("cartBody");
    const totals = getCartTotals();

    if (!state.cart.length) {
      box.innerHTML = `<div style="text-align:center;padding:28px 0;">
        <p style="font-weight:700;margin-bottom:10px;">Giỏ hàng đang trống</p>
        <button type="button" class="btn btn-primary btn-sm" data-close-modal="cartModal">Chọn món ngay</button>
      </div>`;
      return;
    }

    const shipText = totals.free
      ? "Bạn đã đủ điều kiện Miễn phí giao hàng (bán kính 3 km)!"
      : `Mua thêm ${formatVnd(totals.remaining)} để được miễn phí giao hàng.`;

    box.innerHTML = `
      <div class="cart-ship-note">${shipText}</div>
      <div class="cart-items">
        ${state.cart
          .map(
            (i, idx) => `
          <div class="cl">
            <div>
              <strong>${i.name}</strong>
              <div class="cl-meta">${escapeHtml(i.meta || "Mặc định")}</div>
              <div style="display:flex;gap:12px;align-items:center;">
                <div class="qty">
                  <button type="button" data-c-dec="${idx}">−</button>
                  <span class="qty-n">${i.qty}</span>
                  <button type="button" data-c-inc="${idx}">+</button>
                </div>
                <button type="button" class="cl-x" data-c-del="${idx}">Xóa</button>
              </div>
            </div>
            <strong class="price" style="font-size:19px;">${formatVnd(i.unitPrice * i.qty)}</strong>
          </div>
        `
          )
          .join("")}
      </div>

      <form id="cartOrderForm">
        <div class="radios">
          <div class="radio-card ${state.deliveryMode === "pickup" ? "on" : ""}" data-deliv="pickup">
            <b>Nhận tại quầy</b><small>Pha sẵn đúng giờ hẹn</small>
          </div>
          <div class="radio-card ${state.deliveryMode === "delivery" ? "on" : ""}" data-deliv="delivery">
            <b>Giao tận nơi</b><small>Bán kính 3 km (20–30p)</small>
          </div>
        </div>
        <div class="field"><label for="coName">Họ tên *</label><input id="coName" class="input" required placeholder="Nguyễn Văn A"></div>
        <div class="field"><label for="coPhone">Số điện thoại / Zalo *</label><input id="coPhone" type="tel" class="input" required placeholder="0909 123 456"></div>
        ${state.deliveryMode === "delivery" ? `<div class="field"><label for="coAddr">Địa chỉ giao hàng *</label><input id="coAddr" class="input" required placeholder="Số nhà, đường, phường/xã..."></div>` : ""}
        <div class="field"><label for="coTime">Thời gian nhận</label><select id="coTime" class="input">${buildTimeOptions()}</select></div>

        <div class="cart-tot-box">
          <div class="cart-tot-row"><span>Tạm tính (${totals.count} món)</span><span>${formatVnd(totals.subtotal)}</span></div>
          <div class="cart-tot-row"><span>Phí giao hàng</span><span>${state.deliveryMode === "pickup" ? "Nhận tại quầy" : totals.shipFee === 0 ? "Miễn phí" : formatVnd(totals.shipFee)}</span></div>
          <div class="cart-tot-row big"><span>Tổng cộng</span><span>${formatVnd(totals.total)}</span></div>
        </div>

        <button type="submit" class="btn btn-primary" style="width:100%;">Sao chép đơn &amp; Gửi qua Zalo 0937.400.444</button>
      </form>
    `;

    box.querySelectorAll("[data-deliv]").forEach((el) => {
      el.addEventListener("click", () => {
        state.deliveryMode = el.getAttribute("data-deliv");
        renderCartModal();
      });
    });

    document.getElementById("cartOrderForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("coName").value.trim();
      const phone = document.getElementById("coPhone").value.trim();
      const addrEl = document.getElementById("coAddr");
      const addr = addrEl ? addrEl.value.trim() : "Nhận tại quầy Trà Hấu Hấu";
      const time = document.getElementById("coTime").value;
      if (!name || !phone || (state.deliveryMode === "delivery" && !addr)) {
        showToast("Vui lòng điền đủ thông tin nhận hàng.");
        return;
      }

      const lines = [
        "🧋 ĐƠN ĐẶT HÀNG TRÀ HẤU HẤU",
        `Khách: ${name} (${phone})`,
        `Hình thức: ${state.deliveryMode === "pickup" ? "Nhận tại quầy" : "Giao tận nơi"} · ${time}`,
        state.deliveryMode === "delivery" ? `Địa chỉ: ${addr}` : null,
        "--- MÓN ĐÃ CHỌN ---",
        ...state.cart.map((i, idx) => `${idx + 1}. ${i.name} x${i.qty} (${formatVnd(i.unitPrice * i.qty)})${i.meta ? ` [${i.meta}]` : ""}`),
        `Tổng cộng: ${formatVnd(totals.total)}`
      ].filter(Boolean).join("\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lines).catch(() => {});
      }
      state.cart = [];
      saveCart();
      updateCartBadge();
      document.getElementById("cartModal").hidden = true;
      showToast("Đã sao chép đơn hàng! Đang mở Zalo 0937.400.444...");
      window.open(DATA.shop.zaloUrl, "_blank", "noopener");
    });
  }

  // --- Scroll & Header Effects ---
  function initScrollEffects() {
    const hd = document.getElementById("top");
    const prog = document.getElementById("scrollProgress");
    const toTop = document.getElementById("toTopBtn");
    function onScroll() {
      const y = window.scrollY;
      hd.classList.toggle("is-solid", y > 40);
      toTop.classList.toggle("show", y > 500);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.setProperty("--p", max > 0 ? String(Math.min(1, y / max)) : "0");
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // --- Events ---
  function bindEvents() {
    const burger = document.getElementById("burgerBtn");
    const drawer = document.getElementById("drawer");
    burger.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    drawer.querySelectorAll("[data-drawer-link]").forEach((a) => {
      a.addEventListener("click", () => {
        drawer.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      const itemTrigger = e.target.closest("[data-open-item]");
      if (itemTrigger) {
        e.preventDefault();
        openCustomizer(itemTrigger.getAttribute("data-open-item"));
        return;
      }
      const tab = e.target.closest("[data-cat]");
      if (tab) {
        state.activeCategory = tab.getAttribute("data-cat");
        renderCategoryTabs();
        renderMenu();
        return;
      }
      const closeId = e.target.closest("[data-close-modal]")?.getAttribute("data-close-modal");
      if (closeId) document.getElementById(closeId).hidden = true;
    });

    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.hidden = true;
      });
    });

    document.getElementById("custOptionsContainer").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-opt]");
      if (!btn) return;
      const opt = btn.getAttribute("data-opt");
      const val = btn.getAttribute("data-val");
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
    document.getElementById("custAddBtn").addEventListener("click", () => addCurrentToCart(false));
    document.getElementById("custBuyNowBtn").addEventListener("click", () => addCurrentToCart(true));

    document.getElementById("cartBody").addEventListener("click", (e) => {
      const dec = e.target.closest("[data-c-dec]");
      if (dec) {
        const i = Number(dec.getAttribute("data-c-dec"));
        if (state.cart[i].qty > 1) state.cart[i].qty--;
        else state.cart.splice(i, 1);
        saveCart(); updateCartBadge(); renderCartModal();
        return;
      }
      const inc = e.target.closest("[data-c-inc]");
      if (inc) {
        state.cart[Number(inc.getAttribute("data-c-inc"))].qty++;
        saveCart(); updateCartBadge(); renderCartModal();
        return;
      }
      const del = e.target.closest("[data-c-del]");
      if (del) {
        state.cart.splice(Number(del.getAttribute("data-c-del")), 1);
        saveCart(); updateCartBadge(); renderCartModal();
      }
    });

    const search = document.getElementById("menuSearchInput");
    const clear = document.getElementById("clearSearchBtn");
    search.addEventListener("input", () => {
      state.searchQuery = search.value;
      clear.hidden = !state.searchQuery;
      renderMenu();
    });
    clear.addEventListener("click", () => {
      search.value = "";
      state.searchQuery = "";
      clear.hidden = true;
      renderMenu();
    });

    ["openCartBtn", "ctaOpenCartBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", openCartModal);
    });
    ["openOriginalMenuBtn", "menuSectionOrigBtn", "footerMenuImgBtn", "drawerMenuImgBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", () => {
        drawer.classList.remove("open");
        document.getElementById("menuImgModal").hidden = false;
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((m) => (m.hidden = true));
      }
    });
  }

  renderFeatured();
  renderCategoryTabs();
  renderMenu();
  updateCartBadge();
  initScrollEffects();
  bindEvents();
})();
