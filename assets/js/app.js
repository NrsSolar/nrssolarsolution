/**
 * NRS Solar Solution — Interactive UI Logic (Vanilla JS)
 * Includes:
 * - Sticky header & active section highlight + mobile menu
 * - Services grid & Service Details Modal
 * - Live India Rooftop Solar Calculator (with custom quote handoff)
 * - Filterable Product Catalog with search & live variant switching
 * - Slide-over Product / General Quote Inquiry Drawer (WhatsApp handoff, no checkout)
 * - Guided Rule-Based Floating Assistant ("NRS Solar Assistant") with WhatsApp routing
 */

(function () {
  "use strict";

  const CONFIG = window.NRS_CONFIG;
  const SERVICES = window.NRS_SERVICES || [];
  const CATEGORIES = window.NRS_CATEGORIES || [];
  const PRODUCTS = window.NRS_PRODUCTS || [];

  // Shared state
  let activeCategory = "all";
  let searchQuery = "";
  let selectedVariants = {};
  let currentCalc = {
    bill: 6000,
    type: "residential",
    roofArea: "",
    systemKw: 4,
    annualSavings: 0,
    requiredArea: 400,
    monthlyUnits: 0
  };
  let inquiryTargetContact = "products";

  // Helper: build WhatsApp URL with encoded pre-filled message
  function buildWhatsAppUrl(contactKey, message) {
    const contact = CONFIG.contacts[contactKey] || CONFIG.contacts.products;
    return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
  }

  // Helper: format INR currency cleanly
  function formatINR(amount) {
    return "₹" + Math.round(amount).toLocaleString("en-IN");
  }

  // Helper: escape HTML
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Helper: subtle toast message
  let toastTimer = null;
  function showToast(text) {
    const toast = document.getElementById("toast");
    const toastText = document.getElementById("toastText");
    if (!toast || !toastText) return;
    toastText.textContent = text;
    toast.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-open"), 3600);
  }

  // ---------------------------------------------------------------------------
  // 1. Sticky Header, Mobile Menu & Scroll Spy
  // ---------------------------------------------------------------------------
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const iconOpen = document.getElementById("menuIconOpen");
    const iconClose = document.getElementById("menuIconClose");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = ["home", "services", "calculator", "products", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function onScroll() {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 18);
      }
      const pos = window.scrollY + 140;
      let currentId = "home";
      for (const sec of sections) {
        if (sec.offsetTop <= pos) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("is-active", href === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    function closeMobileMenu() {
      if (!mobileMenu) return;
      mobileMenu.classList.remove("is-open");
      if (mobileBtn) mobileBtn.setAttribute("aria-expanded", "false");
      if (iconOpen) iconOpen.classList.remove("hidden");
      if (iconClose) iconClose.classList.add("hidden");
    }

    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = mobileMenu.classList.toggle("is-open");
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
        if (iconOpen) iconOpen.classList.toggle("hidden", isOpen);
        if (iconClose) iconClose.classList.toggle("hidden", !isOpen);
      });

      mobileMenu.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", closeMobileMenu);
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 2. Services Section & Service Details Modal
  // ---------------------------------------------------------------------------
  function getServiceIconSvg(serviceId) {
    if (serviceId === "trading") {
      return `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`;
    }
    if (serviceId === "installation") {
      return `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364l-1.414 1.414M7.05 16.95l-1.414 1.414m12.728 0l-1.414-1.414M7.05 7.05L5.636 5.636M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`;
    }
    return `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085"/></svg>`;
  }

  function renderServices() {
    const grid = document.getElementById("servicesGrid");
    if (!grid) return;

    grid.innerHTML = SERVICES.map(
      (svc) => `
      <article class="solar-card rounded-2xl overflow-hidden flex flex-col h-full">
        <div class="relative h-48 bg-slate-100 overflow-hidden">
          <img
            src="${escapeHtml(svc.image)}"
            alt="${escapeHtml(svc.title)}"
            class="w-full h-full object-cover"
            loading="lazy"
          />
          <span class="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#0F2942] border border-slate-200/80 shadow-sm">
            ${escapeHtml(svc.badge)}
          </span>
        </div>
        <div class="p-6 flex flex-col flex-1">
          <div class="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 border border-amber-200/70 flex items-center justify-center mb-4">
            ${getServiceIconSvg(svc.id)}
          </div>
          <h3 class="text-xl font-bold text-[#0F2942] mb-2.5">${escapeHtml(svc.title)}</h3>
          <p class="text-slate-600 text-sm leading-relaxed flex-1 mb-6">${escapeHtml(svc.shortDesc)}</p>
          <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              data-service-modal="${escapeHtml(svc.id)}"
              class="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2942] hover:text-amber-600 transition-colors"
            >
              View Details
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
              </svg>
            </button>
            <button
              type="button"
              data-service-inquiry="${escapeHtml(svc.id)}"
              class="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-50 text-slate-700 hover:bg-amber-50 hover:text-amber-700 border border-slate-200 transition-colors"
            >
              Inquire
            </button>
          </div>
        </div>
      </article>`
    ).join("");

    grid.querySelectorAll("[data-service-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openServiceModal(btn.dataset.serviceModal));
    });

    grid.querySelectorAll("[data-service-inquiry]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const svc = SERVICES.find((s) => s.id === btn.dataset.serviceInquiry);
        if (!svc) return;
        openInquiryDrawer({
          title: `Inquiry: ${svc.title}`,
          product: svc.title,
          quantity: "1 Requirement",
          contactKey: svc.contactKey
        });
      });
    });
  }

  function openServiceModal(serviceId) {
    const svc = SERVICES.find((s) => s.id === serviceId);
    const backdrop = document.getElementById("serviceModalBackdrop");
    if (!svc || !backdrop) return;

    const contact = CONFIG.contacts[svc.contactKey] || CONFIG.contacts.products;
    document.getElementById("serviceModalBadge").textContent = svc.badge;
    document.getElementById("serviceModalTitle").textContent = svc.title;
    document.getElementById("serviceModalDesc").textContent = svc.shortDesc;

    const imgEl = document.getElementById("serviceModalImg");
    imgEl.src = svc.image;
    imgEl.alt = svc.title;

    const listEl = document.getElementById("serviceModalHighlights");
    listEl.innerHTML = svc.highlights
      .map(
        (item) => `
        <li class="flex items-start gap-2.5 text-sm text-slate-700">
          <svg class="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
          <span>${escapeHtml(item)}</span>
        </li>`
      )
      .join("");

    const contactInfoEl = document.getElementById("serviceModalContact");
    contactInfoEl.textContent = `Direct Contact: ${contact.name} (${contact.phoneDisplay})`;

    const waBtn = document.getElementById("serviceModalWaBtn");
    waBtn.href = buildWhatsAppUrl(
      svc.contactKey,
      `Hello ${contact.name}, I would like more details about *${svc.title}* from NRS Solar Solution.`
    );
    waBtn.querySelector("span").textContent = svc.ctaLabel;

    const quoteBtn = document.getElementById("serviceModalQuoteBtn");
    quoteBtn.onclick = () => {
      closeServiceModal();
      openInquiryDrawer({
        title: `Inquiry: ${svc.title}`,
        product: svc.title,
        quantity: "1 Requirement",
        contactKey: svc.contactKey
      });
    };

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeServiceModal() {
    const backdrop = document.getElementById("serviceModalBackdrop");
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function initServiceModal() {
    const backdrop = document.getElementById("serviceModalBackdrop");
    const closeBtn = document.getElementById("serviceModalClose");
    if (closeBtn) closeBtn.addEventListener("click", closeServiceModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeServiceModal();
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Interactive Solar Calculator (India Rooftop Estimates)
  // ---------------------------------------------------------------------------
  function initCalculator() {
    const billSlider = document.getElementById("calcBillSlider");
    const billValue = document.getElementById("calcBillValue");
    const roofInput = document.getElementById("calcRoofArea");
    const btnRes = document.getElementById("calcTypeResidential");
    const btnCom = document.getElementById("calcTypeCommercial");
    const outKw = document.getElementById("calcOutKw");
    const outSavings = document.getElementById("calcOutSavings");
    const outRoof = document.getElementById("calcOutRoof");
    const outUnits = document.getElementById("calcOutUnits");
    const outCo2 = document.getElementById("calcOutCo2");
    const roofStatus = document.getElementById("calcRoofStatus");
    const quoteBtn = document.getElementById("calcQuoteBtn");

    if (!billSlider) return;

    function updateSliderFill() {
      const min = Number(billSlider.min);
      const max = Number(billSlider.max);
      const val = Number(billSlider.value);
      const pct = ((val - min) / (max - min)) * 100;
      billSlider.style.background = `linear-gradient(to right, #10B981 0%, #10B981 ${pct}%, #334E68 ${pct}%, #334E68 100%)`;
    }

    function recalculate() {
      const bill = Number(billSlider.value);
      const type = currentCalc.type;
      const avgTariff = type === "commercial" ? 10.5 : 7.5; // ₹/kWh (typical India slabs)
      const genPerKwPerMonth = 125; // kWh/kW/month (~4.1 units/day, Gujarat & Rajasthan)
      const sqFtPerKw = 100; // Approx shadow-free rooftop area

      const estMonthlyUnits = bill / avgTariff;
      const rawKw = estMonthlyUnits / genPerKwPerMonth;
      // Round to nearest 0.5 kW, min 1 kW
      const systemKw = Math.max(1, Math.round(rawKw * 2) / 2);
      const annualGeneration = systemKw * genPerKwPerMonth * 12;
      // Realistic annual bill savings (capped near 90% of annual bill)
      const annualSavings = Math.min(annualGeneration * avgTariff, bill * 12 * 0.9);
      const requiredArea = Math.round(systemKw * sqFtPerKw);
      const co2Tonnes = (annualGeneration * 0.00082).toFixed(1);

      currentCalc = {
        bill,
        type,
        roofArea: roofInput ? roofInput.value.trim() : "",
        systemKw,
        annualSavings,
        requiredArea,
        monthlyUnits: Math.round(estMonthlyUnits)
      };

      billValue.textContent = formatINR(bill);
      outKw.textContent = `${systemKw % 1 === 0 ? systemKw.toFixed(0) : systemKw.toFixed(1)} kW`;
      outSavings.textContent = `${formatINR(annualSavings)}`;
      outRoof.textContent = `${requiredArea.toLocaleString("en-IN")} sq. ft.`;
      if (outUnits) outUnits.textContent = `${Math.round(annualGeneration).toLocaleString("en-IN")} kWh/yr`;
      if (outCo2) outCo2.textContent = `${co2Tonnes} tonnes/yr`;

      // Optional roof area feasibility message
      if (roofStatus && roofInput) {
        const areaVal = Number(roofInput.value);
        if (!roofInput.value.trim() || isNaN(areaVal) || areaVal <= 0) {
          roofStatus.classList.add("hidden");
        } else {
          roofStatus.classList.remove("hidden");
          if (areaVal >= requiredArea) {
            roofStatus.className =
              "mt-3 rounded-xl px-3.5 py-2.5 text-xs font-medium bg-emerald-500/15 text-emerald-200 border border-emerald-400/30";
            roofStatus.textContent = `Great fit! Your ${areaVal.toLocaleString(
              "en-IN"
            )} sq. ft. roof can comfortably accommodate a ${currentCalc.systemKw} kW system.`;
          } else {
            const fitKw = Math.max(1, Math.floor((areaVal / sqFtPerKw) * 2) / 2);
            roofStatus.className =
              "mt-3 rounded-xl px-3.5 py-2.5 text-xs font-medium bg-amber-500/15 text-amber-200 border border-amber-400/30";
            roofStatus.textContent = `Space note: ${areaVal.toLocaleString(
              "en-IN"
            )} sq. ft. typically fits around ${fitKw} kW (recommended is ${currentCalc.systemKw} kW). High-efficiency panels can maximize output.`;
          }
        }
      }

      updateSliderFill();
    }

    function setType(type) {
      currentCalc.type = type;
      const isRes = type === "residential";
      btnRes.className = isRes
        ? "flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold bg-white text-[#0F2942] shadow-sm transition-all"
        : "flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold text-slate-200 hover:text-white transition-all";
      btnCom.className = !isRes
        ? "flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold bg-white text-[#0F2942] shadow-sm transition-all"
        : "flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold text-slate-200 hover:text-white transition-all";
      btnRes.setAttribute("aria-pressed", String(isRes));
      btnCom.setAttribute("aria-pressed", String(!isRes));
      recalculate();
    }

    billSlider.addEventListener("input", recalculate);
    if (roofInput) roofInput.addEventListener("input", recalculate);
    if (btnRes) btnRes.addEventListener("click", () => setType("residential"));
    if (btnCom) btnCom.addEventListener("click", () => setType("commercial"));

    if (quoteBtn) {
      quoteBtn.addEventListener("click", () => {
        const typeLabel = currentCalc.type === "commercial" ? "Commercial" : "Residential";
        const roofNote = currentCalc.roofArea
          ? ` | Roof Area: ${currentCalc.roofArea} sq. ft.`
          : "";
        openInquiryDrawer({
          title: "Custom Solar Proposal Request",
          product: `${currentCalc.systemKw} kW ${typeLabel} Rooftop Solar System`,
          quantity: "1 System",
          notes: `Monthly Bill: ${formatINR(currentCalc.bill)}${roofNote} | Est. Annual Savings: ${formatINR(
            currentCalc.annualSavings
          )}`,
          contactKey: "rooftop"
        });
      });
    }

    recalculate();
  }

  // ---------------------------------------------------------------------------
  // 4. Filterable Product Catalog with Search & Variant Switchers
  // ---------------------------------------------------------------------------
  function renderCategoryTabs() {
    const tabsEl = document.getElementById("productTabs");
    if (!tabsEl) return;

    tabsEl.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat.id === "all"
          ? PRODUCTS.length
          : PRODUCTS.filter((p) => p.category === cat.id).length;
      const isActive = activeCategory === cat.id;
      const stateClasses = isActive
        ? "is-active bg-[#0F2942] text-white border-[#0F2942]"
        : "bg-white text-slate-700 border-slate-200 hover:border-[#0F2942] hover:text-[#0F2942]";
      return `
        <button
          type="button"
          data-cat="${escapeHtml(cat.id)}"
          aria-pressed="${String(isActive)}"
          class="filter-tab ${stateClasses} inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border whitespace-nowrap"
        >
          <span>${escapeHtml(cat.label)}</span>
          <span class="text-xs ${isActive ? "text-amber-300" : "text-slate-400"}">(${count})</span>
        </button>`;
    }).join("");

    tabsEl.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderCategoryTabs();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    const emptyEl = document.getElementById("productsEmpty");
    const countLabel = document.getElementById("productsCount");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const matchCat = activeCategory === "all" || p.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const variantText = (p.variants || []).map((v) => `${v.label} ${v.spec}`).join(" ");
      const haystack = `${p.name} ${p.brand} ${p.spec} ${p.moq} ${variantText}`.toLowerCase();
      return haystack.includes(q);
    });

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (emptyEl) emptyEl.classList.remove("hidden");
      return;
    }

    if (emptyEl) emptyEl.classList.add("hidden");

    grid.innerHTML = filtered
      .map((p) => {
        const hasVariants = Array.isArray(p.variants) && p.variants.length > 0;
        const vIdx = hasVariants ? (selectedVariants[p.id] ?? p.defaultVariant ?? 0) : 0;
        const activeVariant = hasVariants ? p.variants[vIdx] : null;
        const imgSrc = activeVariant ? activeVariant.image : p.image;
        const specText = activeVariant ? activeVariant.spec : p.spec;

        const tagHtml = p.tag
          ? `<span class="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
              p.tag === "Combo Offer"
                ? "bg-amber-100 text-amber-800 border border-amber-200"
                : p.tag === "Popular"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-slate-100 text-slate-700 border border-slate-200"
            }">${escapeHtml(p.tag)}</span>`
          : "";

        const variantHtml = hasVariants
          ? `<div class="mt-3">
              <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5">Select option:</p>
              <div class="flex flex-wrap gap-1.5">
                ${p.variants
                  .map(
                    (v, i) => `
                  <button
                    type="button"
                    data-variant-prod="${escapeHtml(p.id)}"
                    data-variant-idx="${i}"
                    class="variant-pill ${
                      i === vIdx ? "is-active" : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                    } px-2.5 py-1 rounded-md text-xs font-medium border"
                  >
                    ${escapeHtml(v.label)}
                  </button>`
                  )
                  .join("")}
              </div>
            </div>`
          : "";

        return `
        <article class="solar-card rounded-2xl overflow-hidden flex flex-col h-full">
          <div class="relative product-img-stage">
            ${tagHtml}
            <img
              src="${escapeHtml(imgSrc)}"
              alt="${escapeHtml(p.name)}"
              loading="lazy"
            />
          </div>
          <div class="p-5 flex flex-col flex-1">
            <p class="text-xs font-semibold text-amber-600 mb-1">${escapeHtml(p.brand)}</p>
            <h3 class="text-base font-bold text-[#0F2942] leading-snug mb-1.5">${escapeHtml(p.name)}</h3>
            <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(specText)}</p>
            <p class="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <svg class="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
              </svg>
              <span>${escapeHtml(p.moq)}</span>
            </p>
            ${variantHtml}
            <div class="mt-auto pt-5">
              <button
                type="button"
                data-quote-prod="${escapeHtml(p.id)}"
                class="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold bg-[#0F2942] text-white hover:bg-[#1A3B5C] transition-colors"
              >
                <svg class="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
                </svg>
                <span>Request Quote / Order Inquiry</span>
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    // Bind variant switchers
    grid.querySelectorAll("[data-variant-prod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedVariants[btn.dataset.variantProd] = Number(btn.dataset.variantIdx);
        renderProducts();
      });
    });

    // Bind quote buttons
    grid.querySelectorAll("[data-quote-prod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = PRODUCTS.find((p) => p.id === btn.dataset.quoteProd);
        if (!prod) return;
        const hasVariants = Array.isArray(prod.variants) && prod.variants.length > 0;
        const vIdx = hasVariants ? (selectedVariants[prod.id] ?? prod.defaultVariant ?? 0) : 0;
        const inquiryName = hasVariants ? prod.variants[vIdx].inquiryName : prod.name;
        const defaultQty = /1,000/.test(prod.moq) ? "1000 Pcs" : "";
        openInquiryDrawer({
          title: "Product Order Inquiry",
          product: inquiryName,
          quantity: defaultQty,
          notes: hasVariants ? prod.variants[vIdx].spec : prod.spec,
          contactKey: "products"
        });
      });
    });
  }

  function initCatalog() {
    renderCategoryTabs();
    renderProducts();

    const searchInput = document.getElementById("productSearch");
    const resetBtn = document.getElementById("productsResetBtn");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderProducts();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeCategory = "all";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        renderCategoryTabs();
        renderProducts();
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 5. Slide-Over Inquiry Drawer (WhatsApp Handoff — No Online Payment)
  // ---------------------------------------------------------------------------
  function openInquiryDrawer(opts = {}) {
    const backdrop = document.getElementById("inquiryBackdrop");
    const panel = document.getElementById("inquiryPanel");
    if (!backdrop || !panel) return;

    inquiryTargetContact = opts.contactKey || "products";
    const contact = CONFIG.contacts[inquiryTargetContact] || CONFIG.contacts.products;

    document.getElementById("inquiryTitle").textContent = opts.title || "Request a Free Quote";
    document.getElementById("inquiryRecipient").textContent =
      `Direct WhatsApp to ${contact.name} (${contact.phoneDisplay}) · ${contact.role}`;
    document.getElementById("inqProduct").value = opts.product || "General Solar Inquiry";
    document.getElementById("inqQty").value = opts.quantity || "";
    document.getElementById("inqNotes").value = opts.notes || "";

    backdrop.classList.add("is-open");
    panel.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    setTimeout(() => {
      const nameInput = document.getElementById("inqName");
      if (nameInput && !nameInput.value) nameInput.focus();
    }, 220);
  }

  function closeInquiryDrawer() {
    const backdrop = document.getElementById("inquiryBackdrop");
    const panel = document.getElementById("inquiryPanel");
    if (!backdrop || !panel) return;
    backdrop.classList.remove("is-open");
    panel.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function initInquiryDrawer() {
    const backdrop = document.getElementById("inquiryBackdrop");
    const closeBtn = document.getElementById("inquiryClose");
    const form = document.getElementById("inquiryForm");

    if (closeBtn) closeBtn.addEventListener("click", closeInquiryDrawer);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeInquiryDrawer();
      });
    }

    // Bind global "Get Free Quote" triggers
    document.querySelectorAll("[data-open-quote]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openInquiryDrawer({
          title: "Get a Free Quote",
          product: btn.dataset.openQuote || "General Solar Inquiry",
          contactKey: btn.dataset.contactKey || "products"
        });
      });
    });

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const product = document.getElementById("inqProduct").value.trim();
        const qty = document.getElementById("inqQty").value.trim() || "Not specified";
        const name = document.getElementById("inqName").value.trim();
        const phone = document.getElementById("inqPhone").value.trim();
        const city = document.getElementById("inqCity").value.trim();
        const notes = document.getElementById("inqNotes").value.trim();

        const contact = CONFIG.contacts[inquiryTargetContact] || CONFIG.contacts.products;
        const msgLines = [
          `Hello ${contact.name} (NRS Solar Solution),`,
          ``,
          `I would like to request a quote / order inquiry:`,
          `• Product / Service: ${product}`,
          `• Quantity: ${qty}`,
          `• Name: ${name}`,
          `• Phone: ${phone}`,
          `• City: ${city}`
        ];
        if (notes) msgLines.push(`• Details: ${notes}`);

        const url = buildWhatsAppUrl(inquiryTargetContact, msgLines.join("\n"));

        // Save lead locally for convenience
        try {
          const prev = JSON.parse(localStorage.getItem("nrs_inquiries") || "[]");
          prev.unshift({ product, qty, name, phone, city, notes, ts: new Date().toISOString() });
          localStorage.setItem("nrs_inquiries", JSON.stringify(prev.slice(0, 20)));
        } catch (_) {}

        window.open(url, "_blank", "noopener,noreferrer");
        closeInquiryDrawer();
        showToast(`Opening WhatsApp to ${contact.name}...`);
        form.reset();
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 6. Floating Guided Rule-Based Assistant ("NRS Solar Assistant")
  // ---------------------------------------------------------------------------
  function initAssistant() {
    const toggleBtn = document.getElementById("assistantToggle");
    const panel = document.getElementById("assistantPanel");
    const closeBtn = document.getElementById("assistantClose");
    const body = document.getElementById("assistantBody");
    if (!toggleBtn || !panel || !body) return;

    function scrollAssistantBottom() {
      body.scrollTop = body.scrollHeight;
    }

    function openAssistant() {
      panel.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleBtn.classList.remove("assistant-fab-pulse");
    }

    function closeAssistant() {
      panel.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    function renderHomeMenu() {
      body.innerHTML = `
        <div class="bg-slate-100 rounded-2xl rounded-tl-sm px-3.5 py-3 text-sm text-slate-700 leading-relaxed">
          Namaste! Welcome to <strong>NRS Solar Solution</strong>. How can we help you today? Choose an option below:
        </div>
        <div class="grid grid-cols-1 gap-2 mt-3">
          <button type="button" data-assist="calc" class="w-full text-left px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100/70 text-emerald-900 text-sm font-semibold flex items-center justify-between transition-colors">
            <span>Calculate Solar Need</span>
            <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
          </button>
          <button type="button" data-assist="products" class="w-full text-left px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50/40 text-[#0F2942] text-sm font-semibold flex items-center justify-between transition-colors">
            <span>Product Trading & Bulk Inquiry</span>
            <svg class="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </button>
          <button type="button" data-assist="rooftop" class="w-full text-left px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50/40 text-[#0F2942] text-sm font-semibold flex items-center justify-between transition-colors">
            <span>Rooftop & Commercial Installation</span>
            <svg class="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </button>
          <button type="button" data-assist="maintenance" class="w-full text-left px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50/40 text-[#0F2942] text-sm font-semibold flex items-center justify-between transition-colors">
            <span>Maintenance & Cleaning</span>
            <svg class="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
        <div class="mt-3 pt-3 border-t border-slate-100">
          <button type="button" data-assist="callback-general" class="w-full text-center text-xs font-semibold text-slate-600 hover:text-[#0F2942] py-1">
            Leave your Name & Phone Number for a callback
          </button>
        </div>`;

      body.querySelectorAll("[data-assist]").forEach((btn) => {
        btn.addEventListener("click", () => handleChoice(btn.dataset.assist));
      });
      scrollAssistantBottom();
    }

    function renderTopicResponse(topic) {
      if (topic === "products") {
        const c = CONFIG.contacts.products;
        const waUrl = buildWhatsAppUrl(
          "products",
          `Hello ${c.name}, I am interested in bulk/retail solar products (ACDB/DCDB, Cables, Mounting Hardware) from NRS Solar Solution.`
        );
        body.innerHTML = `
          <div class="bg-[#0F2942] text-white text-xs font-medium px-3 py-1.5 rounded-xl rounded-tr-sm ml-auto w-fit mb-2">
            Product Trading & Bulk Inquiry
          </div>
          <div class="bg-slate-100 rounded-2xl rounded-tl-sm px-3.5 py-3 text-sm text-slate-700 leading-relaxed mb-3">
            We supply <strong>ACDB & DCDB boxes (1–100 kW)</strong>, Polycab solar cables, SS 304 J-Bolts, Anchor Fasteners, Clamps, MCBs, SPDs, and PVC conduit fittings across Gujarat & Rajasthan.
          </div>
          <div class="grid gap-2">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors">
              WhatsApp ${escapeHtml(c.name)} (${escapeHtml(c.phoneDisplay)})
            </a>
            <button type="button" data-open-callback="products" class="w-full py-2.5 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[#0F2942] text-sm font-semibold transition-colors">
              Leave Name & Phone for Callback
            </button>
            <button type="button" data-assist-back class="text-xs font-semibold text-slate-500 hover:text-[#0F2942] py-1">
              ← Back to options
            </button>
          </div>`;
      } else if (topic === "rooftop") {
        const c = CONFIG.contacts.rooftop;
        const waUrl = buildWhatsAppUrl(
          "rooftop",
          `Hello ${c.name}, I would like to discuss a Rooftop / Commercial Solar Installation with NRS Solar Solution.`
        );
        body.innerHTML = `
          <div class="bg-[#0F2942] text-white text-xs font-medium px-3 py-1.5 rounded-xl rounded-tr-sm ml-auto w-fit mb-2">
            Rooftop & Commercial Installation
          </div>
          <div class="bg-slate-100 rounded-2xl rounded-tl-sm px-3.5 py-3 text-sm text-slate-700 leading-relaxed mb-3">
            We handle complete turnkey rooftop solar — site assessment, system design, approvals, net-metering, and commissioning across Gujarat & Rajasthan.
          </div>
          <div class="grid gap-2">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors">
              WhatsApp ${escapeHtml(c.name)} (${escapeHtml(c.phoneDisplay)})
            </a>
            <button type="button" data-open-callback="rooftop" class="w-full py-2.5 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[#0F2942] text-sm font-semibold transition-colors">
              Leave Name & Phone for Callback
            </button>
            <button type="button" data-assist-back class="text-xs font-semibold text-slate-500 hover:text-[#0F2942] py-1">
              ← Back to options
            </button>
          </div>`;
      }

      const backBtn = body.querySelector("[data-assist-back]");
      if (backBtn) backBtn.addEventListener("click", renderHomeMenu);
      const cbBtn = body.querySelector("[data-open-callback]");
      if (cbBtn) {
        cbBtn.addEventListener("click", () => {
          const key = cbBtn.dataset.openCallback;
          renderCallbackForm(
            key === "products" ? "Product Trading & Bulk Inquiry" : "Rooftop & Commercial Installation",
            key
          );
        });
      }
      scrollAssistantBottom();
    }

    function renderCallbackForm(topicLabel, contactKey) {
      const contact = CONFIG.contacts[contactKey] || CONFIG.contacts.products;
      body.innerHTML = `
        <div class="bg-[#0F2942] text-white text-xs font-medium px-3 py-1.5 rounded-xl rounded-tr-sm ml-auto w-fit mb-2">
          ${escapeHtml(topicLabel)}
        </div>
        <div class="bg-slate-100 rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-xs text-slate-700 leading-relaxed mb-3">
          Leave your details below. We will route this directly to <strong>${escapeHtml(contact.name)}</strong> (${escapeHtml(contact.phoneDisplay)}) on WhatsApp.
        </div>
        <form id="assistantCallbackForm" class="space-y-2.5">
          <div>
            <label for="assistName" class="block text-xs font-semibold text-slate-600 mb-1">Your Name *</label>
            <input id="assistName" type="text" required placeholder="e.g., Rajesh Patel" class="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-[#0F2942] focus:outline-none" />
          </div>
          <div>
            <label for="assistPhone" class="block text-xs font-semibold text-slate-600 mb-1">Phone Number *</label>
            <input id="assistPhone" type="tel" required pattern="[0-9+\\s-]{10,15}" placeholder="e.g., +91 98765 43210" class="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-[#0F2942] focus:outline-none" />
          </div>
          <div>
            <label for="assistCity" class="block text-xs font-semibold text-slate-600 mb-1">City (Optional)</label>
            <input id="assistCity" type="text" placeholder="e.g., Ahmedabad / Sirohi" class="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-[#0F2942] focus:outline-none" />
          </div>
          <button type="submit" class="w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-[#0F2942] text-sm font-bold transition-colors">
            Request Callback via WhatsApp
          </button>
          <button type="button" data-assist-back class="w-full text-xs font-semibold text-slate-500 hover:text-[#0F2942] py-1">
            ← Back to options
          </button>
        </form>`;

      body.querySelector("[data-assist-back]").addEventListener("click", renderHomeMenu);
      body.querySelector("#assistantCallbackForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("assistName").value.trim();
        const phone = document.getElementById("assistPhone").value.trim();
        const city = document.getElementById("assistCity").value.trim() || "Not specified";

        const msg = [
          `Hello ${contact.name} (NRS Solar Solution),`,
          ``,
          `Callback Request via NRS Solar Assistant:`,
          `• Topic: ${topicLabel}`,
          `• Name: ${name}`,
          `• Phone: ${phone}`,
          `• City: ${city}`
        ].join("\n");

        try {
          const prev = JSON.parse(localStorage.getItem("nrs_callbacks") || "[]");
          prev.unshift({ topic: topicLabel, name, phone, city, ts: new Date().toISOString() });
          localStorage.setItem("nrs_callbacks", JSON.stringify(prev.slice(0, 20)));
        } catch (_) {}

        window.open(buildWhatsAppUrl(contactKey, msg), "_blank", "noopener,noreferrer");

        body.innerHTML = `
          <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center">
            <div class="w-10 h-10 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
            </div>
            <p class="text-sm font-bold text-[#0F2942]">Thank you, ${escapeHtml(name)}!</p>
            <p class="text-xs text-slate-600 mt-1">We saved your callback request and opened WhatsApp for ${escapeHtml(contact.name)}.</p>
            <button type="button" data-assist-back class="mt-3 text-xs font-semibold text-emerald-700 hover:underline">
              Ask another question
            </button>
          </div>`;
        body.querySelector("[data-assist-back]").addEventListener("click", renderHomeMenu);
      });
      scrollAssistantBottom();
    }

    function handleChoice(choice) {
      if (choice === "calc") {
        closeAssistant();
        const calcSection = document.getElementById("calculator");
        if (calcSection) calcSection.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (choice === "products" || choice === "rooftop") {
        renderTopicResponse(choice);
        return;
      }
      if (choice === "maintenance") {
        renderCallbackForm("Maintenance & Cleaning", "rooftop");
        return;
      }
      renderCallbackForm("General Callback Request", "products");
    }

    toggleBtn.addEventListener("click", () => {
      if (panel.classList.contains("is-open")) {
        closeAssistant();
      } else {
        openAssistant();
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeAssistant);

    renderHomeMenu();
  }

  // Close overlays on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeServiceModal();
      closeInquiryDrawer();
      const panel = document.getElementById("assistantPanel");
      const toggle = document.getElementById("assistantToggle");
      if (panel && panel.classList.contains("is-open")) {
        panel.classList.remove("is-open");
        panel.setAttribute("aria-hidden", "true");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
    }
  });

  // Boot everything
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("footerYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    initNavigation();
    renderServices();
    initServiceModal();
    initCalculator();
    initCatalog();
    initInquiryDrawer();
    initAssistant();
  });
})();
