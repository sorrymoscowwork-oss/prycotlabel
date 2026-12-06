(() => {

  function ensureLockedLogoStyles() {
    if (document.querySelector('link[data-prycot-logo-lock]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/logo-lock.css?v=20261206-locked-v1';
    link.dataset.prycotLogoLock = 'true';
    document.head.append(link);
  }
  ensureLockedLogoStyles();
  const pages = [
    ["Home", "index.html", "Overview"],
    ["About PRYCOT.", "about.html", "Overview"],
    ["Crew", "crew.html", "Overview"],
    ["Shop", "shop.html", "Overview"],
    ["Blog", "blog.html", "Overview"],
    ["Side projects", "side-projects.html", "Overview"],
    ["Contact", "contact.html", "Overview"],
    ["Prices", "prices.html", "Artist services"],
    ["Label services", "label-services.html", "Artist services"],
    ["How to release music", "how-to-release.html", "Artist services"],
    ["Release terms", "terms.html", "Artist services"],
    ["Account", "account.html", "Artist services"],
    ["Dashboard guide", "dashboard-guide.html", "Artist services"],
    ["Telegram bot guide", "telegram-bot.html", "Artist services"],
    ["PRYCOTLINK guide", "prycotlink-guide.html", "PRYCOTLINK"],
    ["Support the project", "donate.html", "PRYCOTLINK"],
    ["White paper", "white-paper.html", "Information"],
    ["Terms of Service", "terms-of-service.html", "Information"],
    ["Music Distribution Agreement", "user-agreement.html", "Information"],
    ["Privacy Policy", "privacy-policy.html", "Information"],
  ];

  function buildHeader() {
    const sourceTitle = document.querySelector(".page-label, .account-label");
    const brand = document.createElement("a");
    brand.className = "v3-brand";
    brand.href = "index.html";
    brand.setAttribute("aria-label", "PRYCOT. — Home");
    const logo = document.createElement("img");
    logo.className = "v3-logo";
    logo.src = "/images/prycot-header-logo.svg?v=20261206-unified-logo";
    logo.alt = "PRYCOT.";
    brand.append(logo);

    const pageName = sourceTitle?.textContent?.trim() || "";
    if (pageName && !/^home$|^prycot\.?$/i.test(pageName)) {
      const title = document.createElement("span");
      title.className = "v3-title";
      title.textContent = pageName;
      brand.append(title);
    }

    const header = document.createElement("header");
    header.className = "v3-header";
    header.setAttribute("aria-label", "PRYCOT. site navigation");
    header.append(brand);

    const toggle = document.createElement("button");
    toggle.className = "v3-menu-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "v3-menu");
    toggle.innerHTML = '<span>PAGES</span><span class="v3-menu-symbol" aria-hidden="true">+</span>';
    const pinStyle = (element, values) => Object.entries(values).forEach(([property, value]) => element.style.setProperty(property.replace(/[A-Z]/g, letter => "-" + letter.toLowerCase()), value, "important"));
    pinStyle(toggle, {
      position: "absolute", top: "50%", right: "var(--gutter)", bottom: "auto", left: "auto",
      display: "block", width: "160px", minWidth: "160px", maxWidth: "160px",
      height: "48px", minHeight: "48px", maxHeight: "48px", margin: "0", padding: "0",
      transform: "translateY(-50%)", textAlign: "center", fontSize: "12px", lineHeight: "1",
      fontWeight: "700", letterSpacing: ".08em", whiteSpace: "nowrap"
    });
    const syncMenuScale = () => {
      const mobile = window.matchMedia("(max-width: 760px)").matches;
      pinStyle(toggle, {
        transform: mobile ? "translateY(-50%) scale(.7)" : "translateY(-50%)",
        transformOrigin: mobile ? "right center" : "center center"
      });
    };
    syncMenuScale();
    window.addEventListener("resize", syncMenuScale, { passive: true });
    const label = toggle.querySelector("span:first-child");
    const symbol = toggle.querySelector(".v3-menu-symbol");
    if (label) pinStyle(label, {
      position: "absolute", top: "50%", left: "50%", right: "auto",
      transform: "translate(-50%,-50%)", whiteSpace: "nowrap"
    });
    if (symbol) pinStyle(symbol, {
      position: "absolute", top: "50%", right: "18px", left: "auto",
      width: "18px", transform: "translateY(-50%)"
    });
    header.append(toggle);

    const overlay = document.createElement("nav");
    overlay.className = "v3-overlay";
    overlay.id = "v3-menu";
    overlay.setAttribute("aria-label", "Site pages");
    overlay.setAttribute("aria-hidden", "true");
    const inner = document.createElement("div");
    inner.className = "v3-overlay-inner";
    const kicker = document.createElement("p");
    kicker.className = "v3-menu-kicker";
    kicker.textContent = "PRYCOT. / Pages";
    inner.append(kicker);
    const groups = ["Overview", "Artist services", "PRYCOTLINK", "Information"];
    for (const groupName of groups) {
      const entries = pages.filter(([, , group]) => group === groupName);
      const section = document.createElement("section");
      section.className = "v3-menu-group";
      const heading = document.createElement("h2");
      heading.textContent = groupName;
      heading.style.setProperty("color", "var(--blue)", "important");
      section.append(heading);
      for (const [label, href] of entries) {
        const link = document.createElement("a");
        link.className = "v3-menu-link";
        link.href = href;
        link.textContent = label;
        const currentPage = location.pathname.split("/").filter(Boolean).pop() || "index.html";
        if (currentPage === href) {
          link.classList.add("is-current");
          link.setAttribute("aria-current", "page");
        }
        section.append(link);
      }
      inner.append(section);
    }
    overlay.append(inner);
    document.body.prepend(overlay);
    document.body.prepend(header);
    return { header, overlay, toggle };
  }

  function initializeMenu({ overlay, toggle }) {
    let previousFocus = null;
    const links = () => [...overlay.querySelectorAll("a[href]")];
    const close = () => {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("v3-menu-open");
      previousFocus?.focus?.();
    };
    const open = () => {
      previousFocus = document.activeElement;
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("v3-menu-open");
      requestAnimationFrame(() => links()[0]?.focus());
    };
    toggle.addEventListener("click", () => toggle.getAttribute("aria-expanded") === "true" ? close() : open());
    overlay.addEventListener("click", event => { if (event.target === overlay) close(); });
    overlay.addEventListener("click", event => { if (event.target.closest("a")) close(); });
    document.addEventListener("keydown", event => {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (event.key === "Escape") { event.preventDefault(); close(); return; }
      if (event.key !== "Tab") return;
      const items = links();
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 760 && toggle.getAttribute("aria-expanded") === "true") close(); });
  }

  const header = buildHeader();
  const animatedButtonSelectors = [
    'button:not(.v3-menu-toggle)', 'input[type="submit"]', '.order-button', '.site-button', '.release-cta a',
    '.release-button', '.label-button', '.label-services-cta a', '.download-doc', '.telegram-cta span', '.cta a',
    '.search-button', '.guide-cta a', '.pl-remove-platform', '.pl-auth-prompt a',
    '.pl-live-release .release-wallet-copy', '.pl-live-release .release-donation-trigger',
    '.pl-live-release .release-donation-close', '.pl-live-release .release-qr-wrap'
  ].join(',');
  const buttonMotion = document.createElement('style');
  buttonMotion.id = 'v3-button-motion';
  buttonMotion.textContent = `
    html body :is(${animatedButtonSelectors}) {
      border: 0 !important;
      background-image: var(--button-gradient) !important;
      background-size: 200% 100% !important;
      animation: button-gradient-loop 8s linear infinite !important;
    }
    @media (hover: hover) and (pointer: fine) {
      html body :is(${animatedButtonSelectors}):hover {
        background-color: var(--blue-dark) !important;
        background-image: none !important;
        border: 0 !important;
        color: white !important;
        filter: none !important;
        animation: none !important;
      }
    }
    html body .periods button.active {
      background-color: var(--blue-dark) !important;
      background-image: none !important;
      animation: none !important;
    }
    html body :is(.release-disabled, #submitReleaseButton[aria-disabled="true"]) {
      background-color: #242424 !important;
      background-image: none !important;
      color: #777 !important;
      animation: none !important;
    }
  `;
  buttonMotion.textContent += `
    @media (max-width: 760px) {
      .v3-overlay {
        position: fixed !important;
        inset: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        height: 100dvh !important;
        max-height: 100dvh !important;
        padding: 0 !important;
        overflow: hidden !important;
        background: var(--paper) !important;
        -webkit-backdrop-filter: none !important;
        backdrop-filter: none !important;
      }
      .v3-overlay-inner {
        display: grid !important;
        grid-template-columns: minmax(0,1fr) minmax(0,1fr) !important;
        grid-template-rows: auto 1fr 1fr !important;
        grid-template-areas:
          "kicker kicker"
          "overview artist"
          "prycot information" !important;
        align-content: stretch !important;
        align-items: start !important;
        justify-content: stretch !important;
        gap: clamp(10px,2.2vh,20px) clamp(14px,4vw,24px) !important;
        width: 100% !important;
        max-width: none !important;
        height: 100% !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: calc(env(safe-area-inset-top, 0px) + 88px) 20px calc(env(safe-area-inset-bottom, 0px) + 22px) !important;
        overflow: hidden !important;
        background: var(--paper) !important;
        box-shadow: none !important;
      }
      .v3-menu-kicker {
        grid-area: kicker !important;
        margin: 0 !important;
        padding: 0 0 12px !important;
        font-size: 10px !important;
      }
      .v3-menu-group {
        min-width: 0 !important;
        align-self: start !important;
        gap: 2px !important;
      }
      .v3-menu-group:nth-of-type(1) { grid-area: overview !important; }
      .v3-menu-group:nth-of-type(2) { grid-area: artist !important; }
      .v3-menu-group:nth-of-type(3) { grid-area: prycot !important; }
      .v3-menu-group:nth-of-type(4) { grid-area: information !important; }
      .v3-menu-group h2 {
        margin: 0 0 7px !important;
        font-size: 9px !important;
        line-height: 1.2 !important;
        letter-spacing: .11em !important;
      }
      .v3-menu-link {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
        min-height: 0 !important;
        padding: clamp(5px,.9vh,8px) 0 !important;
        border-bottom: 1px solid var(--line) !important;
        font-size: clamp(11px,3.1vw,13px) !important;
        line-height: 1.22 !important;
        overflow-wrap: anywhere !important;
      }
      .v3-menu-link::after { display: none !important; content: none !important; }
      .v3-menu-link.is-current::after { display: inline !important; content: "•" !important; margin-left: 5px !important; }
    }
  `;
  document.body.append(buttonMotion);
  document.querySelectorAll('.about-block, .step, .term, .request').forEach(block => {
    const marker = block.matches('.about-block') ? '.about-number' : block.matches('.step') ? '.step-number' : block.matches('.term') ? '.term-number' : '.request-number';
    if (!block.querySelector(`:scope > ${marker}`)) block.classList.add('v3-no-number');
  });
  initializeMenu(header);
  document.documentElement.classList.add("v3-ready");
})();