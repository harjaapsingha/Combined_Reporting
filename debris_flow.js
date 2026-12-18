// debris_flow.js
window.SAFER_HOBART_MODES = window.SAFER_HOBART_MODES || {};

window.SAFER_HOBART_MODES.debrisFlow = {
    title: "Safer Hobart Rainfall-Triggered Debris Flow Report",
    subtitle: "CITY OF HOBART | DEBRIS FLOW (DF) & SEDIMENT-LADEN / HYPERCONCENTRATED FLOW (SLF/HCF)",
    badge: "Filtered: Debris Flow View",
    webmapId: "cad99688f9274a83968796d5ddee6016",
    keys: ["debris_flow_current", "debris_flow_2100"],
    flowDefinitions: {
        df: {
            codeRange: "21-23",
            concentration: "C >= 0.4",
            summary: "Thicker, high-sediment movement with higher destructive potential."
        },
        slfHcf: {
            codeRange: "11-13",
            concentration: "0.1 <= C < 0.4",
            summary: "Water-driven flow carrying sediment across a broader footprint."
        }
    },
    configs: [
        {
            key: "debris_flow_current",
            evalType: "intersects",
            layerName: "Rainfall Triggered Debris Flow Current",
            title: "Rainfall Triggered Debris Flow Current",
            fields: ["intensity_class", "class_label", "I_max", "climate", "aep", "MERGE_SRC"],
            timeoutMs: 12000,
            timeoutFallbackText: "Intersecting (worst-case summary unavailable)"
        },
        {
            key: "debris_flow_2100",
            evalType: "intersects",
            layerName: "Rainfall Triggered Debris Flow 2100",
            title: "Rainfall Triggered Debris Flow 2100",
            fields: ["intensity_class", "class_label", "I_max", "climate", "aep", "MERGE_SRC"],
            timeoutMs: 12000,
            timeoutFallbackText: "Intersecting (worst-case summary unavailable)"
        }
    ],
    buildFromURL: function(data, isYes) {
        const currentYes = isYes(data.debris_flow_current || data.dfCurrent);
        const future2100Yes = isYes(data.debris_flow_2100 || data.df2100);

        const currentDetail = currentYes
            ? ((data.debrisFlowCurrentDetail || data.dfCurrentDetail || "").trim() ||
                "Intersecting hazard features (DF / SLF-HCF)")
            : ((data.debrisFlowCurrentDetail || data.dfCurrentDetail || "").trim() ||
                "No intersecting features");

        const future2100Detail = future2100Yes
            ? ((data.debrisFlow2100Detail || data.df2100Detail || "").trim() ||
                "Intersecting hazard features (DF / SLF-HCF)")
            : ((data.debrisFlow2100Detail || data.df2100Detail || "").trim() ||
                "No intersecting features");

        return [
            {
                key: "debris_flow_current",
                evalType: "intersects",
                layerName: "Rainfall Triggered Debris Flow Current",
                title: "Rainfall Triggered Debris Flow Current",
                status: currentYes ? "Yes" : "No",
                detail: currentDetail,
                coverageText: "",
                flagged: currentYes,
                visible: true
            },
            {
                key: "debris_flow_2100",
                evalType: "intersects",
                layerName: "Rainfall Triggered Debris Flow 2100",
                title: "Rainfall Triggered Debris Flow 2100",
                status: future2100Yes ? "Yes" : "No",
                detail: future2100Detail,
                coverageText: "",
                flagged: future2100Yes,
                visible: true
            }
        ];
    },
    guidance: {
        debris_flow_current: {
            heading: "Rainfall Triggered Debris Flow (Current Climate) — Information",
            paragraphs: [
                "This parcel intersects mapped current-climate rainfall-triggered debris flow (DF, codes 21-23, C >= 0.4) or sediment-laden / hyperconcentrated flow (SLF/HCF, codes 11-13, 0.1 <= C < 0.4) hazard zones in Hobart.",
                "Peak intensity and AEP figures reflect the worst-case intersecting feature within each flow group across intersecting scenarios from MERGE_SRC."
            ],
            bullets: [
                "Review drainage paths, overland flow channels, and retaining structures upslope and downslope of the parcel.",
                "Check local hazard overlays and scenario intervals (such as 1 in 20, 1 in 100, 1 in 500, and 1 in 1000) during site or development assessments."
            ],
            linkText: "City of Hobart",
            linkUrl: "https://www.hobartcity.com.au/"
        },
        debris_flow_2100: {
            heading: "Rainfall Triggered Debris Flow (2100 Climate) — Information",
            paragraphs: [
                "This parcel intersects mapped 2100 climate rainfall-triggered debris flow (DF) or sediment-laden / hyperconcentrated flow (SLF/HCF) hazard zones in Hobart.",
                "Future climate projections can shift peak intensities, exceedance probabilities (AEP), and intersecting scenario footprints compared with current conditions."
            ],
            bullets: [
                "Account for long-term climate scenarios and worst-case peak intensity when planning infrastructure, building resilience, or land use.",
                "Compare Current and 2100 intersecting scenarios and feature counts to see how hazard exposure changes."
            ],
            linkText: "City of Hobart",
            linkUrl: "https://www.hobartcity.com.au/"
        }
    }
};
