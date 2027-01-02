(function () {
  "use strict";

  const DATA = window.HAU_HAU_DATA;

  // Chỉ hiển thị 6 món có ảnh thật đúng tên món (không dùng ảnh món này cho món khác)
  const VERIFIED_SHOWROOM_IDS = [
    "tra-dao",
    "st-tran-chau-duong-den",
    "latte-matcha-dau",
    "tra-dau-dong-du",
    "tra-vai",
    "ts-truyen-thong"
  ];

  function getCategoryLabel(catId) {
    const found = DATA.categories.find((c) => c.id === catId);
    return found ? found.label : "";
  }

  // --- Showroom 6 Sản Phẩm Đúng Ảnh Thật (.pgrid) ---
  function renderFeatured() {
    const grid = document.getElementById("featuredGrid");
    const items = VERIFIED_SHOWROOM_IDS.map((id) => DATA.items.find((i) => i.id === id)).filter(Boolean);

    grid.innerHTML = items
      .map(
        (item, idx) => `
      <article class="pcard rv" style="--d:${(idx % 3) * 0.08}s">
        <a class="pcard-img" href="#chi-tiet" data-open-item="${item.id}" tabindex="-1" aria-hidden="true">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          ${item.badge ? `<span class="pcard-off">${item.badge}</span>` : ""}
        </a>
        <div class="pcard-b">
          <h3><a href="#chi-tiet" data-open-item="${item.id}">${item.name}</a></h3>
          <p>${item.desc}</p>
          <div class="pcard-f">
            <span class="cat-tag-sub">${getCategoryLabel(item.category)}</span>
            <button type="button" class="btn btn-primary btn-sm" data-open-item="${item.id}">Xem chi tiết</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  // --- Showroom Product Spotlight Modal (Không giá) ---
  function openSpotlight(itemId) {
    const item = DATA.items.find((i) => i.id === itemId);
    if (!item) return;

    const cfg = DATA.optionConfigs[item.customType] || DATA.optionConfigs.snack;
    document.getElementById("spotImg").src = item.image;
    document.getElementById("spotImg").alt = item.name;
    document.getElementById("spotCat").textContent = getCategoryLabel(item.category);
    document.getElementById("spotTitle").textContent = item.name;
    document.getElementById("spotDesc").textContent = item.desc;

    const badgeEl = document.getElementById("spotBadge");
    if (item.badge || item.tag) {
      badgeEl.textContent = item.badge || item.tag;
      badgeEl.hidden = false;
    } else {
      badgeEl.hidden = true;
    }

    const specs = [];
    if (cfg.sizes && cfg.sizes.length > 1) {
      specs.push(`<div><strong>Size ly:</strong> Size M · Size L</div>`);
    }
    if (cfg.sugars && cfg.sugars.length) {
      specs.push(`<div><strong>Mức đường:</strong> ${cfg.sugars.join(" · ")}</div>`);
    }
    if (cfg.ices && cfg.ices.length) {
      specs.push(`<div><strong>Mức đá:</strong> ${cfg.ices.join(" · ")}</div>`);
    }
    if (cfg.toppings && cfg.toppings.length) {
      specs.push(`<div><strong>Topping thêm:</strong> ${cfg.toppings.map((t) => t.label).join(" · ")}</div>`);
    }

    document.getElementById("spotSpecs").innerHTML = specs.join("");
    document.getElementById("spotlightModal").hidden = false;
  }

  // --- Animations: Scroll Reveal, Hero Parallax & Counters ---
  function initAnimations() {
    const hd = document.getElementById("top");
    const prog = document.getElementById("scrollProgress");
    const toTop = document.getElementById("toTopBtn");
    const heroImg = document.getElementById("heroParallaxImg");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function onScroll() {
      const y = window.scrollY;
      hd.classList.toggle("is-solid", y > 40);
      toTop.classList.toggle("show", y > 500);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.setProperty("--p", max > 0 ? String(Math.min(1, y / max)) : "0");
      if (heroImg && !reduced && y < 900) {
        heroImg.style.transform = `translate3d(0, ${Math.round(y * 0.1)}px, 0)`;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    const reveals = document.querySelectorAll(".rv");
    if (!reduced && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }

    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = parseInt(el.getAttribute("data-count"), 10) || 0;
      if (!target || reduced || !("IntersectionObserver" in window)) return;
      const cio = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          cio.disconnect();
          const t0 = performance.now();
          (function step(now) {
            const p = Math.min(1, (now - t0) / 1000);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
          })(t0);
        });
      });
      cio.observe(el);
    });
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
        openSpotlight(itemTrigger.getAttribute("data-open-item"));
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

    ["openOriginalMenuBtn", "headerMenuImgBtn", "showroomMenuImgBtn", "ctaMenuImgBtn", "footerMenuImgBtn", "drawerMenuImgBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("click", () => {
          drawer.classList.remove("open");
          document.getElementById("menuImgModal").hidden = false;
        });
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((m) => (m.hidden = true));
      }
    });
  }

  renderFeatured();
  initAnimations();
  bindEvents();
})();
