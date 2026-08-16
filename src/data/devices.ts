import type { Device } from "../types";

/**
 * Device IFU criteria compiled from manufacturer IFU/DFU documents, FDA PMA
 * approval orders / summaries of safety and effectiveness data, and
 * secondary clinical literature, via automated web research (see each
 * device's `sources` and `dataConfidenceNote`).
 *
 * IMPORTANT: this dataset was compiled by an AI research pass that could not
 * directly fetch and read every primary-source PDF (network egress to
 * accessdata.fda.gov and several manufacturer domains was blocked in the
 * research environment). Figures are cross-checked across multiple search
 * queries where possible, but every device carries a dataConfidenceNote and
 * several fields note explicit conflicts found between sources. Treat this
 * as a first draft that must be verified against each device's current,
 * primary-source IFU before any clinical use — IFUs are also revised over
 * time, so even a perfectly transcribed figure can go stale.
 *
 * Scope: standard infrarenal, bifurcated / aorto-uni-iliac EVAR devices
 * currently commercially available in the US (compiled August 2026). Does
 * not include thoracic (TEVAR), fenestrated/branched (F/BEVAR), or iliac
 * branch devices.
 */
export const DEVICES: Device[] = [
  {
    id: "gore-excluder",
    deviceName: "GORE EXCLUDER AAA Endoprosthesis",
    manufacturer: "W. L. Gore & Associates",
    graftGeneration: "Low-permeability ePTFE graft with nitinol stent exoskeleton; on the US market since 2002",
    criteria: {
      neckDiameterMinMm: 19,
      neckDiameterMaxMm: 32,
      neckLengthMinMm: 15,
      infrarenalAngleMaxDeg: 60,
      suprarenalAngleMaxDeg: null,
      neckLengthAngleTiers: null,
      neckCalcificationThrombusMax: null,
      iliacSealDiameterMinMm: 8,
      iliacSealDiameterMaxMm: 25,
      iliacSealLengthMinMm: 10,
      accessVesselMinDiameterMm: 6.7,
      accessVesselMinDiameterNotes:
        "Delivery sheath OD varies ~12–18 Fr (~4.0–6.7 mm) depending on graft diameter; 6.7 mm shown is the conservative (largest) requirement — confirm against the sizing chart for the specific component.",
      percutaneousAccessCleared: true,
      tortuosityNotes:
        "IFU requires access vessel morphology (diameter, calcification, tortuosity) compatible with the delivery system; no specific numeric tortuosity index was located.",
    },
    otherCriteria: [
      "GORE IFU uses a single proximal aortic neck angulation measurement (not separate infrarenal/suprarenal angles) — the 60° figure above should be read that way.",
      "IFU caution language associated with Gore's aortic-neck sealing zone references significant thrombus (≥2 mm thick and/or ≥25% of vessel circumference) as an anatomic risk factor. Research could not confirm whether this specific figure is verbatim from the classic (non-Conformable) EXCLUDER IFU or was found only in Conformable-related material — verify directly.",
    ],
    sources: [
      { label: "Gore Medical — EXCLUDER AAA Endoprosthesis specifications", url: "https://www.goremedical.com/products/excluder/specifications" },
      { label: "Gore Medical — EXCLUDER AAA Endoprosthesis", url: "https://www.goremedical.com/products/excluder" },
    ],
    notes: "Commercially available in the US alongside the newer Conformable configuration.",
    dataConfidenceNote:
      "Moderate confidence: figures corroborated across multiple web searches but not confirmed against the primary IFU PDF text directly (FDA and manufacturer domains were unreachable during automated research). Verify before clinical use.",
    safetyAlert: null,
  },
  {
    id: "gore-excluder-conformable",
    deviceName: "GORE EXCLUDER Conformable AAA Endoprosthesis (ACTIVE CONTROL)",
    manufacturer: "W. L. Gore & Associates",
    graftGeneration: "Low-permeability ePTFE graft with nitinol exoskeleton and ACTIVE CONTROL deployment system for intraoperative angle correction; FDA approved 2021 (PMA P200030)",
    criteria: {
      neckDiameterMinMm: 16,
      neckDiameterMaxMm: 32,
      neckLengthMinMm: 10,
      infrarenalAngleMaxDeg: 90,
      suprarenalAngleMaxDeg: null,
      neckLengthAngleTiers: null,
      neckCalcificationThrombusMax: null,
      iliacSealDiameterMinMm: 8,
      iliacSealDiameterMaxMm: 25,
      iliacSealLengthMinMm: 10,
      accessVesselMinDiameterMm: 7.3,
      accessVesselMinDiameterNotes:
        "Delivery sheath OD varies ~12–20 Fr (~4.0–7.3 mm) depending on graft diameter; 7.3 mm shown is the conservative (largest) requirement — confirm against the sizing chart for the specific component.",
      percutaneousAccessCleared: true,
      tortuosityNotes:
        "Same general access-vessel-morphology requirement as the classic EXCLUDER; no specific numeric tortuosity index was located.",
    },
    otherCriteria: [
      "Marketed as the only FDA on-label EVAR device for infrarenal neck angulation up to 90° combined with neck length as short as 10 mm (ACTIVE CONTROL system allows intraoperative angle correction during deployment).",
      "IFU caution language references significant thrombus (≥2 mm thick and/or ≥25% of vessel circumference) in the aortic-neck seal zone as an anatomic risk factor — assess directly against this threshold rather than a generalized category.",
    ],
    sources: [
      { label: "FDA PMA P200030 approval order", url: "https://www.accessdata.fda.gov/cdrh_docs/pdf20/P200030C.pdf" },
      { label: "Gore Medical — EXCLUDER Conformable specifications", url: "https://www.goremedical.com/products/excluder-conformable/specifications" },
    ],
    notes: "FDA approved 2021; an expanded-indication supplement subsequently approved angulation up to 90°.",
    dataConfidenceNote:
      "Moderate confidence: figures reference FDA PMA P200030 in search results but were not confirmed against the primary IFU PDF text directly. Verify before clinical use.",
    safetyAlert: null,
  },
  {
    id: "medtronic-endurant-ii-iis",
    deviceName: "Endurant II / Endurant IIs AAA Stent Graft System",
    manufacturer: "Medtronic Vascular",
    graftGeneration: "Woven polyester (PET) fabric on a nitinol stent frame with suprarenal fixation barbs. Endurant IIs is a shorter-overall-length variant of the same platform for a short distance between the lowest renal artery and the aortic bifurcation — anatomical IFU criteria are identical to Endurant II.",
    criteria: {
      neckDiameterMinMm: 16,
      neckDiameterMaxMm: 32,
      neckLengthMinMm: 10,
      infrarenalAngleMaxDeg: 75,
      suprarenalAngleMaxDeg: 60,
      neckLengthAngleTiers: [
        { minNeckLengthMm: 10, infrarenalAngleMaxDeg: 60, suprarenalAngleMaxDeg: 45 },
        { minNeckLengthMm: 15, infrarenalAngleMaxDeg: 75, suprarenalAngleMaxDeg: 60 },
      ],
      neckCalcificationThrombusMax: null,
      iliacSealDiameterMinMm: 8,
      iliacSealDiameterMaxMm: 25,
      iliacSealLengthMinMm: 15,
      accessVesselMinDiameterMm: 6.7,
      accessVesselMinDiameterNotes:
        "Delivery sheath is ~18–20 Fr (approx. 6.0–6.7 mm OD) depending on graft diameter; 6.7 mm shown is the conservative (largest) requirement — confirm against the sizing chart for the specific component.",
      percutaneousAccessCleared: true,
      tortuosityNotes: "No specific numeric tortuosity index was located during research.",
    },
    otherCriteria: [
      "IFU angulation limits are tiered by neck length: length ≥10 mm permits infrarenal angle ≤60° and suprarenal angle ≤45°; length ≥15 mm permits infrarenal angle ≤75° and suprarenal angle ≤60°. This app applies the tier matching the entered neck length automatically.",
      "With the Heli-FX EndoAnchor System used adjunctively, neck length as short as 4 mm may be treated if aortic diameter is 19–32 mm and infrarenal angle ≤45° — not modeled in the automated evaluation above (assumes no EndoAnchors).",
      "Neck calcification/thrombus limit and an exact access-vessel minimum-diameter figure were not found in sources reviewed.",
    ],
    sources: [
      { label: "FDA PMA P100021 supplement S063 — Endurant II/IIs IFU", url: "https://www.accessdata.fda.gov/cdrh_docs/pdf10/P100021S063D.pdf" },
      { label: "Medtronic — Endurant II Stent Graft System", url: "https://www.medtronic.com/en-us/healthcare-professionals/products/cardiovascular/aortic/aortic-stent-grafts/endurant-ii-stent-graft-system.html" },
    ],
    notes: "Widely used current-generation device with a long track record (ENGAGE post-approval study).",
    dataConfidenceNote:
      "Moderate-high confidence for neck diameter/length/angle-tier and iliac diameter/length figures (corroborated across multiple searches); low confidence / not found for the calcification/thrombus limit and exact access-vessel minimum diameter. Verify before clinical use.",
    safetyAlert: null,
  },
  {
    id: "cook-zenith-flex",
    deviceName: "Zenith Flex AAA Endovascular Graft",
    manufacturer: "Cook Medical",
    graftGeneration: "Woven polyester graft on stainless-steel Cook-Z stents with suprarenal barbed fixation; on the US market since 2003",
    criteria: {
      neckDiameterMinMm: 18,
      neckDiameterMaxMm: 32,
      neckLengthMinMm: 15,
      infrarenalAngleMaxDeg: 60,
      suprarenalAngleMaxDeg: 45,
      neckLengthAngleTiers: null,
      neckCalcificationThrombusMax: null,
      iliacSealDiameterMinMm: 7.5,
      iliacSealDiameterMaxMm: 20,
      iliacSealLengthMinMm: 10,
      accessVesselMinDiameterMm: 8.5,
      accessVesselMinDiameterNotes:
        "Delivery sheath varies by main-body graft diameter: 18 Fr (~7.1 mm OD) for 22–26 mm grafts, 20 Fr (~7.7 mm OD) for 28–32 mm grafts, 22 Fr (~8.5 mm OD) for 36 mm grafts. 8.5 mm shown is the conservative (largest) requirement — confirm against the sizing chart for the specific component.",
      percutaneousAccessCleared: null,
      tortuosityNotes:
        "Iliac tortuosity index is discussed in Cook's clinical literature as a relevant anatomic factor; no specific IFU numeric cutoff was located.",
    },
    otherCriteria: [
      "Should not be positioned across an aortic bifurcation <20 mm in diameter, or into a common iliac artery <8 mm (outer-to-outer) diameter — pre-existing stenosis in this range increases risk of graft-limb occlusion.",
      "Suprarenal angulation figure (45°) may reflect blended Zenith Flex / Zenith Alpha search content (shared platform heritage) — verify against the current Zenith Flex IFU specifically.",
    ],
    sources: [
      { label: "Cook Medical — Zenith Flex AAA Endovascular Graft", url: "https://www.cookmedical.com/aortic-intervention/zenith-home/zenith-flex-aaa-endovascular-graft/" },
    ],
    notes: "Remains an active Cook Medical product alongside the newer, lower-profile Zenith Alpha as of 2024–2025.",
    dataConfidenceNote:
      "Moderate confidence: neck diameter/length and access-sheath figures corroborated across multiple sources; suprarenal angle, calcification/thrombus limit, and percutaneous-access status are lower confidence and unconfirmed. Verify before clinical use.",
    safetyAlert: null,
  },
  {
    id: "cook-zenith-alpha",
    deviceName: "Zenith Alpha Abdominal Endovascular Graft",
    manufacturer: "Cook Medical",
    graftGeneration: "Woven polyester graft with nitinol Spiral-Z stent frame; lower-profile (~18 Fr) delivery system than Zenith Flex; suprarenal barbed fixation; approved ~2016–2017",
    criteria: {
      neckDiameterMinMm: 18,
      neckDiameterMaxMm: 32,
      neckLengthMinMm: 15,
      infrarenalAngleMaxDeg: 60,
      suprarenalAngleMaxDeg: 45,
      neckLengthAngleTiers: null,
      neckCalcificationThrombusMax: null,
      iliacSealDiameterMinMm: 8,
      iliacSealDiameterMaxMm: 20,
      iliacSealLengthMinMm: 10,
      accessVesselMinDiameterMm: 6.0,
      accessVesselMinDiameterNotes:
        "Main-body delivery system outer diameter ≈18 Fr (~6.0 mm); an exact IFU minimum vessel-diameter figure was not confirmed — verify against the sizing chart.",
      percutaneousAccessCleared: null,
      tortuosityNotes:
        "Iliac tortuosity index is discussed as a relevant anatomic factor in Cook's clinical literature; no specific IFU numeric cutoff was located.",
    },
    otherCriteria: [
      "Should not be positioned across an aortic bifurcation <20 mm in diameter, or into a common iliac artery <8 mm (outer-to-outer) diameter.",
      "Circumferential thrombus and/or calcification at the sealing zone, and vessels that are significantly calcified, occlusive, tortuous, or thrombus-lined, are noted as IFU caution factors without a stated numeric cutoff found during research.",
    ],
    sources: [
      { label: "Cook Medical IFU portal", url: "https://ifu.cookmedical.com/" },
      { label: "EJVES — Zenith Alpha clinical outcomes", url: "https://www.ejves.com/article/S1078-5884(24)00207-7/fulltext" },
    ],
    notes: "Current low-profile Cook AAA device; 2-year ZEPHYR US/Canada post-market registry data published 2024–2025 support ongoing active commercial use.",
    dataConfidenceNote:
      "Moderate confidence: core neck/iliac sizing figures corroborated across multiple sources; calcification/thrombus criteria and percutaneous-access status are qualitative/unconfirmed. Verify before clinical use.",
    safetyAlert: null,
  },
  {
    id: "terumo-treo",
    deviceName: "TREO Abdominal Stent-Graft System",
    manufacturer: "Terumo Aortic (formerly Bolton Medical / Vascutek)",
    graftGeneration: "Woven polyester fabric with M-shaped nitinol stent, three-piece modular system; FDA approved May 2020 (PMA P190015), commercially launched September 2020",
    criteria: {
      neckDiameterMinMm: 16,
      neckDiameterMaxMm: 32,
      neckLengthMinMm: 10,
      infrarenalAngleMaxDeg: 75,
      suprarenalAngleMaxDeg: 45,
      neckLengthAngleTiers: null,
      neckCalcificationThrombusMax: null,
      iliacSealDiameterMinMm: 8,
      iliacSealDiameterMaxMm: 20,
      iliacSealLengthMinMm: 15,
      accessVesselMinDiameterMm: null,
      accessVesselMinDiameterNotes:
        "IFU states only that adequate iliac/femoral access compatible with the required delivery systems is needed; no explicit mm/French figure was located during research.",
      percutaneousAccessCleared: null,
      tortuosityNotes: null,
    },
    otherCriteria: [
      "Neck sizing is IFU-tiered by combined length/angle/diameter: neck length ≥10 mm with infrarenal angulation <60° requires inside diameter 17–32 mm; neck length ≥15 mm with infrarenal angulation 60°–75° requires inside diameter 16–30 mm. The 16–32 mm / 75° figures above are the broadest envelope across tiers — confirm the applicable tier directly against the current IFU, especially for angulation above 60°.",
      "Distal iliac landing length is diameter-tiered: inside diameter 8–13 mm requires length ≥10 mm; inside diameter >13–20 mm requires length ≥15 mm. 15 mm is used above as the conservative default.",
      "Minimum overall AAA treatment length (proximal to distal landing) of 130 mm is specified in the IFU.",
    ],
    sources: [
      { label: "FDA PMA P190015 approval order", url: "https://www.accessdata.fda.gov/cdrh_docs/pdf19/P190015C.pdf" },
      { label: "Terumo Aortic — TREO", url: "https://terumoaortic.com/products/treo/" },
    ],
    notes:
      "No evidence of US supply discontinuation as of August 2026; the company has continued investing in the platform (e.g. Fenestrated TREO received FDA Breakthrough Device Designation in March 2026).",
    dataConfidenceNote:
      "Moderate confidence: figures drawn primarily from a single detailed source synthesis referencing the FDA IFU; not independently cross-verified against a second source for every field. Verify before clinical use.",
    safetyAlert: null,
  },
  {
    id: "endologix-afx2",
    deviceName: "AFX2 Endovascular AAA System",
    manufacturer: "Endologix",
    graftGeneration: "Unibody, aortic-bifurcation-anchored design (seats and seals at the aortic bifurcation rather than relying on suprarenal fixation) using ePTFE graft material (current 'Duraply' processing) over an intraluminal support structure",
    criteria: {
      neckDiameterMinMm: 18,
      neckDiameterMaxMm: 32,
      neckLengthMinMm: 15,
      infrarenalAngleMaxDeg: 60,
      suprarenalAngleMaxDeg: null,
      neckLengthAngleTiers: null,
      neckCalcificationThrombusMax: null,
      iliacSealDiameterMinMm: 10,
      iliacSealDiameterMaxMm: 23,
      iliacSealLengthMinMm: 15,
      accessVesselMinDiameterMm: 6.5,
      accessVesselMinDiameterNotes: null,
      percutaneousAccessCleared: true,
      tortuosityNotes: null,
    },
    otherCriteria: [
      "Unibody design: aortic length must be ≥1.0 cm longer than the chosen bifurcated body length.",
      "Distal common iliac fixation site angle must be ≤90° relative to the aortic bifurcation.",
      "At least one hypogastric (internal iliac) artery must be preservable.",
      "A neck calcification/thrombus threshold could not be confirmed specifically for AFX2 during automated research — a figure found in search results (thrombus >8 mm thickness, assessed 7 mm below the lowest renal artery) closely matches Ovation Alto's published criterion and may be a research cross-reference error rather than an AFX2-specific figure. Verify directly against the current AFX2 IFU.",
    ],
    sources: [
      { label: "Endologix — AFX2", url: "https://endologix.com/aaa/afx2/" },
      { label: "Endologix — 2024 AFX2 Annual Clinical Update", url: "https://endologix.com/wp-content/uploads/2024/11/2024-AFX2-Annual-Clinical-Update.pdf" },
      { label: "FDA safety communication referencing AFX2 labeling", url: "https://www.fda.gov/media/153648/download" },
    ],
    notes: "Unibody, aortic-bifurcation-anchored design, distinct from the suprarenal-fixation modular systems in the rest of this list.",
    dataConfidenceNote:
      "Moderate confidence for neck/iliac sizing and access-vessel figures; low confidence for the calcification/thrombus criterion specifically (see additional IFU considerations above). Verify before clinical use.",
    safetyAlert:
      "FDA issued Class I recalls (2020) for AFX/AFX2 proximal and limb-extension components, and safety communications in January 2022 and December 2022 regarding an increased risk of Type III endoleak with AFX-platform devices, particularly earlier graft-material configurations (AFX with Strata, discontinued 2014; recalled 2016). Updated AFX2 labeling addressing this risk was approved in December 2022, and FDA noted limited long-term follow-up data for the current configuration. Review current FDA safety communications and long-term outcome data before selecting this device.",
  },
  {
    id: "endologix-ovation-alto",
    deviceName: "Ovation Alto Abdominal Stent Graft System",
    manufacturer: "Endologix (platform originally developed by TriVascular)",
    graftGeneration: "Polymer-sealing-ring technology: ultra-low-profile aortic body with inflatable channels filled intraoperatively with a biostable, radiopaque, cross-linked polymer that cures in situ; FDA approved March 16, 2020 (PMA P120006 supplement S031) as successor to Ovation iX",
    criteria: {
      neckDiameterMinMm: 16,
      neckDiameterMaxMm: 30,
      neckLengthMinMm: 7,
      infrarenalAngleMaxDeg: 60,
      suprarenalAngleMaxDeg: null,
      neckLengthAngleTiers: [
        { minNeckLengthMm: 7, infrarenalAngleMaxDeg: 45, suprarenalAngleMaxDeg: null },
        { minNeckLengthMm: 10, infrarenalAngleMaxDeg: 60, suprarenalAngleMaxDeg: null },
      ],
      neckCalcificationThrombusMax: null,
      iliacSealDiameterMinMm: 8,
      iliacSealDiameterMaxMm: 20,
      iliacSealLengthMinMm: 10,
      accessVesselMinDiameterMm: 5.0,
      accessVesselMinDiameterNotes:
        "Aortic body delivery catheter ≈15 Fr OD (≈5.0 mm); iliac limb delivery catheters ≈12–15 Fr OD (≈4.0–5.0 mm) depending on limb diameter. 5.0 mm shown is the conservative (largest) requirement; no explicit minimum-vessel-diameter figure was stated directly in sources reviewed.",
      percutaneousAccessCleared: true,
      tortuosityNotes: null,
    },
    otherCriteria: [
      "Sealing occurs at the polymer ring positioned ~7 mm below the lowest renal artery; the device does not use a distinct suprarenal fixation stent, so no separate suprarenal-angle criterion applies.",
      "No significant calcification and no thrombus >8 mm thick at any point along the aortic circumference, assessed at the level 7 mm below the lowest renal artery (the polymer sealing-ring site).",
      "Iliac limbs available in 7 distal diameters (10–28 mm) and 5 lengths (80–160 mm), offering broad iliac-fit flexibility.",
      "A secondary source reported a conflicting iliac seal diameter range (8–25 mm) versus the 8–20 mm figure used above — verify against the current IFU.",
    ],
    sources: [
      { label: "FDA PMA P120006 supplement S031 — Alto IFU", url: "https://www.accessdata.fda.gov/cdrh_docs/pdf12/P120006S031C.pdf" },
      { label: "Endologix — Ovation Alto", url: "https://endologix.com/aaa/alto/" },
    ],
    notes:
      "Replaced Ovation iX in the US on October 31, 2020, after a Class I recall of Ovation iX related to polymer sealing-ring leak complications. Alto's design changes (repositioned sealing rings, integrated compliant balloon, longer contralateral leg) were intended to address this failure mode.",
    dataConfidenceNote:
      "Moderate-high confidence for neck length/angle-tier and calcification/thrombus criteria; moderate confidence for iliac diameter range (a conflicting secondary figure exists) and access-vessel profile. Verify before clinical use.",
    safetyAlert:
      "Ovation Alto's predecessor, Ovation iX, was subject to a Class I recall (discontinued in the US October 31, 2020) related to polymer sealing-ring leak complications, associated with reported deaths (5 deaths reported among ~12,763 units sold Aug 2015–May 2020). Alto was designed to address this failure mode — review current long-term outcome data before selecting this device.",
  },
  {
    id: "cordis-incraft",
    deviceName: "INCRAFT AAA Stent Graft System",
    manufacturer: "Cordis",
    graftGeneration: "Ultra-low-profile tri-modular system (nitinol stent with polyester fabric); 13 Fr ID / 14 Fr OD delivery system — one of the lowest-profile bifurcated EVAR devices commercially available in the US; FDA approved November 28, 2018 (PMA P150002) based on the INSPIRATION pivotal trial",
    criteria: {
      neckDiameterMinMm: 17,
      neckDiameterMaxMm: 31,
      neckLengthMinMm: 10,
      infrarenalAngleMaxDeg: 60,
      suprarenalAngleMaxDeg: 60,
      neckLengthAngleTiers: null,
      neckCalcificationThrombusMax: null,
      iliacSealDiameterMinMm: 7,
      iliacSealDiameterMaxMm: 22,
      iliacSealLengthMinMm: 15,
      accessVesselMinDiameterMm: 4.7,
      accessVesselMinDiameterNotes:
        "Delivery system outer diameter is 14 Fr (≈4.7 mm) — the lowest-profile access requirement among devices in this list, and INCRAFT's principal clinical differentiator for small or complex access vessels.",
      percutaneousAccessCleared: true,
      tortuosityNotes:
        "No specific numeric tortuosity-index cutoff was located; the device is specifically marketed for high-tortuosity-index vessels given its ultra-low profile and flexibility.",
    },
    otherCriteria: [
      "Minimum overall AAA treatment length (proximal to distal landing) ≥128 mm.",
      "Secondary sources reported conflicting figures versus the primary values used above: neck diameter 'up to 27 mm' with no clearly stated minimum, neck length minimum of 15 mm (vs. 10 mm used here), and iliac seal diameter 9–18 mm (vs. 7–22 mm used here). These could not be reconciled during automated research — verify against the current IFU before use.",
    ],
    sources: [
      { label: "FDA PMA P150002 approval order", url: "https://www.accessdata.fda.gov/cdrh_docs/pdf15/P150002C.pdf" },
      { label: "Cordis — INCRAFT AAA Stent Graft System", url: "https://cordis.com/emea/products/peripheral-interventions/evar/aaa-stent-graft-systems/incraft-aaa-stent-graft-system" },
    ],
    notes:
      "Confirmed as an active, commercially available Cordis product via a company web page dated February 2026; used in current published case series. No evidence found of US market withdrawal.",
    dataConfidenceNote:
      "Moderate confidence: core figures found with explicit IFU-style phrasing, but neck-diameter and iliac-diameter ranges each have a conflicting secondary figure that could not be reconciled during automated research. Verify before clinical use.",
    safetyAlert: null,
  },
];

