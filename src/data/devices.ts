import type { Device } from "@/lib/types";

// ---------------------------------------------------------------------------
// Infrarenal EVAR device IFU criteria.
//
// Sourced via web research (manufacturer product/spec pages, FDA PMA/IFU
// documents, and secondary clinical literature) — see each device's
// `source` field for links. Every entry currently has
// `source.confidence: "needs-review"` because none of this was confirmed
// by directly rendering the primary manufacturer IFU PDF; several fields
// were unobtainable from accessible sources and are left `undefined`
// (rendered as "not confirmed from available sources" in the UI) rather
// than guessed. See `otherNotes` on each device for known gaps/conflicts
// in the source material.
//
// DO NOT rely on this data for actual clinical decisions until it has been
// checked against the current manufacturer IFU (eIFU portals: Gore, Cook,
// Medtronic, Terumo Aortic, Endologix) and `source.confidence` updated to
// "verified".
// ---------------------------------------------------------------------------

export const devices: Device[] = [
  {
    id: "gore-excluder",
    name: "Excluder AAA Endoprosthesis",
    manufacturer: "W. L. Gore & Associates",
    marketStatus: "active",
    criteria: {
      neckDiameter: { min: 19, max: 32 },
      neckLengthMin: 15,
      infrarenalAngulationMax: 60,
      // Standard Excluder has infrarenal-only fixation (no suprarenal bare
      // stent), so no separate suprarenal angulation limit is applicable —
      // unconfirmed against current IFU, treat as low confidence.
      iliacDiameter: { min: 8, max: 25 },
      iliacSealLengthMin: 10,
      sealZoneThrombusCalcificationNote:
        "Secondary source (Gore sizing literature, not primary IFU text): avoid seal-zone thrombus ≥2mm thick and/or ≥25% of neck circumference.",
      otherNotes:
        "Access vessel minimum diameter not found in accessible sources.",
    },
    source: {
      label: "Gore Excluder specifications",
      url: "https://www.goremedical.com/products/excluder/specifications",
      verifiedDate: "2026-08-16",
      confidence: "needs-review",
    },
  },
  {
    id: "gore-excluder-conformable",
    name: "Excluder Conformable AAA Endoprosthesis",
    manufacturer: "W. L. Gore & Associates",
    variant: "ACTIVE CONTROL System",
    marketStatus: "active",
    criteria: {
      neckDiameter: { min: 16, max: 32 },
      neckLengthMin: 10,
      infrarenalAngulationMax: 90,
      iliacDiameter: { min: 8, max: 25 },
      iliacSealLengthMin: 10,
      otherNotes:
        "FDA-approved expanded indication (April 30, 2024): neck angulation up to 90° at 10mm neck length — the most anatomically permissive infrarenal device on the US market for high-angle necks as of this data. Iliac diameter/seal length and access vessel minimum are assumed same family spec as standard Excluder but not independently confirmed from a Conformable-specific source.",
    },
    source: {
      label: "Gore Excluder Conformable specifications; Gore press release Apr 30 2024",
      url: "https://www.goremedical.com/products/excluder-conformable/specifications",
      revision: "Expanded indication approved 2024-04-30",
      verifiedDate: "2026-08-16",
      confidence: "needs-review",
    },
  },
  {
    id: "medtronic-endurant",
    name: "Endurant II / Endurant IIs Stent Graft System",
    manufacturer: "Medtronic",
    marketStatus: "active",
    criteria: {
      neckDiameter: { min: 19, max: 32 },
      neckLengthMin: 10,
      infrarenalAngulationMax: 60,
      suprarenalAngulationMax: 45,
      iliacDiameter: { min: 8, max: 25 },
      iliacSealLengthMin: 15,
      otherNotes:
        "IFU reportedly allows a conditional, more permissive combination (infrarenal ≤75° / suprarenal ≤60°) when seal-zone thrombus/calcification is insignificant — not modeled here; the conservative 60°/45° combination is used. Iliac diameter range has a conflicting secondary source (10–18mm, possibly a device-sizing table rather than the IFU vessel range). Access vessel minimum diameter not confirmed.",
    },
    source: {
      label: "FDA PMA P100021 (Supplement S063) IFU; Medtronic Endurant II product page",
      url: "https://www.accessdata.fda.gov/cdrh_docs/pdf10/P100021S063D.pdf",
      verifiedDate: "2026-08-16",
      confidence: "needs-review",
    },
  },
  {
    id: "cook-zenith-flex",
    name: "Zenith Flex AAA Endovascular Graft",
    manufacturer: "Cook Medical",
    marketStatus: "legacy",
    criteria: {
      neckDiameter: { min: 18, max: 32 },
      neckLengthMin: 15,
      infrarenalAngulationMax: 60,
      suprarenalAngulationMax: 45,
      iliacDiameter: { min: 7.5, max: 20 },
      iliacSealLengthMin: 10,
      otherNotes:
        "Current US commercial availability is uncertain — Cook's newer Zenith Alpha platform is widely described as its successor; confirm directly with Cook Medical. Sources conflict on neck diameter (18–32mm vs. a narrower 20–26mm seen in a trial-inclusion document, likely trial-specific rather than the full IFU range), iliac diameter (7.5–20mm vs. 10–20mm), and iliac seal length (>10mm vs. ≥15mm). Access vessel minimum diameter not confirmed.",
    },
    source: {
      label: "Cook Zenith Flex product page; Zenith Endograft IFU summary",
      url: "https://www.cookmedical.com/aortic-intervention/zenith-home/zenith-flex-aaa-endovascular-graft/",
      verifiedDate: "2026-08-16",
      confidence: "needs-review",
    },
  },
  {
    id: "cook-zenith-alpha",
    name: "Zenith Alpha Abdominal Endovascular Graft",
    manufacturer: "Cook Medical",
    marketStatus: "active",
    criteria: {
      neckDiameter: { min: 18, max: 32 },
      neckLengthMin: 15,
      infrarenalAngulationMax: 60,
      suprarenalAngulationMax: 45,
      iliacDiameter: { min: 8, max: 20 },
      iliacSealLengthMin: 10,
      otherNotes: "Access vessel minimum diameter not confirmed from accessible sources.",
    },
    source: {
      label: "Zenith Alpha planning/sizing documentation; Cook Medical Zenith product portfolio",
      url: "https://www.cookmedical.eu/aortic-intervention/zenith-abdominal-product-portfolio/",
      verifiedDate: "2026-08-16",
      confidence: "needs-review",
    },
  },
  {
    id: "terumo-treo",
    name: "Treo Abdominal Stent Graft System",
    manufacturer: "Terumo Aortic",
    marketStatus: "active",
    criteria: {
      neckDiameter: { min: 17, max: 32 },
      neckLengthMin: 15,
      infrarenalAngulationMax: 60,
      suprarenalAngulationMax: 45,
      iliacDiameter: { min: 8, max: 20 },
      iliacSealLengthMin: 10,
      otherNotes:
        "Distal iliac landing zone is tiered: 8–13mm ID requires ≥10mm seal length, while >13–20mm ID requires ≥15mm seal length (simplified here to the broader diameter range with the shorter length requirement). Delivery profile 18F OD (20–28mm bodies) to 19F OD (30–36mm bodies). Numeric access-vessel minimum not confirmed; IFU excludes 'significant or circumferential calcification or mural thrombus' at neck/iliac zones without a quantified threshold in accessible sources.",
    },
    source: {
      label: "Terumo Aortic FDA approval announcement (May 2020); Terumo Aortic Endovascular Reference Guide",
      url: "https://terumoaortic.com/wp-content/uploads/2023/06/Endovascular-Reference-Guide-Pocket-PM-05147-US.pdf",
      revision: "FDA approved 2020-05",
      verifiedDate: "2026-08-16",
      confidence: "needs-review",
    },
  },
  {
    id: "endologix-ovation-alto",
    name: "Ovation Alto Abdominal Stent Graft System",
    manufacturer: "Endologix",
    marketStatus: "active",
    criteria: {
      neckDiameter: { min: 16, max: 30 },
      infrarenalAngulationMax: 60,
      iliacDiameter: { min: 8, max: 25 },
      iliacSealLengthMin: 10,
      otherNotes:
        "Ovation Alto seals via O-ring/polymer technology measured 7mm below the lowest renal artery — a different measurement convention than the 'neck diameter' used by other devices in this list; treat comparisons with caution. Angulation is conditional: ≤60° if proximal neck ≥7mm, ≤45° if neck <7mm (simplified here to the ≤60° case; not modeled). No confirmed minimum proximal neck length — the device is specifically designed for very short necks (down to near the renal arteries) but an exact IFU minimum was not found. Predecessor Ovation iX was withdrawn from the US market in 2020 (Class I recall); Ovation Alto is the current-generation replacement and remains commercially available. Access vessel minimum diameter not confirmed as a formal IFU spec (marketing/literature references vessels <6mm but this wasn't confirmed as the IFU number).",
    },
    source: {
      label: "Endologix Alto product page; PMC — Technical Characteristics of Ovation Alto",
      url: "https://endologix.com/aaa/alto/",
      verifiedDate: "2026-08-16",
      confidence: "needs-review",
    },
  },
  {
    id: "endologix-afx2",
    name: "AFX2 Endovascular AAA System",
    manufacturer: "Endologix",
    marketStatus: "active",
    criteria: {
      neckDiameter: { min: 18, max: 32 },
      neckLengthMin: 15,
      infrarenalAngulationMax: 60,
      iliacDiameter: { min: 10, max: 23 },
      iliacSealLengthMin: 15,
      accessVesselDiameterMin: 6.5,
      otherNotes:
        "Unibody, bifurcated design that seals partly at the aortic bifurcation rather than the proximal neck alone — a distinct fixation concept from the other devices listed. Aortic length must be ≥1.0cm longer than the chosen bifurcated body. Iliac angle to bifurcation ≤90° and at least one hypogastric artery must be preserved (not modeled as separate criteria here). Relabeled Dec 2022 with additional Type III endoleak risk disclosure; the AFX/AFX2 family has a history of device-specific Class I recalls — verify current recall status for the specific component/size before use.",
    },
    source: {
      label: "FDA AFX2 IFU excerpt; Endologix AFX2 product page",
      url: "https://www.fda.gov/media/153648/download",
      verifiedDate: "2026-08-16",
      confidence: "needs-review",
    },
  },
];
