window.SAFER_HOBART_MODES = window.SAFER_HOBART_MODES || {};

window.SAFER_HOBART_MODES.flood = {
    title: "Safer Hobart Flood Intelligence Report",
    subtitle: "CITY OF HOBART | MAJOR FLOOD SCENARIO & DEPTH ASSESSMENT",
    badge: "Filtered: Flood View",
    webmapId: "a491e4285d39425e8e25df6b79152566",
    keys: ["fl1", "fl200", "fl500", "fldDepth"],
    configs: [
        {
            key: "fl1",
            evalType: "intersects",
            layerName: "Major 1pct Base",
            title: "Major 1% AEP Flood",
            fields: ["OBJECTID"],
            timeoutMs: 8000,
            timeoutFallbackText: "Intersecting (area calculation unavailable)"
        },
        {
            key: "fl200",
            evalType: "intersects",
            layerName: "Major 1in200 Base",
            title: "Major 1 in 200 Flood",
            fields: ["OBJECTID"],
            timeoutMs: 8000,
            timeoutFallbackText: "Intersecting (area calculation unavailable)"
        },
        {
            key: "fl500",
            evalType: "intersects",
            layerName: "Major 1in500 Base",
            title: "Major 1 in 500 Flood",
            fields: ["OBJECTID"],
            timeoutMs: 8000,
            timeoutFallbackText: "Intersecting (area calculation unavailable)"
        },
        {
            key: "fldDepth",
            evalType: "intersects",
            layerName: "Flood Depth Class",
            title: "Major Flood Depth",
            fields: ["OBJECTID"],
            timeoutMs: 8000,
            timeoutFallbackText: "Intersecting (area calculation unavailable)"
        }
    ],
    buildFromURL: function(data, isYes) {
        const fl1Yes      = isYes(data.fl1);
        const fl200Yes    = isYes(data.fl200);
        const fl500Yes    = isYes(data.fl500);
        const fldDepthYes = isYes(data.fldDepth);

        const fldDepthDetailText = fldDepthYes
            ? (data.fldDepthDetail && data.fldDepthDetail.toLowerCase() !== "none" ? data.fldDepthDetail : "Flagged in property assessment")
            : "No intersecting features";

        return [
            {
                key: "fl1",
                evalType: "intersects",
                layerName: "Major 1pct Base",
                title: "Major 1% AEP Flood",
                status: fl1Yes ? "Yes" : "No",
                detail: fl1Yes ? "Flagged in property assessment" : "No intersecting features",
                coverageText: fl1Yes ? "Calculating parcel share..." : "",
                flagged: fl1Yes,
                visible: fl1Yes
            },
            {
                key: "fl200",
                evalType: "intersects",
                layerName: "Major 1in200 Base",
                title: "Major 1 in 200 Flood",
                status: fl200Yes ? "Yes" : "No",
                detail: fl200Yes ? "Flagged in property assessment" : "No intersecting features",
                coverageText: fl200Yes ? "Calculating parcel share..." : "",
                flagged: fl200Yes,
                visible: fl200Yes
            },
            {
                key: "fl500",
                evalType: "intersects",
                layerName: "Major 1in500 Base",
                title: "Major 1 in 500 Flood",
                status: fl500Yes ? "Yes" : "No",
                detail: fl500Yes ? "Flagged in property assessment" : "No intersecting features",
                coverageText: fl500Yes ? "Calculating parcel share..." : "",
                flagged: fl500Yes,
                visible: fl500Yes
            },
            {
                key: "fldDepth",
                evalType: "intersects",
                layerName: "Flood Depth Class",
                title: "Major Flood Depth",
                status: fldDepthYes ? "Yes" : "No",
                detail: fldDepthDetailText,
                coverageText: fldDepthYes ? "Calculating parcel share..." : "",
                flagged: fldDepthYes,
                visible: fldDepthYes
            }
        ];
    },
    guidance: {
        fl1: {
            heading: "Major 1% AEP Flood — Sample Information",
            paragraphs: [
                "Sample paragraph 1: This parcel intersects the mapped Major 1% Annual Exceedance Probability (1-in-100 year) flood extent."
            ],
            bullets: [
                "Sample action: Identify low-lying ground, sub-floors, and access routes affected during severe rainfall events."
            ],
            linkText: "Tasmanian State Emergency Service (SES)",
            linkUrl: "https://www.ses.tas.gov.au/"
        },
        fl200: {
            heading: "Major 1 in 200 Flood — Sample Information",
            paragraphs: [
                "Sample paragraph 1: This parcel intersects the mapped Major 1-in-200 (0.5% AEP) flood extent."
            ],
            bullets: [
                "Sample action: Keep overland flow paths, grates, and property drains clear of debris."
            ],
            linkText: "Tasmanian State Emergency Service (SES)",
            linkUrl: "https://www.ses.tas.gov.au/"
        },
        fl500: {
            heading: "Major 1 in 500 Flood — Sample Information",
            paragraphs: [
                "Sample paragraph 1: This parcel intersects the mapped Major 1-in-500 (0.2% AEP) extreme flood extent."
            ],
            bullets: [
                "Sample action: Prepare an emergency plan for rare, severe flooding events."
            ],
            linkText: "Tasmanian State Emergency Service (SES)",
            linkUrl: "https://www.ses.tas.gov.au/"
        },
        fldDepth: {
            heading: "Major Flood Depth — Sample Information",
            paragraphs: [
                "Sample paragraph 1: Modelled major flood depth polygons intersect this parcel, indicating potential water depth across different event years."
            ],
            bullets: [
                "Sample action: Factor modelled flood depths into storage, utilities, and property resilience planning."
            ],
            linkText: "Resilient Hobart — City of Hobart",
            linkUrl: "https://www.hobartcity.com.au/Services/Community-programs/Resilient-Hobart"
        }
    }
};
