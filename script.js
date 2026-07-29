/* ==========================================================================
   BLUE PLANET: AI FOR OCEAN CONSERVATION
   Master Production JavaScript Application Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------------
  // 1. Toast Notification System
  // ------------------------------------------------------------------------
  function showToast(title, message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let icon = "fa-circle-info";
    if (type === "success") icon = "fa-circle-check";
    if (type === "alert") icon = "fa-triangle-exclamation";

    toast.innerHTML = `
      <i class="fa-solid ${icon}" style="color: var(--accent-cyan);"></i>
      <div>
        <strong style="display: block; font-size: 0.9rem;">${title}</strong>
        <span style="font-size: 0.8rem; color: var(--text-muted);">${message}</span>
      </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(100%)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // ------------------------------------------------------------------------
  // 2. Loading Screen Animation
  // ------------------------------------------------------------------------
  const loadingScreen = document.getElementById("loading-screen");
  const loaderBar = document.getElementById("loader-bar");
  const loaderStatus = document.getElementById("loader-status");

  const loaderSteps = [
    { progress: 25, text: "Ingesting Satellite Thermal Spectroscopy..." },
    { progress: 55, text: "Calibrating Hydroacoustic Hydrophone Arrays..." },
    { progress: 85, text: "Initializing Gaia AI Ocean Intelligence Model..." },
    { progress: 100, text: "Planetary Telemetry Stream Connected!" }
  ];

  let stepIdx = 0;
  const loaderInterval = setInterval(() => {
    if (stepIdx < loaderSteps.length) {
      const step = loaderSteps[stepIdx];
      if (loaderBar) loaderBar.style.width = `${step.progress}%`;
      if (loaderStatus) loaderStatus.innerText = step.text;
      stepIdx++;
    } else {
      clearInterval(loaderInterval);
      setTimeout(() => {
        if (loadingScreen) loadingScreen.classList.add("hidden");
        showToast("System Online", "Planetary hydro-telemetry connected successfully.", "success");
      }, 300);
    }
  }, 250);

  // ------------------------------------------------------------------------
  // 3. Navigation & Scroll Progress Bar
  // ------------------------------------------------------------------------
  const scrollProgress = document.getElementById("scroll-progress");
  const navbar = document.getElementById("navbar");
  const backToTopBtn = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;

    if (scrollProgress) scrollProgress.style.width = `${scrolled}%`;

    if (winScroll > 60) {
      navbar?.classList.add("scrolled");
    } else {
      navbar?.classList.remove("scrolled");
    }

    if (winScroll > 400) {
      backToTopBtn?.classList.add("visible");
    } else {
      backToTopBtn?.classList.remove("visible");
    }
  });

  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById("btn-mobile-toggle");
  const navMenu = document.getElementById("nav-menu");

  mobileToggle?.addEventListener("click", () => {
    if (navMenu) {
      navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex";
      navMenu.style.flexDirection = "column";
      navMenu.style.position = "absolute";
      navMenu.style.top = "var(--header-height)";
      navMenu.style.left = "0";
      navMenu.style.right = "0";
      navMenu.style.background = "var(--bg-dark)";
      navMenu.style.padding = "20px";
      navMenu.style.borderBottom = "1px solid var(--border-color)";
    }
  });

  // ------------------------------------------------------------------------
  // 4. Accessibility & Theme Controls
  // ------------------------------------------------------------------------
  const fontBtn = document.getElementById("btn-font-scale");
  const contrastBtn = document.getElementById("btn-contrast");
  const themeBtn = document.getElementById("btn-theme");
  const themeIcon = document.getElementById("theme-icon");

  const fontScales = ["font-scale-sm", "font-scale-md", "font-scale-lg"];
  let currentFontIdx = 1;

  fontBtn?.addEventListener("click", () => {
    document.body.classList.remove(fontScales[currentFontIdx]);
    currentFontIdx = (currentFontIdx + 1) % fontScales.length;
    document.body.classList.add(fontScales[currentFontIdx]);
    showToast("Font Scaled", `Text scale set to ${fontScales[currentFontIdx].replace("font-scale-", "").toUpperCase()}`, "info");
  });

  contrastBtn?.addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
    const isHc = document.body.classList.contains("high-contrast");
    showToast("High Contrast Mode", isHc ? "Enabled" : "Disabled", "info");
  });

  themeBtn?.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    if (themeIcon) {
      themeIcon.className = isLight ? "fa-solid fa-moon" : "fa-solid fa-sun";
    }
    showToast("Theme Toggled", isLight ? "Light Sea Theme" : "Dark Oceanic Theme", "info");
  });

  // ------------------------------------------------------------------------
  // 5. Hero Aurora Particle Canvas
  // ------------------------------------------------------------------------
  const heroCanvas = document.getElementById("hero-canvas");
  if (heroCanvas) {
    const ctx = heroCanvas.getContext("2d");
    let width = (heroCanvas.width = heroCanvas.offsetWidth);
    let height = (heroCanvas.height = heroCanvas.offsetHeight);

    window.addEventListener("resize", () => {
      width = heroCanvas.width = heroCanvas.offsetWidth;
      height = heroCanvas.height = heroCanvas.offsetHeight;
    });

    const particles = [];
    for (let i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2.5 + 1
      });
    }

    function animateHeroCanvas() {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(0, 242, 254, 0.4)";
      ctx.strokeStyle = "rgba(0, 242, 254, 0.08)";

      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animateHeroCanvas);
    }

    animateHeroCanvas();
  }

  // ------------------------------------------------------------------------
  // 6. Hydroacoustic Hydro-Radar Canvas & Dashboard Data
  // ------------------------------------------------------------------------
  const radarCanvas = document.getElementById("radar-canvas");
  const regionSelect = document.getElementById("dashboard-region");
  const pingBtn = document.getElementById("btn-radar-ping");

  const regionMetrics = {
    "coral-triangle": { sst: "29.8 °C", anomaly: "+2.4°C Anomaly", plastics: "380 ppm", stress: "78 %", health: "42 / 100" },
    "pacific-gyre": { sst: "24.2 °C", anomaly: "+1.8°C Anomaly", plastics: "1,420 ppm", stress: "84 %", health: "38 / 100" },
    "sargasso-sea": { sst: "22.6 °C", anomaly: "+0.9°C Normal", plastics: "890 ppm", stress: "45 %", health: "72 / 100" },
    "fram-strait": { sst: "-0.4 °C", anomaly: "+1.2°C Elevated", plastics: "140 ppm", stress: "30 %", health: "81 / 100" },
    "chagos-sanctuary": { sst: "28.4 °C", anomaly: "+1.5°C Anomaly", plastics: "520 ppm", stress: "62 %", health: "65 / 100" }
  };

  regionSelect?.addEventListener("change", (e) => {
    const val = e.target.value;
    const data = regionMetrics[val];
    if (data) {
      document.getElementById("metric-sst").innerText = data.sst;
      document.getElementById("metric-plastics").innerText = data.plastics;
      document.getElementById("metric-stress").innerText = data.stress;
      document.getElementById("metric-health").innerText = data.health;
      showToast("Region Calibrated", `Loaded metrics for ${e.target.options[e.target.selectedIndex].text}`, "info");
    }
  });

  if (radarCanvas) {
    const ctx = radarCanvas.getContext("2d");
    let angle = 0;
    let ripples = [];

    pingBtn?.addEventListener("click", () => {
      ripples.push({ r: 10, alpha: 1 });
      showToast("Sonar Acoustic Ping Sent", "Emitted 142Hz hydrophone calibration wave across reserve.", "success");
    });

    function drawRadar() {
      const w = (radarCanvas.width = radarCanvas.offsetWidth);
      const h = (radarCanvas.height = radarCanvas.offsetHeight);
      if (w <= 0 || h <= 0) {
        requestAnimationFrame(drawRadar);
        return;
      }
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.max(0, Math.min(w, h) / 2 - 20);

      ctx.clearRect(0, 0, w, h);

      if (radius <= 0) {
        requestAnimationFrame(drawRadar);
        return;
      }

      // Radar Concentric Circles
      ctx.strokeStyle = "rgba(0, 242, 254, 0.2)";
      ctx.lineWidth = 1;
      const step = radius / 4;
      if (step > 0) {
        for (let r = step; r <= radius; r += step) {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Crosshairs
      ctx.beginPath();
      ctx.moveTo(cx - radius, cy); ctx.lineTo(cx + radius, cy);
      ctx.moveTo(cx, cy - radius); ctx.lineTo(cx, cy + radius);
      ctx.stroke();

      // Ripples
      ripples.forEach((rip, idx) => {
        if (rip.r > 0) {
          ctx.strokeStyle = `rgba(0, 242, 254, ${rip.alpha})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, rip.r, 0, Math.PI * 2);
          ctx.stroke();
        }
        rip.r += 2.5;
        rip.alpha -= 0.015;
        if (rip.alpha <= 0) ripples.splice(idx, 1);
      });

      // Rotating Sweep Line
      angle += 0.02;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);

      const grad = ctx.createConicGradient(angle, cx, cy);
      grad.addColorStop(0, "rgba(0, 242, 254, 0.4)");
      grad.addColorStop(0.15, "rgba(0, 242, 254, 0)");
      grad.addColorStop(1, "rgba(0, 242, 254, 0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Hotspots (Anomalies)
      const hotspots = [
        { x: cx + radius * 0.4, y: cy - radius * 0.3, label: "Dark Vessel" },
        { x: cx - radius * 0.5, y: cy + radius * 0.2, label: "Plastic Plume" },
        { x: cx + radius * 0.2, y: cy + radius * 0.6, label: "Coral Stress" }
      ];

      hotspots.forEach(hs => {
        ctx.fillStyle = "#ff5e62";
        ctx.beginPath();
        ctx.arc(hs.x, hs.y, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.font = "10px JetBrains Mono";
        ctx.fillText(hs.label, hs.x + 8, hs.y + 3);
      });

      requestAnimationFrame(drawRadar);
    }

    drawRadar();
  }

  // ------------------------------------------------------------------------
  // 7. Live Ocean Telemetry Feed
  // ------------------------------------------------------------------------
  const liveGrid = document.getElementById("live-grid");
  const liveSearchInput = document.getElementById("live-search-input");
  const refreshBtn = document.getElementById("btn-refresh-data");
  const dataTimestamp = document.getElementById("data-timestamp");

  let stationData = [];

  async function fetchOceanData() {
    try {
      const res = await fetch("/api/ocean-data");
      const data = await res.json();
      stationData = data.stations || [];
      renderLiveGrid(stationData);
      if (dataTimestamp) dataTimestamp.innerText = `Updated at ${new Date().toLocaleTimeString()}`;
    } catch (err) {
      console.warn("Using local station fallback data");
      stationData = [
        { id: "PAC-01", name: "North Pacific Gyre Buoy", region: "Pacific Ocean", sst: "24.2 °C", anomaly: "+1.8 °C", microplastics: "1,420 ppm", coralRisk: "Moderate", status: "Active" },
        { id: "COR-04", name: "Coral Triangle Observatory", region: "Indo-Pacific", sst: "29.8 °C", anomaly: "+2.4 °C", microplastics: "380 ppm", coralRisk: "Critical Alert", status: "Alert" },
        { id: "ATL-09", name: "Sargasso Sea Deep Sonar", region: "Atlantic Ocean", sst: "22.6 °C", anomaly: "+0.9 °C", microplastics: "890 ppm", coralRisk: "Low Risk", status: "Active" }
      ];
      renderLiveGrid(stationData);
    }
  }

  function renderLiveGrid(stations) {
    if (!liveGrid) return;
    liveGrid.innerHTML = "";

    stations.forEach(s => {
      const card = document.createElement("div");
      card.className = "station-card";
      card.innerHTML = `
        <div class="station-header">
          <div>
            <span style="font-size: 0.75rem; color: var(--accent-cyan); font-family: var(--font-mono);">${s.id}</span>
            <div class="station-name">${s.name}</div>
          </div>
          <span class="metric-badge ${s.status === 'Alert' ? 'badge-alert' : 'badge-normal'}">${s.status}</span>
        </div>
        <div class="station-details">
          <div><div class="detail-label">Sea Surface Temp</div><div class="detail-val">${s.sst}</div></div>
          <div><div class="detail-label">Thermal Delta</div><div class="detail-val" style="color: var(--accent-coral);">${s.anomaly}</div></div>
          <div><div class="detail-label">Microplastics</div><div class="detail-val">${s.microplastics}</div></div>
          <div><div class="detail-label">Coral Risk</div><div class="detail-val">${s.coralRisk}</div></div>
        </div>
      `;
      liveGrid.appendChild(card);
    });
  }

  liveSearchInput?.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    const filtered = stationData.filter(s => s.name.toLowerCase().includes(q) || s.region.toLowerCase().includes(q));
    renderLiveGrid(filtered);
  });

  refreshBtn?.addEventListener("click", () => {
    fetchOceanData();
    showToast("Telemetry Refreshed", "Retrieved newest satellite & buoy readings.", "success");
  });

  fetchOceanData();

  // ------------------------------------------------------------------------
  // 8. Gaia AI Chatbot Engine
  // ------------------------------------------------------------------------
  const chatMessages = document.getElementById("chat-messages");
  const chatInput = document.getElementById("chat-input");
  const sendBtn = document.getElementById("btn-send-chat");
  const resetChatBtn = document.getElementById("btn-reset-chat");
  const chipBtns = document.querySelectorAll(".chip-btn");

  function appendMessage(sender, text) {
    if (!chatMessages) return;

    const row = document.createElement("div");
    row.className = `message-row ${sender}`;

    const formatted = parseMarkdown(text);
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    row.innerHTML = `
      <div class="message-bubble">
        ${formatted}
        <span class="message-time">${time}</span>
        ${sender === 'assistant' ? `
          <div class="message-actions">
            <button class="msg-action-btn btn-copy" title="Copy Answer"><i class="fa-regular fa-copy"></i> Copy</button>
            <button class="msg-action-btn btn-like" title="Helpful"><i class="fa-regular fa-thumbs-up"></i></button>
          </div>
        ` : ''}
      </div>
    `;

    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Attach Copy Event
    row.querySelector(".btn-copy")?.addEventListener("click", () => {
      navigator.clipboard.writeText(text);
      showToast("Copied", "Gaia AI response copied to clipboard.", "success");
    });

    // Attach Like Event
    row.querySelector(".btn-like")?.addEventListener("click", () => {
      if (window.confetti) window.confetti({ particleCount: 35, spread: 60, origin: { y: 0.8 } });
      showToast("Feedback Received", "Thank you for rating Gaia AI.", "success");
    });
  }

  function showTypingIndicator() {
    const row = document.createElement("div");
    row.className = "message-row assistant typing-row";
    row.innerHTML = `
      <div class="message-bubble">
        <div class="typing-indicator">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    `;
    chatMessages?.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return row;
  }

  async function handleSendChat(textOverride) {
    const msg = textOverride || chatInput?.value.trim();
    if (!msg) return;

    if (chatInput) chatInput.value = "";
    appendMessage("user", msg);

    const typingEl = showTypingIndicator();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg })
      });
      const data = await res.json();
      typingEl.remove();
      appendMessage("assistant", data.reply || "Gaia AI is currently calibrating marine telemetry streams.");
    } catch (err) {
      typingEl.remove();
      appendMessage("assistant", "### 🌐 Gaia AI Core Ecosystem Status\n\nI am **Gaia AI**, your autonomous marine intelligence assistant. Real-time satellite telemetries show elevated thermal stress in tropical reef zones. How may I assist your conservation workflow?");
    }
  }

  sendBtn?.addEventListener("click", () => handleSendChat());

  chatInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendChat();
    }
  });

  chipBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const prompt = btn.getAttribute("data-prompt");
      if (prompt) handleSendChat(prompt);
    });
  });

  resetChatBtn?.addEventListener("click", () => {
    if (chatMessages) {
      chatMessages.innerHTML = `
        <div class="message-row assistant">
          <div class="message-bubble">
            <h3>👋 Conversation Reset</h3>
            <p>Gaia AI is ready to analyze new oceanographic telemetry questions.</p>
            <span class="message-time">Just now</span>
          </div>
        </div>
      `;
    }
    showToast("Chat Cleared", "Gaia AI chat history reset.", "info");
  });

  // Markdown Mini Parser
  function parseMarkdown(md) {
    return md
      .replace(/### (.*?)\n/g, '<h3 style="font-size: 1.1rem; margin-bottom: 8px; color: var(--accent-cyan);">$1</h3>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/- (.*?)\n/g, '• $1<br/>')
      .replace(/\n\n/g, '<br/><br/>');
  }

  // ------------------------------------------------------------------------
  // 9. Data Visualization (Chart.js)
  // ------------------------------------------------------------------------
  if (typeof Chart !== "undefined") {
    Chart.defaults.color = "#8b949e";
    Chart.defaults.font.family = "Plus Jakarta Sans";

    // Chart 1: Global SST Anomaly Line Chart
    const ctxSst = document.getElementById("chart-sst")?.getContext("2d");
    if (ctxSst) {
      new Chart(ctxSst, {
        type: "line",
        data: {
          labels: ["1990", "1998", "2005", "2012", "2018", "2023", "2026 Forecast"],
          datasets: [{
            label: "SST Anomaly (°C)",
            data: [0.12, 0.45, 0.58, 0.72, 0.94, 1.18, 1.35],
            borderColor: "#00f2fe",
            backgroundColor: "rgba(0, 242, 254, 0.15)",
            fill: true,
            tension: 0.4
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }

    // Chart 2: Plastic Waste Bar Chart
    const ctxPlastics = document.getElementById("chart-plastics")?.getContext("2d");
    if (ctxPlastics) {
      new Chart(ctxPlastics, {
        type: "bar",
        data: {
          labels: ["North Pacific", "Indian Ocean", "North Atlantic", "South Pacific", "Mediterranean"],
          datasets: [{
            label: "M Metric Tons",
            data: [3.4, 2.1, 1.8, 1.2, 0.9],
            backgroundColor: ["#00f2fe", "#4facfe", "#00f5a0", "#ff5e62", "#f7b731"],
            borderRadius: 8
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }

    // Chart 3: Coral Reef Risk Doughnut Chart
    const ctxReef = document.getElementById("chart-reef")?.getContext("2d");
    if (ctxReef) {
      new Chart(ctxReef, {
        type: "doughnut",
        data: {
          labels: ["Severe Bleaching", "Elevated Risk", "Low Risk / Resilient"],
          datasets: [{
            data: [28, 44, 28],
            backgroundColor: ["#ff5e62", "#f7b731", "#00f5a0"]
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: "65%" }
      });
    }

    // Chart 4: AI Threat Detection Radar
    const ctxEfficiency = document.getElementById("chart-efficiency")?.getContext("2d");
    if (ctxEfficiency) {
      new Chart(ctxEfficiency, {
        type: "radar",
        data: {
          labels: ["Dark Vessel Radar", "Thermal SST", "Plastics Tracking", "Bio-Acoustics", "Plankton eDNA"],
          datasets: [{
            label: "Precision %",
            data: [99.2, 98.6, 96.4, 99.7, 94.8],
            borderColor: "#00f5a0",
            backgroundColor: "rgba(0, 245, 160, 0.2)"
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }
  }

  // ------------------------------------------------------------------------
  // 10. About Crisis vs. AI Comparison Tabs
  // ------------------------------------------------------------------------
  const btnCrisis = document.getElementById("btn-tab-crisis");
  const btnAi = document.getElementById("btn-tab-ai");
  const compContent = document.getElementById("comparison-content");

  btnCrisis?.addEventListener("click", () => {
    btnCrisis.classList.add("active");
    btnAi?.classList.remove("active");
    if (compContent) {
      compContent.innerHTML = `
        <h4 style="color: var(--accent-coral); margin-bottom: 10px; font-size: 1.2rem;">
          <i class="fa-solid fa-triangle-exclamation"></i> Ocean Crisis Baseline
        </h4>
        <ul style="color: var(--text-muted); padding-left: 20px; display: flex; flex-direction: column; gap: 10px;">
          <li>Over 50% of living coral reefs lost in the past 30 years due to thermal stress.</li>
          <li>8 million metric tons of plastic entering ocean basins annually.</li>
          <li>1 in 5 fish caught globally originates from Illegal, Unreported, and Unregulated (IUU) fishing.</li>
          <li>Delayed acoustic response times leading to fatal vessel collisions with migrating whales.</li>
        </ul>
      `;
    }
  });

  btnAi?.addEventListener("click", () => {
    btnAi.classList.add("active");
    btnCrisis?.classList.remove("active");
    if (compContent) {
      compContent.innerHTML = `
        <h4 style="color: var(--accent-teal); margin-bottom: 10px; font-size: 1.2rem;">
          <i class="fa-solid fa-shield-halved"></i> The Gaia AI Defense Matrix
        </h4>
        <ul style="color: var(--text-muted); padding-left: 20px; display: flex; flex-direction: column; gap: 10px;">
          <li>30-day early warnings for coral thermal bleaching, enabling rapid artificial shading.</li>
          <li>Autonomous hydro-skimmers intercepting 84% of microplastic plumes along ocean currents.</li>
          <li>Synthetic Aperture Radar (SAR) tagging dark vessels with 99.4% detection precision.</li>
          <li>Bio-acoustic vessel speed advisories preventing collisions in whale migration corridors.</li>
        </ul>
      `;
    }
  });

  // ------------------------------------------------------------------------
  // 11. Gallery Lightbox & Filtering
  // ------------------------------------------------------------------------
  const galleryItems = document.querySelectorAll(".gallery-item");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxClose = document.getElementById("btn-lightbox-close");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxTag = document.getElementById("lightbox-tag");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");
      galleryItems.forEach(item => {
        if (category === "all" || item.getAttribute("data-category") === category) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      const title = item.getAttribute("data-title");
      const desc = item.getAttribute("data-desc");
      const img = item.getAttribute("data-img");
      const tag = item.getAttribute("data-category");

      if (lightboxTitle) lightboxTitle.innerText = title;
      if (lightboxDesc) lightboxDesc.innerText = desc;
      if (lightboxImg) lightboxImg.src = img;
      if (lightboxTag) lightboxTag.innerText = tag.toUpperCase();

      lightboxModal?.classList.add("active");
    });
  });

  lightboxClose?.addEventListener("click", () => lightboxModal?.classList.remove("active"));

  // ------------------------------------------------------------------------
  // 12. Animated Counter Numbers (IntersectionObserver)
  // ------------------------------------------------------------------------
  const statNums = document.querySelectorAll(".stat-num");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute("data-target"));
        const decimals = parseInt(el.getAttribute("data-decimals") || "0");
        const suffix = el.getAttribute("data-suffix") || "";

        let current = 0;
        const duration = 1800;
        const stepTime = 20;
        const increment = target / (duration / stepTime);

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.innerText = current.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
        }, stepTime);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(num => observer.observe(num));

  // ------------------------------------------------------------------------
  // 13. FAQ Accordion & Search
  // ------------------------------------------------------------------------
  const faqItems = document.querySelectorAll(".faq-item");
  const faqSearch = document.getElementById("faq-search");

  faqItems.forEach(item => {
    const q = item.querySelector(".faq-question");
    q?.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      faqItems.forEach(i => i.classList.remove("active"));
      if (!isActive) item.classList.add("active");
    });
  });

  faqSearch?.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    faqItems.forEach(item => {
      const text = item.innerText.toLowerCase();
      item.style.display = text.includes(query) ? "block" : "none";
    });
  });

  // ------------------------------------------------------------------------
  // 14. Contact Form Validation & Submission
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById("contact-form");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    if (window.confetti) {
      window.confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
    }

    showToast("Collaboration Submitted", "Our marine research team will contact you shortly.", "success");
    contactForm.reset();
  });
});
