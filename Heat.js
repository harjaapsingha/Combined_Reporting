// Combined_Reporting/heat.js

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

function getHeatReportParams(search = window.location.search) {
  const params = new URLSearchParams(search);
  const rawRiskIndex = (params.get("heatRiskIndex") || "").trim();
  const rawHeat = (params.get("heat") || "").trim();
  const rawHsi = (params.get("hsi") || "").trim();

  const hasHeatRisk =
    rawHeat.toLowerCase() === "yes" ||
    (rawRiskIndex !== "" && rawRiskIndex.toLowerCase() !== "none");

  const hasHsiExtent = rawHsi.toLowerCase() === "yes";

  return {
    mode: params.get("mode") || "heat",
    webmapId: params.get("webmapId") || "11a64cb3eb6f449fbdbf76afb8560580",
    pid: params.get("pid") || "Not provided",
    address: params.get("address") || "Not provided",
    heat: rawHeat || (hasHeatRisk ? "Yes" : "No"),
    heatRiskIndex: rawRiskIndex || "None",
    heatDetail:
      params.get("heatDetail") ||
      (hasHeatRisk
        ? `Heat Risk Index - ${rawRiskIndex}`
        : "No intersecting residential heat risk"),
    hsi: rawHsi || (hasHsiExtent ? "Yes" : "No"),
    hsiDetail:
      params.get("hsiDetail") ||
      (hasHsiExtent
        ? "Heat Susceptibility Index - Intersects 2025 extent (1-10 raster scale)"
        : "Heat Susceptibility Index - Outside 2025 extent"),
    hasHeatRisk,
    hasHsiExtent
  };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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
  const heatDisplay = `Heat Risk Index - ${data.heatRiskIndex}`;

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
        <div><strong>HSI Extent Match:</strong> ${escapeHtml(data.hsi)}</div>
      </div>

      <div class="heat-summary-box">
        <div class="heat-index-title">${escapeHtml(heatDisplay)}</div>
        <p class="heat-detail-text">${escapeHtml(data.heatDetail)}</p>
        <p class="heat-detail-text">${escapeHtml(data.hsiDetail)}</p>
      </div>

      <div class="hsi-scale-section">
        <h3>Heat Susceptibility Index Scale (2025 Raster Legend)</h3>
        <p class="hsi-scale-note">
          Raster pixel values are symbolized on the map across 10 susceptibility classes:
        </p>
        <div class="hsi-scale-list">
          ${renderHsiScaleHtml()}
        </div>
      </div>
    </section>
  `;

  return data;
}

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
    renderHeatReport
  };
}
