// Combined_Reporting/heat.js

(function () {
  const HEAT_WEBMAP_ID = "16def69581a14e73998a46a570d19b81";

  const HSI_SCALE = [
    { value: 1, label: "1 - (Minimal)", tone: "low" },
    { value: 2, label: "2 - (Very Low)", tone: "low" },
    { value: 3, label: "3 - (Relatively Low)", tone: "low" },
    { value: 4, label: "4 - (Moderately Low)", tone: "moderate" },
    { value: 5, label: "5 - (Medium)", tone: "moderate" },
    { value: 6, label: "6 -(Relatively Moderate)", tone: "moderate" },
    { value: 7, label: "7 - (Moderately High)", tone: "high" },
    { value: 8, label: "8 - (Relatively High)", tone: "high" },
    { value: 9, label: "9 - (Very High)", tone: "extreme" },
    { value: 10, label: "10 - (Extremely High)", tone: "extreme" }
  ];

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getHeatReportParams(search = window.location.search) {
    const params = new URLSearchParams(search);
    const rawRiskIndex = (params.get("heatRiskIndex") || "").trim();
    const rawHeat = (params.get("heat") || "").trim();
    const rawHeatDetail = (params.get("heatDetail") || "").trim();
    const rawHsi = (params.get("hsi") || "").trim();
    const rawHsiDetail = (params.get("hsiDetail") || "").trim();

    const hasHeatRisk =
      rawHeat.toLowerCase() === "yes" ||
      (rawRiskIndex !== "" &&
        rawRiskIndex.toLowerCase() !== "none" &&
        rawRiskIndex !== "0 - (No Data)");

    const hasHsiScale = rawHsi.toLowerCase() === "yes" || rawHsiDetail !== "";

    return {
      mode: params.get("mode") || "heat",
      webmapId: (params.get("webmapId") || HEAT_WEBMAP_ID).trim(),
      pid: params.get("pid") || "Not provided",
      address: params.get("address") || "Not provided",
      heat: rawHeat || (hasHeatRisk ? "Yes" : "No"),
      heatRiskIndex: rawRiskIndex || "None",
      heatDetail:
        rawHeatDetail ||
        (rawRiskIndex && rawRiskIndex.toLowerCase() !== "none"
          ? `CHR_Index: ${rawRiskIndex}`
          : "No intersecting residential heat risk"),
      hsi: rawHsi || (hasHsiScale ? "Yes" : "No"),
      hsiDetail:
        rawHsiDetail ||
        "Heat Susceptibility Index (Heat Susceptibility Index 2025 in City of Hobart) — 1 (Minimal) to 10 (Extremely High) raster scale",
      hasHeatRisk,
      hasHsiScale
    };
  }

  function renderHsiScaleHtml() {
    return HSI_SCALE.map(
      (item) => `
        <div class="hsi-scale-row hsi-tone-${item.tone}">
          <span class="hsi-scale-value">${item.value}</span>
          <span class="hsi-scale-label">${escapeHtml(item.label)}</span>
        </div>
      `
    ).join("");
  }

  function renderHeatReport(containerId = "heat-report-root", search = window.location.search) {
    const container =
      typeof containerId === "string"
        ? document.getElementById(containerId)
        : containerId;

    if (!container) return null;

    const data = getHeatReportParams(search);
    const heatDisplay =
      data.heatRiskIndex && data.heatRiskIndex.toLowerCase() !== "none"
        ? `CHR_Index: ${data.heatRiskIndex}`
        : "CHR_Index: None";

    container.innerHTML = `
      <section class="heat-report-card" data-webmap-id="${escapeHtml(data.webmapId)}">
        <header class="heat-report-header">
          <div>
            <p class="heat-eyebrow">CITY OF HOBART · URBAN HEAT REPORT</p>
            <h2>Residential Heat Risk &amp; Susceptibility</h2>
          </div>
          <span class="heat-badge ${data.hasHeatRisk ? "is-alert" : "is-clear"}">
            ${data.hasHeatRisk ? "HEAT RISK" : "NO RISK"}
          </span>
        </header>

        <div class="heat-meta-grid">
          <div><strong>Property ID (PID):</strong> ${escapeHtml(data.pid)}</div>
          <div><strong>Address:</strong> ${escapeHtml(data.address)}</div>
          <div><strong>Residential Heat Risk:</strong> ${escapeHtml(data.heat)}</div>
          <div><strong>2025 HSI Raster Scale:</strong> ${escapeHtml(data.hsi)}</div>
        </div>

        <div class="heat-summary-box">
          <div class="heat-index-title">${escapeHtml(heatDisplay)}</div>
          <p class="heat-detail-text">${escapeHtml(data.heatDetail)}</p>
          <p class="heat-detail-text">${escapeHtml(data.hsiDetail)}</p>
        </div>

        <div class="hsi-scale-section">
          <h3>Heat Susceptibility Index Scale (2025 Raster Legend)</h3>
          <p class="hsi-scale-note">
            Compare the raster shading on the map against the 1–10 susceptibility classes:
          </p>
          <div class="hsi-scale-list">
            ${renderHsiScaleHtml()}
          </div>
        </div>
      </section>
    `;

    return data;
  }

  window.SAFER_HOBART_MODES = window.SAFER_HOBART_MODES || {};
  window.SAFER_HOBART_MODES.heat = {
    title: "Safer Hobart Urban Heat Intelligence Report",
    subtitle: "CITY OF HOBART | RESIDENTIAL HEAT RISK & SUSCEPTIBILITY",
    badge: "Filtered: Urban Heat View",
    webmapId: HEAT_WEBMAP_ID,
    keys: ["heat", "sv"],
    configs: [
      {
        key: "heat",
        evalType: "intersects",
        layerName: "Residential Heat Risk Index in Hobart",
        title: "Residential Heat Risk",
        fields: ["CHR_Index"],
        timeoutMs: 12000,
        timeoutFallbackText: "Intersecting (area calculation unavailable)"
      }
    ],
    buildFromURL: function (data, isYes) {
      const heatYes = isYes(data.heat);
      const svDisplay = data.sv || "Not supplied";
      const chrVal = (data.heatRiskIndex || "").trim();
      const heatDetail =
        data.heatDetail ||
        (chrVal && chrVal.toLowerCase() !== "none"
          ? `CHR_Index: ${chrVal}`
          : heatYes
            ? "Flagged in property assessment"
            : "No intersecting features");

      return [
        {
          key: "heat",
          evalType: "intersects",
          layerName: "Residential Heat Risk Index in Hobart",
          title: "Residential Heat Risk",
          status: heatYes ? "Yes" : "No",
          detail: heatDetail,
          coverageText: heatYes ? "Calculating parcel share..." : "",
          flagged: heatYes,
          visible: heatYes
        },
        {
          key: "sv",
          evalType: "centroid",
          layerName: "Hobart Social Vulnerability SA1 Level",
          title: "Social Vulnerability (SA1)",
          status: svDisplay,
          detail: "Hobart SA1 Social Vulnerability Index",
          coverageText: "",
          flagged: false,
          visible: false
        }
      ];
    },
    guidance: {
      heat: {
        heading: "Residential Heat Risk & Susceptibility — Sample Information",
        paragraphs: [
          "Sample paragraph 1: This parcel falls within a mapped residential heat risk area in Hobart, where elevated temperatures and urban heat retention can increase heat stress during hot weather."
        ],
        bullets: [
          "Sample action: Improve shading, cross-ventilation, and roof or ceiling insulation where practical.",
          "Sample action: Plan cooling strategies and check on vulnerable household members or neighbours during heatwaves."
        ],
        linkText: "Resilient Hobart — City of Hobart",
        linkUrl: "https://www.hobartcity.com.au/Services/Community-programs/Resilient-Hobart"
      }
    }
  };

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", () => {
      if (document.getElementById("heat-report-root")) {
        renderHeatReport("heat-report-root");
      }
    });
  }

  if (typeof window !== "undefined") {
    window.HeatReportModule = {
      HSI_SCALE,
      getHeatReportParams,
      renderHeatReport,
      renderHsiScaleHtml
    };
  }
})();
