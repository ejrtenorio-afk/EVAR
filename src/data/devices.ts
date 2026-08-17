import type { Device } from "../types";

/**
 * Device IFU criteria compiled from manufacturer IFU/DFU documents, FDA PMA
 * approval orders / summaries of safety and effectiveness data, and
 * secondary clinical literature, via automated web research (see each
 * device's `sources` and `dataConfidenceNote`).
 *
 * IMPORTANT: this dataset was compiled by an AI research pass, then refined
 * by a second, targeted verification pass that re-searched every field
 * flagged as low-confidence or conflicting in the first pass. Neither pass
 * could directly fetch and read primary-source PDFs (network egress to
 * accessdata.fda.gov and several manufacturer domains is blocked in this
 * research environment) — all figures come from web-search synthesis,
 * cross-checked across multiple independent queries where possible. The
 * verification pass corrected several errors (e.g. Endurant II/IIs neck
 * diameter minimum was wrong at 16 mm, corrected to 19 mm; INCRAFT's neck
 * length and iliac diameter figures were replaced with better-attested
 * values) and resolved some but not all flagged conflicts — remaining
 * uncertainty is documented per device in dataConfidenceNote and
 * otherCriteria. Treat this as a strong draft that must still be verified
 * against each device's current, primary-source IFU before any clinical
 * use — IFUs are also revised over time, so even a perfectly transcribed
 * figure can go stale.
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
      "Significant thrombus is defined as ≥2 mm thick and/or ≥25% of vessel circumference in the intended aortic-neck seal zone, listed as a key anatomic element that may affect successful exclusion. A follow-up verification search reproduced this figure specifically alongside the classic device's own 60°/15 mm thresholds (rather than only in Conformable-specific material), raising confidence this applies to the classic EXCLUDER — still recommend confirming the exact wording directly.",
    ],
    sources: [
      { label: "Gore Medical — EXCLUDER AAA Endoprosthesis specifications", url: "https://www.goremedical.com/products/excluder/specifications" },
      { label: "Gore Medical — EXCLUDER AAA Endoprosthesis", url: "https://www.goremedical.com/products/excluder" },
    ],
    notes: "Commercially available in the US alongside the newer Conformable configuration.",
    dataConfidenceNote:
      "Moderate confidence: figures corroborated across multiple web searches but not confirmed against the primary IFU PDF text directly (FDA and manufacturer domains are unreachable from this research environment). Verify before clinical use.",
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
      neckDiameterMinMm: 19,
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
        "Delivery catheter outer diameter is 18 Fr (~6.0 mm) for 23/25/28 mm bifurcated grafts and 20 Fr (~6.7 mm) for 32/36 mm grafts; iliac extensions range 14–18 Fr. 6.7 mm shown is the conservative (largest) requirement — confirm against the sizing sheet for the specific component.",
      percutaneousAccessCleared: true,
      tortuosityNotes: "No specific numeric tortuosity index was located during research.",
    },
    otherCriteria: [
      "IFU angulation limits are tiered by neck length: length ≥10 mm permits infrarenal angle ≤60° and suprarenal angle ≤45°; length ≥15 mm permits infrarenal angle ≤75° and suprarenal angle ≤60°. This app applies the tier matching the entered neck length automatically.",
      "With the Heli-FX EndoAnchor System used adjunctively, neck length as short as 4 mm may be treated if aortic diameter is 19–32 mm and infrarenal angle ≤45° — not modeled in the automated evaluation above (assumes no EndoAnchors).",
      "The neck (and, per the IFU's general framing, the iliac fixation site) must be free of, or have only \"insignificant,\" calcified plaque or thrombus — defined in verification research as diffuse pathology <2 mm in thickness. This is a thickness-based threshold rather than the circumference-based mild/moderate/severe scale used elsewhere in this app, so assess it directly rather than relying on the dropdown above.",
    ],
    sources: [
      { label: "FDA PMA P100021 supplement S063 — Endurant II/IIs IFU", url: "https://www.accessdata.fda.gov/cdrh_docs/pdf10/P100021S063D.pdf" },
      { label: "Medtronic — Endurant II Stent Graft System", url: "https://www.medtronic.com/en-us/healthcare-professionals/products/cardiovascular/aortic/aortic-stent-grafts/endurant-ii-stent-graft-system.html" },
      { label: "Medtronic — Endurant II/IIs sizing sheet", url: "https://www.medtronic.com/content/dam/medtronic-com/products/cardiovascular/aortic-stent-graft-products/endurant/documents/endurant-ii-sizing-sheet-us.pdf" },
    ],
    notes: "Widely used current-generation device with a long track record (ENGAGE post-approval study).",
    dataConfidenceNote:
      "High confidence for neck diameter/length/angle-tier, iliac diameter/length, and access-vessel figures (corroborated across a follow-up verification pass, which also corrected the neck diameter minimum from an earlier draft value of 16 mm to the confirmed 19 mm). Moderate confidence for the calcification/thrombus threshold (found, but its exact numeric definition — <2 mm thickness — doesn't map cleanly onto this app's circumference-based scale; see note above). Verify before clinical use.",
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
      "The 60°/45° infrarenal/suprarenal angle figures were reproduced in a follow-up verification search, phrased specifically as \"infrarenal aortic segment <60° relative to the long axis of the aneurysm... <45° relative to the axis of the suprarenal aorta.\" The same search also surfaced a stricter >45°/>45° angulation contraindication, but that figure traced to a Zenith Fenestrated graft IFU document (a different, more complex device outside this app's scope) rather than Zenith Flex — excluded here as a likely mismatch.",
    ],
    sources: [
      { label: "Cook Medical — Zenith Flex AAA Endovascular Graft", url: "https://www.cookmedical.com/aortic-intervention/zenith-home/zenith-flex-aaa-endovascular-graft/" },
    ],
    notes: "Remains an active Cook Medical product alongside the newer, lower-profile Zenith Alpha as of 2024–2025.",
    dataConfidenceNote:
      "Moderate-high confidence for neck diameter/length, angle, and access-sheath figures (60°/45° angle reproduced on verification); calcification/thrombus limit and percutaneous-access status remain unconfirmed. Verify before clinical use.",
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
      "A follow-up verification search surfaced a conflicting infrarenal-angle figure of 10° for Zenith Alpha, inconsistent with the rest of the evidence (other Zenith-family devices, and this device's own shared-platform heritage with Zenith Flex, support ~60°) and with real-world outcome literature describing IFU violations specifically at necks angulated >60°. That 10° figure was treated as unreliable/likely a search misattribution and not adopted — the 60°/45° angle figures above are carried over from Zenith Flex on the assumption of a shared angulation envelope, not independently confirmed for Alpha specifically.",
    ],
    sources: [
      { label: "Cook Medical IFU portal", url: "https://ifu.cookmedical.com/" },
      { label: "EJVES — Zenith Alpha clinical outcomes", url: "https://www.ejves.com/article/S1078-5884(24)00207-7/fulltext" },
    ],
    notes: "Current low-profile Cook AAA device; 2-year ZEPHYR US/Canada post-market registry data published 2024–2025 support ongoing active commercial use.",
    dataConfidenceNote:
      "Moderate confidence: core neck/iliac sizing figures corroborated across multiple sources; the infrarenal/suprarenal angle figures are assumed shared with Zenith Flex but not independently confirmed for Alpha (see note on a rejected conflicting figure below); calcification/thrombus criteria and percutaneous-access status remain qualitative/unconfirmed. Verify before clinical use.",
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
        "IFU states only that adequate iliac/femoral access compatible with the required delivery systems is needed; no explicit mm/French figure was located across two rounds of research (including a follow-up verification pass specifically targeting this field).",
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
      "A neck calcification/thrombus threshold could not be fully confirmed specifically for AFX2. A figure (lack of significant thrombus >8 mm thick, and lack of significant calcification, both at the level 7 mm below the inferior renal artery, with conicity <10% and inner-wall diameter 16–30 mm at that level) was reproduced in two follow-up verification searches, sourced to Endologix's own AFX2 Specification Sheet / Quick Reference Guide — but its diameter figures (16–30 mm) numerically match Ovation Alto's published neck criteria almost exactly, which could mean either that Endologix uses a shared \"aortic sealing zone\" assessment methodology across its AAA portfolio (plausible, since both are Endologix products), or that search results are still blending content from adjacent product pages. Not adopted as a hard numeric criterion above pending direct primary-source confirmation — verify against the current AFX2 IFU or Quick Reference Guide.",
    ],
    sources: [
      { label: "Endologix — AFX2", url: "https://endologix.com/aaa/afx2/" },
      { label: "Endologix — 2024 AFX2 Annual Clinical Update", url: "https://endologix.com/wp-content/uploads/2024/11/2024-AFX2-Annual-Clinical-Update.pdf" },
      { label: "FDA safety communication referencing AFX2 labeling", url: "https://www.fda.gov/media/153648/download" },
      { label: "Endologix — AFX2 Specification Sheet", url: "https://endologix.com/wp-content/uploads/2024/05/AFX2-Specification-Sheet-MM1111-ALL-Rev-04.pdf" },
      { label: "Endologix — AFX2 Quick Reference Guide", url: "https://endologix.com/wp-content/uploads/2023/06/AFX2-QuickRefGuide-MM2612.pdf" },
    ],
    notes: "Unibody, aortic-bifurcation-anchored design, distinct from the suprarenal-fixation modular systems in the rest of this list.",
    dataConfidenceNote:
      "High confidence for neck diameter/length/angle, iliac diameter/length, and access-vessel figures — independently reproduced across two follow-up verification searches against Endologix's own AFX2 spec sheet and quick reference guide. Low confidence for the calcification/thrombus criterion specifically (see additional IFU considerations above). Verify before clinical use.",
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
      "An initial research pass flagged a conflicting secondary iliac seal diameter range (8–25 mm); a follow-up verification search (including a peer-reviewed technical-characteristics article) reproduced the 8–20 mm figure used above and did not support 8–25 mm, so that conflict is considered resolved in favor of 8–20 mm.",
    ],
    sources: [
      { label: "FDA PMA P120006 supplement S031 — Alto IFU", url: "https://www.accessdata.fda.gov/cdrh_docs/pdf12/P120006S031C.pdf" },
      { label: "Endologix — Ovation Alto", url: "https://endologix.com/aaa/alto/" },
      { label: "PMC — Technical Characteristics of the Ovation Alto for Challenging Anatomies", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10232035/" },
    ],
    notes:
      "Replaced Ovation iX in the US on October 31, 2020, after a Class I recall of Ovation iX related to polymer sealing-ring leak complications. Alto's design changes (repositioned sealing rings, integrated compliant balloon, longer contralateral leg) were intended to address this failure mode.",
    dataConfidenceNote:
      "High confidence for neck length/angle-tier and iliac diameter/length figures (the iliac diameter conflict noted in the initial research pass was resolved on verification). Moderate-high confidence for the calcification/thrombus criterion. Moderate confidence for the access-vessel profile (no explicit IFU minimum-diameter figure located). Verify before clinical use.",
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
      neckLengthMinMm: 15,
      infrarenalAngleMaxDeg: 60,
      suprarenalAngleMaxDeg: 60,
      neckLengthAngleTiers: null,
      neckCalcificationThrombusMax: null,
      iliacSealDiameterMinMm: 9,
      iliacSealDiameterMaxMm: 18,
      iliacSealLengthMinMm: 10,
      accessVesselMinDiameterMm: 4.7,
      accessVesselMinDiameterNotes:
        "Delivery system outer diameter is 14 Fr (≈4.7 mm) — the lowest-profile access requirement among devices in this list, and INCRAFT's principal clinical differentiator for small or complex access vessels.",
      percutaneousAccessCleared: true,
      tortuosityNotes:
        "No specific numeric tortuosity-index cutoff was located; the device is specifically marketed for high-tortuosity-index vessels given its ultra-low profile and flexibility.",
    },
    otherCriteria: [
      "Minimum overall AAA treatment length (proximal to distal landing) ≥128 mm.",
      "The neck diameter upper limit appears to have expanded over the device's history: the original European INNOVATION feasibility study (2010–2011, n=60) enrolled necks of roughly 20–27 mm diameter and ≥15 mm length; a follow-up verification search explicitly described current US IFU documentation as allowing up to 31 mm, expanded from an earlier 27 mm figure. Neck length (≥15 mm) and iliac seal diameter (9–18 mm, length >10 mm) were reproduced consistently across two to three independent searches in this verification pass and are now used as the primary figures above, superseding an initial research pass that had instead used 10 mm neck length and 7–22 mm iliac diameter — those earlier figures are not well-attested and have been dropped.",
    ],
    sources: [
      { label: "FDA PMA P150002 approval order", url: "https://www.accessdata.fda.gov/cdrh_docs/pdf15/P150002C.pdf" },
      { label: "Cordis — INCRAFT AAA Stent Graft System", url: "https://cordis.com/emea/products/peripheral-interventions/evar/aaa-stent-graft-systems/incraft-aaa-stent-graft-system" },
      { label: "Journal of Vascular Surgery — INCRAFT AAA Stent Graft safety and effectiveness", url: "https://www.jvascsurg.org/article/S0741-5214(14)01118-5/fulltext" },
    ],
    notes:
      "Confirmed as an active, commercially available Cordis product via a company web page dated February 2026; used in current published case series. No evidence found of US market withdrawal.",
    dataConfidenceNote:
      "Moderate-high confidence: neck length and iliac diameter/length figures were reproduced consistently across a follow-up verification pass and replaced less-attested figures from the initial research. Neck diameter range (17–31 mm) is understood to be the current, expanded IFU envelope, distinct from the device's earlier, narrower trial-era criteria (~20–27 mm) — verify against the current IFU before use.",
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
