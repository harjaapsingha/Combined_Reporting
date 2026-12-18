window.SAFER_HOBART_MODES = window.SAFER_HOBART_MODES || {};

window.SAFER_HOBART_MODES.heat = {
    title: "Safer Hobart Urban Heat Intelligence Report",
    subtitle: "CITY OF HOBART | RESIDENTIAL HEAT RISK & SUSCEPTIBILITY",
    badge: "Filtered: Heat View",
    webmapId: "16def69581a14e73998a46a570d19b81",
    keys: ["heat"],
    hsiScale: [
        "1 - (Minimal)",
        "2 - (Very Low)",
        "3 - (Relatively Low)",
        "4 - (Moderately Low)",
        "5 - (Medium)",
        "6 -(Relatively Moderate)",
        "7 - (Moderately High)",
        "8 - (Relatively High)",
        "9 - (Very High)",
        "10 - (Extremely High)"
    ],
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
    buildFromURL: function(data, isYes) {
        const heatYes = isYes(data.heat);
        const chrVal = (data.heatRiskIndex || "").trim();
        const heatDetail = heatYes
            ? ((data.heatDetail || "").trim() ||
                (chrVal && chrVal.toLowerCase() !== "none"
                    ? "CHR_Index: " + chrVal
                    : "Flagged in property assessment"))
            : ((data.heatDetail || "").trim() || "No intersecting features");

        return [
            {
                key: "heat",
                evalType: "intersects",
                layerName: "Residential Heat Risk Index in Hobart",
                title: "Residential Heat Risk",
                status: heatYes ? "Yes" : "No",
                detail: heatDetail,
                coverageText: "",
                flagged: heatYes,
                visible: heatYes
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
