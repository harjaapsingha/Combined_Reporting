// coastal_hazards.js
window.SAFER_HOBART_MODES = window.SAFER_HOBART_MODES || {};

(function() {
    const COASTAL_WEBMAP_ID = "07dbbcfc04e143dfa1809a5b15f7ef07";
    const EROSION_LAYER = "Coastal Erosion Hazard Bands";
    const INUNDATION_LAYER = "Coastal Inundation Hazard Bands";
    const SLR_LAYER = "Coastal Projected Sea Level Rise";

    const modeDefinition = {
        title: "Safer Hobart Coastal Intelligence Report",
        subtitle: "CITY OF HOBART | COASTAL EROSION, INUNDATION & SEA LEVEL RISE",
        badge: "Filtered: Coastal View",
        webmapId: COASTAL_WEBMAP_ID,
        keys: ["er", "inun", "slr"],
        configs: [
            {
                key: "er",
                evalType: "intersects",
                layerName: EROSION_LAYER,
                title: "Coastal Erosion",
                fields: ["OBJECTID", "HAZARD_BAND"],
                timeoutMs: 8000,
                timeoutFallbackText: "Intersecting (area calculation unavailable)"
            },
            {
                key: "inun",
                evalType: "intersects",
                layerName: INUNDATION_LAYER,
                title: "Coastal Inundation",
                fields: ["OBJECTID", "HAZARD_BAND"],
                timeoutMs: 8000,
                timeoutFallbackText: "Intersecting (area calculation unavailable)"
            },
            {
                key: "slr",
                evalType: "intersects",
                layerName: SLR_LAYER,
                title: "Sea Level Rise 2050 & 2100",
                fields: ["OBJECTID", "TR2050_RU", "TR2100_RU"],
                timeoutMs: 8000,
                timeoutFallbackText: "Intersecting (area calculation unavailable)"
            }
        ],
        buildFromURL: function(data, isYes) {
            const erYes = isYes(data.er);
            const inunYes = isYes(data.inun);
            const slr2050Yes = isYes(data.slr2050);
            const slr2100Yes = isYes(data.slr2100);
            const slrYes = slr2050Yes || slr2100Yes || isYes(data.slr);

            const rawErBands = (data.erBands || "").trim();
            const erDetail = erYes
                ? (rawErBands && rawErBands.toLowerCase() !== "none"
                    ? rawErBands
                    : "Intersecting features")
                : (rawErBands || "Outside Coastal Erosion Hazard Area");

            const rawInunBands = (data.inunBands || "").trim();
            const inunDetail = inunYes
                ? (rawInunBands && rawInunBands.toLowerCase() !== "none"
                    ? rawInunBands
                    : "Intersecting features")
                : (rawInunBands || "Outside Coastal Inundation Hazard Area");

            const slrDetail = (slr2050Yes || slr2100Yes)
                ? ("2050: " + (slr2050Yes ? "Yes" : "No") + " | 2100: " + (slr2100Yes ? "Yes" : "No"))
                : (slrYes ? "Flagged in property assessment" : "No Sea Level Rise Projection Available");

            return [
                {
                    key: "er",
                    evalType: "intersects",
                    layerName: EROSION_LAYER,
                    title: "Coastal Erosion",
                    status: erYes ? "Yes" : "No",
                    detail: erDetail,
                    coverageText: erYes ? "Calculating parcel share..." : "",
                    flagged: erYes,
                    visible: erYes
                },
                {
                    key: "inun",
                    evalType: "intersects",
                    layerName: INUNDATION_LAYER,
                    title: "Coastal Inundation",
                    status: inunYes ? "Yes" : "No",
                    detail: inunDetail,
                    coverageText: inunYes ? "Calculating parcel share..." : "",
                    flagged: inunYes,
                    visible: inunYes
                },
                {
                    key: "slr",
                    evalType: "intersects",
                    layerName: SLR_LAYER,
                    title: "Sea Level Rise 2050 & 2100",
                    status: slrYes ? "Yes" : "No",
                    detail: slrDetail,
                    coverageText: slrYes ? "Calculating parcel share..." : "",
                    flagged: slrYes,
                    visible: slrYes
                }
            ];
        },
        guidance: {
            er: {
                heading: "Coastal Erosion Hazard Bands — Information",
                paragraphs: [
                    "This parcel intersects mapped coastal erosion hazard bands, indicating areas potentially subject to shoreline movement or erosion over time."
                ],
                bullets: [
                    "Check drainage outlets, retaining walls, and ground stability near coastal edges.",
                    "Consider long-term coastal erosion projections early when planning works."
                ],
                linkText: "Department of Premier and Cabinet – Coastal Hazards in Tasmania",
                linkUrl: "https://www.dpac.tas.gov.au/divisions/osem/coastal_hazards_in_tasmania"
            },
            inun: {
                heading: "Coastal Inundation Hazard Bands — Information",
                paragraphs: [
                    "This parcel intersects mapped coastal inundation hazard bands, reflecting potential water coverage during elevated sea levels or storm surge."
                ],
                bullets: [
                    "Identify low-lying areas, sub-floors, and access routes affected during severe coastal events.",
                    "Plan how to protect important equipment, vehicles, or items ahead of warnings."
                ],
                linkText: "Tasmanian State Emergency Service (SES)",
                linkUrl: "https://www.ses.tas.gov.au/"
            },
            slr: {
                heading: "Coastal Projected Sea Level Rise (2050 & 2100) — Information",
                paragraphs: [
                    "Projected sea level rise mapping (2050 and/or 2100) intersects this parcel, highlighting long-term shifts in high-water and storm-tide reach."
                ],
                bullets: [
                    "Factor multi-decade sea level projections into long-term maintenance and property upgrades."
                ],
                linkText: "Resilient Hobart — City of Hobart",
                linkUrl: "https://www.hobartcity.com.au/Services/Community-programs/Resilient-Hobart"
            }
        }
    };

    window.SAFER_HOBART_MODES.coastal_hazards = modeDefinition;
    window.SAFER_HOBART_MODES.coastalHazards = modeDefinition;
})();
