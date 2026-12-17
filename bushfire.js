window.SAFER_HOBART_MODES = window.SAFER_HOBART_MODES || {};

window.SAFER_HOBART_MODES.bushfire = {
    title: "Safer Hobart Bushfire Intelligence Report",
    subtitle: "CITY OF HOBART | BUSHFIRE & WILDFIRE HAZARD ASSESSMENT",
    badge: "Filtered: Bushfire View",
    webmapId: "6e9a1a6387f64cd7a21d64dc15fee86e",
    keys: ["bf", "fh", "wfe", "sv"],
    configs: [
        {
            key: "bf",
            evalType: "intersects",
            layerName: "Bushfire Prone Area",
            title: "Bushfire Prone Area",
            fields: ["OBJECTID"],
            timeoutMs: 8000,
            timeoutFallbackText: "Intersecting (area calculation unavailable)"
        },
        {
            key: "fh",
            evalType: "intersects",
            layerName: "Fire History",
            title: "Fire History",
            fields: ["OBJECTID"],
            timeoutMs: 8000,
            timeoutFallbackText: "Intersecting (area calculation unavailable)"
        },
        {
            key: "wfe",
            evalType: "centroid",
            layerName: "Hobart Wildfire Exposure Index SA1 Level",
            title: "Wildfire Exposure Index (SA1)",
            field: "mean_exp",
            fields: ["OBJECTID", "mean_exp"],
            timeoutMs: 8000
        },
        {
            key: "sv",
            evalType: "centroid",
            layerName: "Hobart Social Vulnerability SA1 Level",
            title: "Social Vulnerability (SA1)",
            field: "sv_ind",
            fields: ["OBJECTID", "sv_ind"],
            timeoutMs: 8000
        }
    ],
    buildFromURL: function(data, isYes) {
        const bfYes = isYes(data.bf);
        const fhYes = isYes(data.fh);
        const wfeDisplay = data.wfe || "Not supplied";
        const svDisplay = data.sv || "Not supplied";

        const wfeNum = Number(wfeDisplay);
        const wfeLabels = {
            10: "10 — Extremely High",
            9: "9 — Very High",
            8: "8 — Relatively High",
            7: "7 — Moderately High",
            6: "6 — Relatively Moderate",
            5: "5 — Medium",
            4: "4 — Moderately Low",
            3: "3 — Relatively Low",
            2: "2 — Very Low",
            1: "1 — Minimal"
        };
        const wfeDetail = Number.isFinite(wfeNum) && wfeLabels[Math.round(wfeNum)]
            ? "Class: " + wfeLabels[Math.round(wfeNum)]
            : "SA1 Mean Exposure Index (1–10 scale)";

        const svStr = String(svDisplay).trim();
        const svNum = Number(svStr);
        let svDetail = "Hobart SA1 Social Vulnerability Index";
        if (svStr === "1") {
            svDetail = "1 — Least Vulnerable (1–10 scale)";
        } else if (svStr === "10") {
            svDetail = "10 — Most Vulnerable (1–10 scale)";
        } else if (Number.isFinite(svNum) && svNum >= 1 && svNum <= 10) {
            svDetail = "SA1 Decile " + svNum + " of 10 (1 = Least, 10 = Most Vulnerable)";
        }

        return [
            {
                key: "bf",
                evalType: "intersects",
                layerName: "Bushfire Prone Area",
                title: "Bushfire Prone Area",
                status: bfYes ? "Yes" : "No",
                detail: bfYes ? "Flagged in property assessment" : "No intersecting features",
                coverageText: bfYes ? "Calculating parcel share..." : "",
                flagged: bfYes,
                visible: bfYes
            },
            {
                key: "fh",
                evalType: "intersects",
                layerName: "Fire History",
                title: "Fire History",
                status: fhYes ? "Yes" : "No",
                detail: fhYes ? "Flagged in property assessment" : "No intersecting features",
                coverageText: fhYes ? "Calculating parcel share..." : "",
                flagged: fhYes,
                visible: fhYes
            },
            {
                key: "wfe",
                evalType: "centroid",
                layerName: "Hobart Wildfire Exposure Index SA1 Level",
                title: "Wildfire Exposure Index (SA1)",
                status: wfeDisplay,
                detail: wfeDetail,
                coverageText: "",
                flagged: false,
                visible: false
            },
            {
                key: "sv",
                evalType: "centroid",
                layerName: "Hobart Social Vulnerability SA1 Level",
                title: "Social Vulnerability (SA1)",
                status: svDisplay,
                detail: svDetail,
                coverageText: "",
                flagged: false,
                visible: false
            }
        ];
    },
    guidance: {
        bf: {
            heading: "Bushfire Prone Area — Sample Information",
            paragraphs: [
                "Sample paragraph 1: This property intersects a mapped Bushfire Prone Area. Properties near bushfire-prone vegetation can face radiant heat, windborne embers, and smoke during high fire-danger days.",
                "Sample paragraph 2: New buildings, extensions, or certain developments may require a Bushfire Hazard Management Plan and alignment with applicable building standards."
            ],
            bullets: [
                "Sample action: Prepare and practice a household Bushfire Survival Plan.",
                "Sample action: Clear dry leaves, bark, and debris from gutters, decks, and around buildings."
            ],
            linkText: "Tasmania Fire Service",
            linkUrl: "https://www.fire.tas.gov.au/"
        },
        fh: {
            heading: "Fire History — Sample Information",
            paragraphs: [
                "Sample paragraph 1: Historical fire records intersect or sit near this property, showing past fire activity in the local landscape."
            ],
            bullets: [
                "Sample action: Monitor vegetation fuel loads and regrowth around the property.",
                "Sample action: Check current local restrictions before conducting any burn-offs."
            ],
            linkText: "Tasmania Fire Service",
            linkUrl: "https://www.fire.tas.gov.au/"
        }
    }
};
