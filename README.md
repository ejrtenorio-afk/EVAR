# EVAR Device Planner

A planning aid for standard infrarenal endovascular aneurysm repair (EVAR).
Enter a patient's aortoiliac anatomical measurements and see, criterion by
criterion, which FDA-cleared endograft systems marketed in the United States
fit within each device's labeled Instructions for Use (IFU).

## ⚠️ Clinical disclaimer

This tool is an **educational/planning aid only**. It is not a medical
device, is not FDA cleared, and does not replace clinical judgment. Device
eligibility must always be confirmed against:

- the manufacturer's **current** IFU revision (IFUs change; this app is a
  snapshot),
- center-lumen-line 3D CT measurements reviewed by the treating team, and
- the treating physician's judgment.

Do not use this tool as the sole basis for a clinical decision.

## Scope

Standard infrarenal, bifurcated/aorto-uni-iliac EVAR devices only — this
does not cover thoracic (TEVAR), fenestrated/branched (F/BEVAR), or iliac
branch devices (IBD).

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # type-check + production build
npm run lint      # oxlint
```

## Data sources

Device IFU criteria are compiled from manufacturer Instructions for Use
documents and FDA summary of safety and effectiveness data (SSED). See each
device card's "Source" section for citations. Where a figure could not be
verified against a primary source, the device card shows a confidence
warning — treat those numbers as provisional pending verification against
the current IFU.
