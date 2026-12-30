/* ==========================================================================
   Interactive Logic: Indus Basin Leaflet Map, 18-DOI Showcase, Publications
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.QAZI_DATA;
  if (!DATA) return;

  const SPECIES_REGEX = /\b(Labeo rohita|Cirrhinus mrigala|Wallago attu|Sperata seenghala|Cyprinus carpio|Catla catla|C\. mrigala|W\. attu|L\. rohita|S\. seenghala)\b/g;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatScientific(str) {
    return escapeHtml(str).replace(SPECIES_REGEX, "<em>$1</em>");
  }

  /* ---------- Toast Helper ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function flashCopiedButton(btn) {
    if (!btn) return;
    if (!btn.dataset.origLabel) {
      btn.dataset.origLabel = btn.textContent.trim();
    }
    btn.textContent = "Copied!";
    btn.classList.add("is-copied");
    clearTimeout(btn._copyResetTimer);
    btn._copyResetTimer = setTimeout(() => {
      btn.textContent = btn.dataset.origLabel;
      btn.classList.remove("is-copied");
    }, 1800);
  }

  function copyToClipboard(text, label, triggerBtn) {
    const onSuccess = () => {
      showToast(`Copied ${label}: ${text}`);
      flashCopiedButton(triggerBtn);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess, () => fallbackCopy(text, label, triggerBtn));
    } else {
      fallbackCopy(text, label, triggerBtn);
    }
  }

  function fallbackCopy(text, label, triggerBtn) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`Copied ${label}: ${text}`);
      flashCopiedButton(triggerBtn);
    } catch {
      showToast(`Unable to copy ${label}`);
    }
    document.body.removeChild(ta);
  }

  /* ---------- Persistent Left Sidebar & Mobile Slide-Out Drawer ---------- */
  const sidebarEl = document.getElementById("site-sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const sidebarOpenBtn = document.getElementById("sidebar-open-btn");
  const sidebarCloseBtn = document.getElementById("sidebar-close-btn");
  const sidebarGroupToggles = Array.from(document.querySelectorAll(".sidebar-group-toggle"));

  function setDrawerOpen(open) {
    if (!sidebarEl) return;
    sidebarEl.classList.toggle("is-open", open);
    if (sidebarBackdrop) sidebarBackdrop.classList.toggle("is-open", open);
    if (sidebarOpenBtn) sidebarOpenBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && sidebarCloseBtn) {
      sidebarCloseBtn.focus();
    } else if (!open && sidebarOpenBtn && document.activeElement && sidebarEl.contains(document.activeElement)) {
      sidebarOpenBtn.focus();
    }
  }

  if (sidebarOpenBtn) {
    sidebarOpenBtn.addEventListener("click", () => setDrawerOpen(true));
  }
  if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener("click", () => setDrawerOpen(false));
  }
  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", () => setDrawerOpen(false));
  }
  if (sidebarEl) {
    sidebarEl.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (sidebarEl.classList.contains("is-open")) {
          setDrawerOpen(false);
        }
      });
    });
  }

  sidebarGroupToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.closest(".sidebar-group");
      if (!group) return;
      const expanded = group.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(expanded));
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebarEl && sidebarEl.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  /* Legacy top-nav fallback if present */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const primaryNav = document.getElementById("primary-nav");
  if (menuBtn && primaryNav) {
    menuBtn.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- Copy Personal Gmail ---------- */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      copyToClipboard(DATA.profile.email, "email", copyEmailBtn);
    });
  }

  /* ---------- Reading Progress, Scroll-Spy & Back-to-Top ---------- */
  function initScrollNavigation() {
    const progressBar = document.getElementById("scroll-progress");
    const backToTopBtn = document.getElementById("back-to-top");
    const navAnchors = Array.from(document.querySelectorAll("#primary-nav a[href^='#']"));
    const sections = navAnchors
      .map((a) => ({ link: a, el: document.querySelector(a.getAttribute("href")) }))
      .filter((item) => item.el);
    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ticking = false;

    function updateOnScroll() {
      ticking = false;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${ratio})`;
      }

      if (backToTopBtn) {
        const showTop = scrollTop > window.innerHeight * 0.85;
        backToTopBtn.classList.toggle("is-visible", showTop);
      }

      if (sections.length > 0) {
        const marker = scrollTop + 140;
        let current = null;
        for (const item of sections) {
          if (item.el.offsetTop <= marker) {
            current = item;
          }
        }
        sections.forEach((item) => {
          const active = item === current;
          item.link.classList.toggle("is-current", active);
          if (active) item.link.setAttribute("aria-current", "location");
          else item.link.removeAttribute("aria-current");
        });
      }
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    }, { passive: true });

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }

    updateOnScroll();
  }

  /* ========================================================================
     SECTION 2: INTERACTIVE INDUS BASIN MAP (LEAFLET.JS)
     ======================================================================== */
  const pillsContainer = document.getElementById("barrage-pills");
  const dossierContainer = document.getElementById("site-dossier");
  const mapEl = document.getElementById("indus-map");

  let map = null;
  let activeBarrageId = DATA.barrages[2].id; // Default focus: Head Panjnad
  const markerMap = new Map();

  function renderBarragePills() {
    if (!pillsContainer) return;
    pillsContainer.innerHTML = DATA.barrages
      .map((b) => {
        const active = b.id === activeBarrageId ? "is-active" : "";
        return `
          <button
            type="button"
            class="barrage-pill ${active}"
            role="tab"
            aria-selected="${b.id === activeBarrageId}"
            data-barrage-id="${escapeHtml(b.id)}"
          >
            <span>${escapeHtml(b.name)}</span>
            <span class="pill-river">· ${escapeHtml(b.river)}</span>
          </button>
        `;
      })
      .join("");

    pillsContainer.querySelectorAll(".barrage-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectBarrage(btn.dataset.barrageId, true);
      });
    });
  }

  let dossierExpandedId = null;

  function renderDossier(barrage) {
    if (!dossierContainer || !barrage) return;

    const speciesHtml = barrage.species
      .map(
        (s) =>
          `<span class="species-chip"><em>${escapeHtml(s.name)}</em> <small>${escapeHtml(s.guild)}</small></span>`
      )
      .join("");

    const matricesHtml = barrage.matrices
      .map((m) => `<span class="matrix-chip">${escapeHtml(m)}</span>`)
      .join("");

    const INITIAL_DOI_LIMIT = 3;
    const isExpanded = dossierExpandedId === barrage.id;
    const hasMoreDois = barrage.dois.length > INITIAL_DOI_LIMIT;
    const visibleDois = isExpanded ? barrage.dois : barrage.dois.slice(0, INITIAL_DOI_LIMIT);

    const doisHtml = visibleDois
      .map(
        (d) => `
          <a
            href="https://doi.org/${encodeURIComponent(d.doi).replace(/%2F/g, "/")}"
            class="dossier-doi-item"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div class="dossier-doi-head">
              <span class="dossier-doi-code">${escapeHtml(d.doi)}</span>
              <span class="repo-tag">${escapeHtml(d.repo)}</span>
            </div>
            <div class="dossier-doi-label">${formatScientific(d.label)}</div>
          </a>
        `
      )
      .join("");

    const expandToggleHtml = hasMoreDois
      ? `<button type="button" class="dossier-expand-btn" id="dossier-expand-btn" aria-expanded="${String(isExpanded)}">
           ${isExpanded ? `Show fewer DOIs ↑` : `Show all ${barrage.dois.length} DOIs ↓`}
         </button>`
      : "";

    dossierContainer.innerHTML = `
      <div class="dossier-top">
        <div class="dossier-river">${escapeHtml(barrage.subtitle)}</div>
        <h3 class="dossier-title">${escapeHtml(barrage.name)}</h3>
        <div class="dossier-coords">${escapeHtml(barrage.dms)} · ${escapeHtml(barrage.region)}</div>
      </div>

      <p class="dossier-summary">${escapeHtml(barrage.summary)}</p>

      <div class="dossier-block">
        <h4>Studied Freshwater Fish Species</h4>
        <div class="chip-row">${speciesHtml}</div>
      </div>

      <div class="dossier-block">
        <h4>Sampled Matrices &amp; Endpoints</h4>
        <div class="chip-row">${matricesHtml}</div>
      </div>

      <div class="dossier-block">
        <h4>Linked Repository DOIs (${barrage.dois.length})</h4>
        <div class="dossier-dois">${doisHtml}</div>
        ${expandToggleHtml}
      </div>

      <div>
        <button type="button" class="btn btn-secondary" id="filter-showcase-by-site" style="width: 100%; justify-content: center;">
          Filter Open Science Showcase for ${escapeHtml(barrage.name)}
        </button>
      </div>
    `;

    const expandBtn = document.getElementById("dossier-expand-btn");
    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        dossierExpandedId = isExpanded ? null : barrage.id;
        renderDossier(barrage);
      });
    }

    const filterJumpBtn = document.getElementById("filter-showcase-by-site");
    if (filterJumpBtn) {
      filterJumpBtn.addEventListener("click", () => {
        const searchInput = document.getElementById("doi-search");
        const section = document.getElementById("open-science");
        if (searchInput && section) {
          setCategoryFilter("all");
          searchInput.value = barrage.name;
          renderOpenScience();
          section.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = `open-science.html?site=${encodeURIComponent(barrage.name)}`;
        }
      });
    }
  }

  function buildPopupHtml(barrage) {
    const speciesLine = barrage.species.map((s) => `<em>${escapeHtml(s.name)}</em>`).join(", ");
    const matrixLine = barrage.matrices.slice(0, 4).map(escapeHtml).join(" · ");
    const doiLinks = barrage.dois
      .slice(0, 4)
      .map(
        (d) =>
          `<li><a href="https://doi.org/${encodeURIComponent(d.doi).replace(/%2F/g, "/")}" target="_blank" rel="noopener noreferrer">${escapeHtml(d.repo)}: ${escapeHtml(d.doi)} ↗</a></li>`
      )
      .join("");
    const extraCount = barrage.dois.length > 4 ? `<li style="font-size:0.72rem;color:#647680;">+ ${barrage.dois.length - 4} more in side panel</li>` : "";

    return `
      <div class="popup-box">
        <h4>${escapeHtml(barrage.name)}</h4>
        <div class="popup-sub">${escapeHtml(barrage.subtitle)}</div>
        <div class="popup-species"><strong>Species:</strong> ${speciesLine}</div>
        <div class="popup-species"><strong>Matrices:</strong> ${matrixLine}</div>
        <ul class="popup-doi-list">${doiLinks}${extraCount}</ul>
      </div>
    `;
  }

  function createMarkerIcon(selected) {
    return L.divIcon({
      className: "qazi-marker-wrapper",
      html: `<div class="qazi-marker ${selected ? "is-selected" : ""}"></div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11],
      popupAnchor: [0, -12]
    });
  }

  function selectBarrage(barrageId, shouldFly) {
    const barrage = DATA.barrages.find((b) => b.id === barrageId);
    if (!barrage) return;

    activeBarrageId = barrage.id;
    renderBarragePills();
    renderDossier(barrage);

    if (!map) {
      renderOfflineFallbackMap();
    } else {
      DATA.barrages.forEach((b) => {
        const m = markerMap.get(b.id);
        if (m) {
          m.setIcon(createMarkerIcon(b.id === activeBarrageId));
          m.setZIndexOffset(b.id === activeBarrageId ? 500 : 100);
        }
      });

      const activeMarker = markerMap.get(barrage.id);
      if (shouldFly) {
        map.flyTo(barrage.coords, 9, { duration: 0.75 });
      }
      if (activeMarker) {
        activeMarker.openPopup();
      }
    }
  }

  function renderOfflineFallbackMap() {
    if (!mapEl) return;
    // Projected schematic coordinates for Punjab Indus-Sutlej corridor when offline/CDN unreachable
    const pts = {
      "taunsa-barrage": { x: 165, y: 120 },
      "head-sulemanki": { x: 525, y: 145 },
      "head-islam": { x: 370, y: 265 },
      "head-panjnad": { x: 185, y: 365 }
    };

    const nodesHtml = DATA.barrages
      .map((b) => {
        const p = pts[b.id];
        const isSel = b.id === activeBarrageId;
        return `
          <g class="svg-pin" data-barrage-id="${escapeHtml(b.id)}" style="cursor:pointer;">
            ${isSel ? `<circle cx="${p.x}" cy="${p.y}" r="18" fill="rgba(159,106,42,0.22)" />` : ""}
            <circle cx="${p.x}" cy="${p.y}" r="${isSel ? 9 : 7}" fill="${isSel ? "#9f6a2a" : "#0e5a64"}" stroke="#ffffff" stroke-width="2.5" />
            <text x="${p.x}" y="${p.y - 14}" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#0f1e26">${escapeHtml(b.name)}</text>
            <text x="${p.x}" y="${p.y + 22}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#526570">${escapeHtml(b.dms)}</text>
          </g>
        `;
      })
      .join("");

    mapEl.innerHTML = `
      <svg viewBox="0 0 680 480" width="100%" height="100%" style="display:block;min-height:520px;background:linear-gradient(180deg,#edf3f4 0%,#e5ecee 100%);" role="img" aria-label="Indus Basin Barrage Corridor Schematic Map">
        <defs>
          <pattern id="grid" width="34" height="34" patternUnits="userSpaceOnUse">
            <path d="M 34 0 L 0 0 0 34" fill="none" stroke="#d7e2e5" stroke-width="0.8"/>
          </pattern>
        </defs>
        <rect width="680" height="480" fill="url(#grid)" />
        <text x="24" y="34" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#415560" letter-spacing="1">INDUS–SUTLEJ–PANJNAD CORRIDOR · PUNJAB, PAKISTAN (OFFLINE SCHEMATIC VIEW)</text>
        <!-- Indus River schematic -->
        <path d="M 180 40 Q 170 85 165 120 Q 158 240 185 365 Q 170 420 140 460" fill="none" stroke="#6aa5b0" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        <!-- Sutlej River schematic -->
        <path d="M 620 95 Q 570 120 525 145 Q 450 205 370 265 Q 280 325 185 365" fill="none" stroke="#0e5a64" stroke-width="3.5" stroke-linecap="round" opacity="0.7"/>
        <!-- Corridor dashed link -->
        <path d="M 525 145 L 370 265 L 185 365 L 165 120" fill="none" stroke="#9f6a2a" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.6"/>
        <text x="112" y="245" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="12" fill="#415560">Indus River</text>
        <text x="435" y="195" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="12" fill="#0e5a64">Sutlej River</text>
        ${nodesHtml}
        <text x="24" y="458" font-family="Inter, sans-serif" font-size="10.5" fill="#647680">Live OpenStreetMap &amp; Satellite tiles load automatically when online via Leaflet.js.</text>
      </svg>
    `;

    mapEl.querySelectorAll(".svg-pin").forEach((pin) => {
      pin.addEventListener("click", () => {
        activeBarrageId = pin.dataset.barrageId;
        renderBarragePills();
        renderDossier(DATA.barrages.find((b) => b.id === activeBarrageId));
        renderOfflineFallbackMap();
      });
    });
  }

  function initMap() {
    if (!mapEl || typeof L === "undefined") {
      renderBarragePills();
      renderDossier(DATA.barrages.find((b) => b.id === activeBarrageId));
      renderOfflineFallbackMap();
      return;
    }

    const isTouchLike =
      (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
      "ontouchstart" in window ||
      window.innerWidth <= 980;

    map = L.map("indus-map", {
      scrollWheelZoom: false,
      zoomControl: true,
      minZoom: 7,
      maxZoom: 16,
      dragging: !isTouchLike,
      touchZoom: !isTouchLike,
      tap: false
    });

    const osmLayer = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
      }
    );

    const satLayer = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri — World Imagery",
        maxZoom: 18
      }
    );

    osmLayer.addTo(map);

    // Subtle Sutlej-to-Panjnad & Indus-to-Panjnad study corridor lines
    const sutlejCorridor = [
      [30.3775, 73.86667], // Head Sulemanki
      [29.82639, 72.54917], // Head Islam
      [29.34646, 71.01986]  // Head Panjnad
    ];
    const indusCorridor = [
      [30.5128, 70.8492],   // Taunsa Barrage
      [29.34646, 71.01986]  // Head Panjnad
    ];

    L.polyline(sutlejCorridor, {
      color: "#0e5a64",
      weight: 2.2,
      opacity: 0.55,
      dashArray: "6 6"
    }).addTo(map);

    L.polyline(indusCorridor, {
      color: "#9f6a2a",
      weight: 2.2,
      opacity: 0.55,
      dashArray: "6 6"
    }).addTo(map);

    const bounds = L.latLngBounds();

    DATA.barrages.forEach((barrage) => {
      bounds.extend(barrage.coords);
      const marker = L.marker(barrage.coords, {
        icon: createMarkerIcon(barrage.id === activeBarrageId),
        title: barrage.name
      }).addTo(map);

      marker.bindTooltip(barrage.name, {
        direction: "top",
        offset: [0, -12],
        permanent: true
      });

      marker.bindPopup(buildPopupHtml(barrage), { maxWidth: 300 });
      marker.on("click", () => selectBarrage(barrage.id, false));
      markerMap.set(barrage.id, marker);
    });

    const fitCorridorBounds = () => {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 8 });
    };

    map.setMaxBounds(bounds.pad(0.65));
    map.options.maxBoundsViscosity = 0.7;
    fitCorridorBounds();

    // Mobile vertical-scroll protection toggle ("Tap to unlock map" / "Lock map")
    const mapLockBtn = document.getElementById("map-lock-btn");
    if (mapLockBtn) {
      let mapUnlocked = !isTouchLike;
      const syncMapLockUi = () => {
        if (mapUnlocked) {
          map.dragging.enable();
          map.touchZoom.enable();
          mapLockBtn.textContent = "Lock map";
          mapLockBtn.setAttribute("aria-pressed", "true");
          mapLockBtn.setAttribute("aria-label", "Lock map to resume smooth page scrolling");
          mapLockBtn.classList.add("is-unlocked");
        } else {
          map.dragging.disable();
          map.touchZoom.disable();
          mapLockBtn.textContent = "Tap to unlock map";
          mapLockBtn.setAttribute("aria-pressed", "false");
          mapLockBtn.setAttribute("aria-label", "Unlock map panning and zooming");
          mapLockBtn.classList.remove("is-unlocked");
        }
      };

      if (isTouchLike) {
        mapLockBtn.hidden = false;
        syncMapLockUi();
        mapLockBtn.addEventListener("click", () => {
          mapUnlocked = !mapUnlocked;
          syncMapLockUi();
        });
      }
    }

    // Layer switcher & reset view
    document.querySelectorAll(".map-toggle-btn[data-layer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.layer;
        document.querySelectorAll(".map-toggle-btn[data-layer]").forEach((b) =>
          b.classList.toggle("is-active", b === btn)
        );
        if (target === "satellite") {
          map.removeLayer(osmLayer);
          satLayer.addTo(map);
        } else {
          map.removeLayer(satLayer);
          osmLayer.addTo(map);
        }
      });
    });

    const resetBtn = document.getElementById("reset-map-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        fitCorridorBounds();
      });
    }

    renderBarragePills();
    renderDossier(DATA.barrages.find((b) => b.id === activeBarrageId));
  }

  /* ========================================================================
     SECTION 3: OPEN SCIENCE SHOWCASE (18 DOIs)
     ======================================================================== */
  const doiGrid = document.getElementById("doi-grid");
  const doiMeta = document.getElementById("doi-results-meta");
  const doiSearch = document.getElementById("doi-search");
  const filterBtns = document.querySelectorAll("#doi-filters .filter-btn");

  let activeCategory = "all";

  function setCategoryFilter(cat) {
    activeCategory = cat;
    filterBtns.forEach((btn) => {
      const isMatch = btn.dataset.filter === cat;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
  }

  function renderOpenScience() {
    if (!doiGrid) return;
    const query = (doiSearch ? doiSearch.value : "").trim().toLowerCase();

    const filtered = DATA.openScience.filter((item) => {
      const catMatch = activeCategory === "all" || item.category === activeCategory;
      if (!catMatch) return false;
      if (!query) return true;
      const haystack = [
        item.title,
        item.authors,
        item.summary || "",
        item.repo,
        item.doi,
        item.conceptDoi || "",
        item.predecessorDoi || "",
        item.categoryLabel,
        ...(item.sites || []),
        ...(item.tags || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    if (doiMeta) {
      doiMeta.textContent = `Showing ${filtered.length} of ${DATA.openScience.length} open-science records`;
    }

    if (filtered.length === 0) {
      doiGrid.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 32px; text-align: center; background: #fff; border: 1px solid var(--border); border-radius: 10px; color: var(--ink-muted);">
          No open-science records match "${escapeHtml(query)}". <button type="button" class="btn btn-ghost" id="clear-doi-search" style="margin-left: 8px; padding: 5px 10px;">Reset Filter</button>
        </div>
      `;
      const clearBtn = document.getElementById("clear-doi-search");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          if (doiSearch) doiSearch.value = "";
          setCategoryFilter("all");
          renderOpenScience();
        });
      }
      return;
    }

    doiGrid.innerHTML = filtered
      .map((item) => {
        const badgeClass = `cat-${item.category}`;
        const doiUrl = `https://doi.org/${encodeURIComponent(item.doi).replace(/%2F/g, "/")}`;
        const tagsHtml = [...(item.sites || []).slice(0, 2), ...(item.tags || []).slice(0, 2)]
          .map((t) => `<span class="doi-tag">${formatScientific(t)}</span>`)
          .join("");
        const summaryHtml = item.summary
          ? `<p class="doi-summary">${escapeHtml(item.summary)}</p>`
          : "";
        const versionLinks = [];
        if (item.conceptDoi) {
          const conceptUrl = `https://doi.org/${encodeURIComponent(item.conceptDoi).replace(/%2F/g, "/")}`;
          versionLinks.push(`Concept (latest): <a href="${conceptUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.conceptDoi)}</a>`);
        }
        if (item.predecessorDoi) {
          const predUrl = `https://doi.org/${encodeURIComponent(item.predecessorDoi).replace(/%2F/g, "/")}`;
          versionLinks.push(`v1.0: <a href="${predUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.predecessorDoi)}</a>`);
        }
        const versionMetaHtml = versionLinks.length > 0
          ? `<div class="doi-version-meta">${versionLinks.join(" · ")}</div>`
          : "";

        return `
          <article class="doi-card">
            <div>
              <div class="doi-card-top">
                <span class="cat-badge ${badgeClass}">${escapeHtml(item.categoryLabel)}</span>
                <span class="repo-tag">${escapeHtml(item.repo)} · ${escapeHtml(item.license)}</span>
              </div>
              <h3>${formatScientific(item.title)}</h3>
              <p class="doi-authors">${escapeHtml(item.authors)}</p>
              ${summaryHtml}
              <div class="doi-tags">${tagsHtml}</div>
              ${versionMetaHtml}
            </div>
            <div class="doi-card-footer">
              <a href="${doiUrl}" class="doi-link" target="_blank" rel="noopener noreferrer" title="Resolve DOI">
                ${escapeHtml(item.doi)} ↗
              </a>
              <button type="button" class="copy-btn" data-copy-doi="${escapeHtml(item.doi)}" aria-label="Copy DOI ${escapeHtml(item.doi)}">
                Copy DOI
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    doiGrid.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyToClipboard(`https://doi.org/${btn.dataset.copyDoi}`, "DOI", btn);
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setCategoryFilter(btn.dataset.filter);
      renderOpenScience();
    });
  });

  if (doiSearch) {
    const urlParams = new URLSearchParams(window.location.search);
    const urlQuery = urlParams.get("site") || urlParams.get("q");
    const urlFilter = urlParams.get("filter");
    if (urlFilter && ["all", "dataset", "code", "manual", "policy"].includes(urlFilter)) {
      setCategoryFilter(urlFilter);
    }
    if (urlQuery) {
      doiSearch.value = urlQuery;
    }
    doiSearch.addEventListener("input", renderOpenScience);
  }

  /* ---------- Selected Publications ---------- */
  function renderPublicationCard(p) {
    const doiMarkup = p.doi
      ? ` · <a href="https://doi.org/${encodeURIComponent(p.doi).replace(/%2F/g, "/")}" target="_blank" rel="noopener noreferrer" class="pub-doi-link">doi:${escapeHtml(p.doi)} ↗</a>`
      : "";
    const codeDoiMarkup = p.codeDoi
      ? ` · <a href="https://doi.org/${encodeURIComponent(p.codeDoi).replace(/%2F/g, "/")}" target="_blank" rel="noopener noreferrer" class="pub-doi-link">Code v1.1 DOI ↗</a>`
      : "";
    const noteMarkup = p.note
      ? `<p class="pub-ref-note">${escapeHtml(p.note)}${codeDoiMarkup}</p>`
      : "";
    const acceptedClass = p.status === "accepted" ? " pub-item--accepted" : "";
    const badgeClass = p.status === "accepted" ? " pub-badge--accepted" : "";

    return `
      <article class="pub-item${acceptedClass}">
        <div class="pub-meta-row">
          <span class="pub-year">${escapeHtml(p.year)}</span>
          <span class="pub-badge${badgeClass}">${escapeHtml(p.badge)}</span>
        </div>
        <h4 class="pub-title">${formatScientific(p.title)}</h4>
        <p class="pub-authors">${escapeHtml(p.authors)}</p>
        <p class="pub-journal"><em>${escapeHtml(p.journal)}</em>${doiMarkup}</p>
        ${noteMarkup}
      </article>
    `;
  }

  function renderPublications() {
    const pubList = document.getElementById("pub-list");
    if (!pubList) return;
    const published = DATA.selectedPublications.filter((p) => p.status !== "accepted");
    const accepted = DATA.selectedPublications.filter((p) => p.status === "accepted");

    const parts = published.map(renderPublicationCard);
    if (accepted.length > 0) {
      parts.push(`
        <div class="pub-group-divider" role="heading" aria-level="4">
          <span>Accepted &amp; In Press (2026)</span>
        </div>
      `);
      parts.push(...accepted.map(renderPublicationCard));
    }

    pubList.innerHTML = parts.join("");
  }

  /* ========================================================================
     SECTION 3B: CURATED PRESS & BILINGUAL OUTREACH GALLERY + LIGHTBOX
     ======================================================================== */
  const pressGrid = document.getElementById("press-grid");
  const pressCount = document.getElementById("press-count");
  const pressFilterBtns = document.querySelectorAll("#press-filters .filter-btn");
  const lightbox = document.getElementById("press-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxMeta = document.getElementById("lightbox-meta");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxPdf = document.getElementById("lightbox-pdf-link");
  const lightboxClose = document.getElementById("lightbox-close");

  let activePressCategory = "all";

  function openLightbox(item) {
    if (!lightbox || !lightboxImg || !item) return;
    lightboxMeta.textContent = `${item.outlet} · ${item.date}`;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
    lightboxImg.src = item.image;
    lightboxImg.alt = `${item.outlet} (${item.date}) — ${item.title}`;

    if (item.pdf && lightboxPdf) {
      lightboxPdf.href = item.pdf;
      lightboxPdf.textContent = item.pdfLabel || "Open Full Editorial PDF ↗";
      lightboxPdf.style.display = "inline-block";
    } else if (lightboxPdf) {
      lightboxPdf.href = item.image;
      lightboxPdf.textContent = "Open Full-Resolution Image in New Tab ↗";
      lightboxPdf.style.display = "inline-block";
    }

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lightboxImg) lightboxImg.src = "";
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  function renderPressGallery() {
    if (!pressGrid || !Array.isArray(DATA.pressGallery)) return;

    const items = DATA.pressGallery.filter(
      (item) => activePressCategory === "all" || item.category === activePressCategory
    );

    if (pressCount) {
      pressCount.textContent = `Showing ${items.length} of ${DATA.pressGallery.length} items`;
    }

    pressGrid.innerHTML = items
      .map((item) => {
        const pdfLink = item.pdf
          ? `<a href="${escapeHtml(item.pdf)}" class="press-pdf-link" target="_blank" rel="noopener noreferrer">${escapeHtml(item.pdfLabel || "Open PDF ↗")}</a>`
          : "";
        const extLink = item.url
          ? `<a href="${escapeHtml(item.url)}" class="press-pdf-link" target="_blank" rel="noopener noreferrer">${escapeHtml(item.urlLabel || "Read Online ↗")}</a>`
          : "";
        const urduSubtitle = item.urduTitle
          ? `<p class="press-urdu-subtitle" dir="rtl" lang="ur">${escapeHtml(item.urduTitle)}</p>`
          : "";

        let mediaHtml = "";
        if (item.image) {
          const posStyle = item.thumbPosition
            ? ` style="object-position: ${escapeHtml(item.thumbPosition)};"`
            : "";
          mediaHtml = `
            <button type="button" class="press-thumb-btn" data-open-lightbox="${escapeHtml(item.id)}" aria-label="View full clipping: ${escapeHtml(item.title)}">
              <img
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(item.outlet)} (${escapeHtml(item.date)}) — ${escapeHtml(item.title)}"
                class="press-thumb"${posStyle}
                loading="lazy"
                decoding="async"
              >
              <span class="press-zoom-pill">Inspect ↗</span>
            </button>
          `;
        } else if (item.credentialHeader) {
          const headerKicker = item.headerKicker || "Verified Credential";
          const headerHref = item.url || item.pdf;
          if (headerHref) {
            mediaHtml = `
              <a class="press-thumb-credential press-thumb-link" href="${escapeHtml(headerHref)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(item.urlLabel || item.pdfLabel || item.title)}">
                <span class="cred-kicker">${escapeHtml(headerKicker)}</span>
                <span class="cred-mark">${escapeHtml(item.outlet)}</span>
              </a>
            `;
          } else {
            mediaHtml = `
              <div class="press-thumb-credential" aria-hidden="true">
                <span class="cred-kicker">${escapeHtml(headerKicker)}</span>
                <span class="cred-mark">${escapeHtml(item.outlet)}</span>
              </div>
            `;
          }
        } else if (item.url) {
          mediaHtml = `
            <a class="press-thumb-btn press-thumb-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="Read online article: ${escapeHtml(item.title)}">
              <div class="press-thumb-editorial">
                <span class="ed-kicker">${escapeHtml(item.outlet)} · ${escapeHtml(item.date)}</span>
                ${item.urduTitle ? `<span class="ed-urdu" dir="rtl" lang="ur">${escapeHtml(item.urduTitle)}</span>` : ""}
                <span class="ed-sub">${escapeHtml(item.title)}</span>
              </div>
              <span class="press-zoom-pill">${escapeHtml(item.urlLabel || "Read Online ↗")}</span>
            </a>
          `;
        }

        return `
          <article class="press-card" data-press-id="${escapeHtml(item.id)}">
            ${mediaHtml}
            <div class="press-body">
              <div class="press-meta-row">
                <span class="press-outlet">${escapeHtml(item.outlet)}</span>
                <span class="press-date">${escapeHtml(item.date)}</span>
              </div>
              <h4>${escapeHtml(item.title)}</h4>
              ${urduSubtitle}
              <p class="press-caption">${escapeHtml(item.caption)}</p>
              <div class="press-actions">
                <span class="press-badge">${escapeHtml(item.badge)}</span>
                ${extLink}${pdfLink}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Graceful fallback if an optional asset image has not been uploaded yet (no broken image icon)
    pressGrid.querySelectorAll(".press-thumb").forEach((img) => {
      img.addEventListener("error", () => {
        const btn = img.closest(".press-thumb-btn");
        const card = img.closest(".press-card");
        const item = DATA.pressGallery.find((x) => x.id === card?.dataset.pressId);
        if (!btn || !item) return;
        btn.disabled = !item.pdf;
        btn.style.cursor = item.pdf ? "pointer" : "default";
        btn.innerHTML = `
          <div class="press-thumb-fallback">
            <span class="fb-outlet">${escapeHtml(item.outlet)}</span>
            <span class="fb-headline">${escapeHtml(item.title)}</span>
            <span class="fb-date">${escapeHtml(item.date)} · ${item.pdf ? "Full PDF Available Below" : "Archival Press Record"}</span>
          </div>
        `;
      });
    });

    pressGrid.querySelectorAll("[data-open-lightbox]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = DATA.pressGallery.find((x) => x.id === btn.dataset.openLightbox);
        if (!item) return;
        const imgStillPresent = btn.querySelector("img.press-thumb");
        if (imgStillPresent) {
          openLightbox(item);
        } else if (item.pdf) {
          window.open(item.pdf, "_blank", "noopener,noreferrer");
        }
      });
    });
  }

  pressFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activePressCategory = btn.dataset.pressFilter;
      pressFilterBtns.forEach((b) => {
        const match = b === btn;
        b.classList.toggle("is-active", match);
        b.setAttribute("aria-selected", String(match));
      });
      renderPressGallery();
    });
  });

  if (pressFilterBtns.length > 0) {
    const urlPressParam = new URLSearchParams(window.location.search).get("press");
    if (urlPressParam && ["all", "english", "urdu", "patent"].includes(urlPressParam)) {
      activePressCategory = urlPressParam;
      pressFilterBtns.forEach((b) => {
        const match = b.dataset.pressFilter === urlPressParam;
        b.classList.toggle("is-active", match);
        b.setAttribute("aria-selected", String(match));
      });
    }
  }

  /* Featured Minute Mirror Op-Ed Lightbox Binding */
  const mmThumbBtn = document.getElementById("open-minute-mirror-thumb");
  const mmActionBtn = document.getElementById("open-minute-mirror-btn");
  const minuteMirrorItem = {
    outlet: "Minute Mirror (Lahore | Karachi | Islamabad)",
    date: "Tuesday, 1 December 2026 (Vol. 6, Serial 1953)",
    title: "Pakistan's environmental data doesn't need more journals",
    caption: "By Dr Adnan Ahmad Qazi — National Op-Ed · Science Policy (written in a personal capacity).",
    image: "assets/press/minute-mirror-op-ed-2026-12-01.jpg",
    pdf: "assets/press/minute-mirror-op-ed-2026-12-01.jpg",
    pdfLabel: "Open Full-Resolution Clipping in New Tab ↗"
  };

  if (mmThumbBtn) {
    mmThumbBtn.addEventListener("click", () => openLightbox(minuteMirrorItem));
  }
  if (mmActionBtn) {
    mmActionBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openLightbox(minuteMirrorItem);
    });
  }

  /* Press & Innovation Carousel Controller (.pc) */
  function initPressCarousel() {
    document.querySelectorAll(".pc").forEach((root) => {
      const track = root.querySelector(".pc-track");
      const slides = Array.from(root.querySelectorAll(".pc-slide"));
      const dotsBox = root.querySelector(".pc-dots");
      const cur = root.querySelector(".pc-cur");
      const tot = root.querySelector(".pc-tot");
      const play = root.querySelector(".pc-play");
      const prevBtn = root.querySelector(".pc-prev");
      const nextBtn = root.querySelector(".pc-next");
      if (!track || slides.length === 0) return;

      let i = 0;
      const n = slides.length;
      let timer = null;
      let paused = false;
      const DELAY = 6000;
      const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (tot) tot.textContent = String(n);
      if (dotsBox) dotsBox.innerHTML = "";

      const dots = slides.map((_, k) => {
        const d = document.createElement("button");
        d.type = "button";
        d.className = "pc-dot";
        d.setAttribute("aria-label", `Go to slide ${k + 1}`);
        d.addEventListener("click", () => {
          go(k);
          restart();
        });
        if (dotsBox) dotsBox.appendChild(d);
        return d;
      });

      function go(k) {
        i = (k + n) % n;
        track.style.transform = `translateX(${-100 * i}%)`;
        slides.forEach((s, j) => {
          s.setAttribute("aria-hidden", String(j !== i));
          s.querySelectorAll("a, button").forEach((el) => {
            el.tabIndex = j === i ? 0 : -1;
          });
        });
        dots.forEach((d, j) => d.setAttribute("aria-current", String(j === i)));
        if (cur) cur.textContent = String(i + 1);
      }

      function start() {
        if (!paused && !reduce) {
          stop();
          timer = setInterval(() => go(i + 1), DELAY);
        }
      }

      function stop() {
        clearInterval(timer);
        timer = null;
      }

      function restart() {
        stop();
        start();
      }

      if (prevBtn) prevBtn.addEventListener("click", () => { go(i - 1); restart(); });
      if (nextBtn) nextBtn.addEventListener("click", () => { go(i + 1); restart(); });

      root.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { go(i - 1); restart(); }
        if (e.key === "ArrowRight") { go(i + 1); restart(); }
      });

      root.addEventListener("mouseenter", stop);
      root.addEventListener("mouseleave", start);
      root.addEventListener("focusin", stop);
      root.addEventListener("focusout", start);

      if (play) {
        play.addEventListener("click", () => {
          paused = !paused;
          play.textContent = paused ? "Play" : "Pause";
          play.setAttribute("aria-label", paused ? "Start automatic slide rotation" : "Pause automatic slide rotation");
          if (paused) stop();
          else start();
        });
        if (reduce) {
          paused = true;
          play.textContent = "Play";
        }
      }

      let x0 = null;
      let y0 = null;
      track.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        x0 = e.touches[0].clientX;
        y0 = e.touches[0].clientY;
        stop();
      }, { passive: true });
      track.addEventListener("touchend", (e) => {
        if (x0 === null || y0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        const dy = e.changedTouches[0].clientY - y0;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          go(dx < 0 ? i + 1 : i - 1);
        }
        x0 = null;
        y0 = null;
        start();
      }, { passive: true });

      go(0);
      start();
    });
  }

  /* Top-Right Hero Latest News & Press Controller */
  function initLatestNewsBox() {
    const box = document.getElementById("latest-news-box");
    const stage = document.getElementById("news-stage");
    const counter = document.getElementById("news-counter");
    const dotsBox = document.getElementById("news-dots");
    const prevBtn = document.getElementById("news-prev");
    const nextBtn = document.getElementById("news-next");
    const pauseBtn = document.getElementById("news-pause");
    const items = Array.isArray(DATA.latestNews) ? DATA.latestNews : [];

    if (!box || !stage || items.length === 0) return;

    let idx = 0;
    let timer = null;
    let paused = false;
    const DELAY = 5500;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (dotsBox) dotsBox.innerHTML = "";
    const dots = items.map((item, k) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "news-dot";
      d.setAttribute("aria-label", `Show news item ${k + 1}: ${item.title}`);
      d.addEventListener("click", () => {
        render(k);
        restart();
      });
      if (dotsBox) dotsBox.appendChild(d);
      return d;
    });

    function openItemAction(item) {
      if (item.pressId && Array.isArray(DATA.pressGallery)) {
        const pressItem = DATA.pressGallery.find((p) => p.id === item.pressId);
        if (pressItem && pressItem.image) {
          openLightbox(pressItem);
          return;
        }
      }
      if (item.url) {
        window.open(item.url, "_blank", "noopener,noreferrer");
        return;
      }
      if (item.href) {
        if (item.href.startsWith("#")) {
          const target = document.querySelector(item.href);
          if (target) target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
        } else {
          window.location.href = item.href;
        }
      }
    }

    function render(k) {
      idx = (k + items.length) % items.length;
      const item = items[idx];
      if (counter) counter.textContent = `${idx + 1} / ${items.length}`;
      dots.forEach((d, j) => d.setAttribute("aria-current", String(j === idx)));

      let headlineMarkup = "";
      let actionMarkup = "";
      if (item.url) {
        headlineMarkup = `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>`;
        actionMarkup = `<a href="${escapeHtml(item.url)}" class="news-item-action" target="_blank" rel="noopener noreferrer">${escapeHtml(item.actionLabel || "Read Online ↗")}</a>`;
      } else if (item.href) {
        headlineMarkup = `<a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a>`;
        actionMarkup = `<a href="${escapeHtml(item.href)}" class="news-item-action">${escapeHtml(item.actionLabel || "View Section ↓")}</a>`;
      } else {
        headlineMarkup = `<button type="button" data-news-trigger="true">${escapeHtml(item.title)}</button>`;
        actionMarkup = `<button type="button" class="news-item-action" data-news-trigger="true">${escapeHtml(item.actionLabel || "Inspect Clipping ↗")}</button>`;
      }

      const urduMarkup = item.urduTitle
        ? `<div class="news-urdu" dir="rtl" lang="ur">${escapeHtml(item.urduTitle)}</div>`
        : "";

      stage.innerHTML = `
        <div class="news-meta-row">
          <span class="news-date-pill">${escapeHtml(item.date)}</span>
          <span class="news-outlet-label">${escapeHtml(item.outlet)}</span>
          <span class="news-tag-pill">${escapeHtml(item.tag)}</span>
        </div>
        <h3 class="news-headline">${headlineMarkup}</h3>
        ${urduMarkup}
        <p class="news-excerpt">${escapeHtml(item.excerpt)}</p>
        <div class="news-item-footer">${actionMarkup}</div>
      `;

      // Restart subtle fade animation
      stage.style.animation = "none";
      void stage.offsetWidth;
      stage.style.animation = "";

      stage.querySelectorAll("[data-news-trigger]").forEach((btn) => {
        btn.addEventListener("click", () => openItemAction(item));
      });
    }

    function start() {
      if (!paused && !reduce) {
        stop();
        timer = setInterval(() => render(idx + 1), DELAY);
      }
    }

    function stop() {
      clearInterval(timer);
      timer = null;
    }

    function restart() {
      stop();
      start();
    }

    if (prevBtn) prevBtn.addEventListener("click", () => { render(idx - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { render(idx + 1); restart(); });

    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        paused = !paused;
        pauseBtn.textContent = paused ? "Play" : "Pause";
        pauseBtn.setAttribute("aria-label", paused ? "Resume automatic news rotation" : "Pause automatic news rotation");
        if (paused) stop();
        else start();
      });
      if (reduce) {
        paused = true;
        pauseBtn.textContent = "Play";
      }
    }

    let newsTouchX = null;
    let newsTouchY = null;
    stage.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      newsTouchX = e.touches[0].clientX;
      newsTouchY = e.touches[0].clientY;
      stop();
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (newsTouchX === null || newsTouchY === null) return;
      const dx = e.changedTouches[0].clientX - newsTouchX;
      const dy = e.changedTouches[0].clientY - newsTouchY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        render(dx < 0 ? idx + 1 : idx - 1);
      }
      newsTouchX = null;
      newsTouchY = null;
      restart();
    }, { passive: true });

    box.addEventListener("mouseenter", stop);
    box.addEventListener("mouseleave", start);
    box.addEventListener("focusin", stop);
    box.addEventListener("focusout", start);
    box.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { render(idx - 1); restart(); }
      if (e.key === "ArrowRight") { render(idx + 1); restart(); }
    });

    render(0);
    start();
  }

  /* ========================================================================
     RESEARCH SUPERVISION & ALUMNI DIRECTORY + PROFILE MODAL
     ======================================================================== */
  function initSupervisionDirectory() {
    const phdGrid = document.getElementById("phd-scholars-grid");
    const alumniGrid = document.getElementById("mphil-alumni-grid");
    const ongoingGrid = document.getElementById("ongoing-scholars-grid");
    const filterBtns = document.querySelectorAll("#supervision-filters .filter-btn");
    const groups = document.querySelectorAll("[data-supervision-group]");
    const modal = document.getElementById("scholar-modal");
    const modalClose = document.getElementById("scholar-modal-close");

    if ((!phdGrid && !alumniGrid && !ongoingGrid) || !DATA.supervision || !Array.isArray(DATA.supervision.scholars)) {
      return;
    }

    const scholars = DATA.supervision.scholars;

    function buildScholarCard(s) {
      const portraitHtml = s.photo && s.photoConsent
        ? `<img src="${escapeHtml(s.photo)}" alt="Portrait of ${escapeHtml(s.name)}" class="scholar-photo" loading="lazy" decoding="async">`
        : `<div class="scholar-monogram" aria-hidden="true"><span>${escapeHtml(s.initials)}</span><small>Portrait on permission</small></div>`;

      const statusCls = `scholar-status scholar-status--${escapeHtml(s.statusType || "archived")}`;
      const primaryLink = Array.isArray(s.links) && s.links.length > 0
        ? `<a href="${escapeHtml(s.links[0].url)}" class="scholar-ext-link" target="_blank" rel="noopener noreferrer">${escapeHtml(s.links[0].label)}</a>`
        : "";

      return `
        <article class="scholar-card" data-scholar-id="${escapeHtml(s.id)}">
          <div class="scholar-portrait-frame">
            ${portraitHtml}
          </div>
          <div class="scholar-body">
            <div class="scholar-top-meta">
              <span class="${statusCls}">${escapeHtml(s.status)}</span>
            </div>
            <h3 class="scholar-name">${escapeHtml(s.name)}</h3>
            <p class="scholar-degree">${escapeHtml(s.degree)} · ${escapeHtml(s.role)}</p>
            <p class="scholar-inst">${escapeHtml(s.institution)}</p>
            <p class="scholar-topic">${formatScientific(s.topic)}</p>
            <div class="scholar-footer">
              <button type="button" class="scholar-detail-btn" data-open-scholar="${escapeHtml(s.id)}" aria-label="View profile details for ${escapeHtml(s.name)}">
                Profile Details →
              </button>
              ${primaryLink}
            </div>
          </div>
        </article>
      `;
    }

    if (phdGrid) {
      phdGrid.innerHTML = scholars.filter((s) => s.group === "phd").map(buildScholarCard).join("");
    }
    if (alumniGrid) {
      alumniGrid.innerHTML = scholars.filter((s) => s.group === "mphil-alumni").map(buildScholarCard).join("");
    }
    if (ongoingGrid) {
      ongoingGrid.innerHTML = scholars.filter((s) => s.ongoing).map(buildScholarCard).join("");
    }

    function openScholarModal(s) {
      if (!modal || !s) return;
      const mName = document.getElementById("scholar-modal-name");
      const mMeta = document.getElementById("scholar-modal-meta");
      const mStatus = document.getElementById("scholar-modal-status");
      const mRole = document.getElementById("scholar-modal-role");
      const mInst = document.getElementById("scholar-modal-inst");
      const mTopic = document.getElementById("scholar-modal-topic");
      const mDetails = document.getElementById("scholar-modal-details");
      const mLinks = document.getElementById("scholar-modal-links");

      if (mMeta) mMeta.textContent = `${s.degree} · ${s.cohortTag}`;
      if (mName) mName.textContent = s.name;
      if (mStatus) {
        mStatus.textContent = s.status;
        mStatus.className = `scholar-status scholar-status--${s.statusType || "archived"}`;
      }
      if (mRole) mRole.textContent = s.role;
      if (mInst) mInst.textContent = s.institution;
      if (mTopic) mTopic.innerHTML = formatScientific(s.topic);
      if (mDetails) mDetails.innerHTML = formatScientific(s.details || "");
      if (mLinks) {
        if (Array.isArray(s.links) && s.links.length > 0) {
          mLinks.innerHTML = s.links
            .map((l) => `<a href="${escapeHtml(l.url)}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`)
            .join("");
          mLinks.style.display = "flex";
        } else {
          mLinks.innerHTML = "";
          mLinks.style.display = "none";
        }
      }

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (modalClose) modalClose.focus();
    }

    function closeScholarModal() {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-open-scholar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const match = scholars.find((s) => s.id === btn.dataset.openScholar);
        if (match) openScholarModal(match);
      });
    });

    if (modalClose) modalClose.addEventListener("click", closeScholarModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeScholarModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
        closeScholarModal();
      }
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.supFilter;
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        groups.forEach((sec) => {
          const match = target === "all" || sec.dataset.supervisionGroup === target;
          sec.hidden = !match;
        });
      });
    });
  }

  /* ---------- Boot ---------- */
  initScrollNavigation();
  initMap();
  renderOpenScience();
  renderPublications();
  renderPressGallery();
  initPressCarousel();
  initLatestNewsBox();
  initSupervisionDirectory();
})();