/**
 * Devices researched and determined to be no longer commercially available in
 * the US, excluded from the main DEVICES list above. Kept for reference so
 * this list isn't silently rediscovered/re-added later.
 */
export const DISCONTINUED_DEVICES: { name: string; note: string }[] = [
  { name: "Endologix AFX with Strata graft material", note: "Manufacturing stopped July 2014; Class I recall December 2016 (Type III endoleak risk). Superseded by AFX with Duraply, then AFX2." },
  { name: "Endologix AFX with Duraply", note: "Legacy predecessor to AFX2; current Endologix marketing/labeling centers on AFX2." },
  { name: "Endologix Ovation iX", note: "Discontinued in the US October 31, 2020, after a Class I recall (polymer-leak related, 5 deaths reported among ~12,763 units). Replaced by Ovation Alto." },
  { name: "Endologix Nellix EVAS System", note: "A different (non-bifurcated-graft) endovascular aneurysm sealing mechanism; global use restricted January 2019 after outcomes associated with off-label use. Effectively withdrawn." },
  { name: "Lombard Medical / MicroPort Aorfix", note: "Withdrawn from the US market in 2016 after FDA required an additional study (IntelliFlex). Still sold by MicroPort in Europe/international markets but has not returned to the US." },
  { name: "Terumo Aortic Anaconda", note: "No full FDA PMA found for general US commercial sale; US availability, if any, appears limited to custom-made device pathways for complex anatomy, not off-the-shelf sale." },
];
