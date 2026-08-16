# EVAR Planning Aid

A client-side web app for exploring endovascular aortic repair (EVAR/TEVAR) device
selection against manufacturer Instructions for Use (IFU) anatomical criteria.

**Educational planning aid only.** This is not a medical device and is not validated
for real clinical decision-making. It does not store or transmit patient data — all
measurements stay in the browser for the current session only.

## Status: device data is placeholder

The app's data model, patient-input form, and IFU-matching engine are complete and
working. The device dataset (`src/data/devices.ts`) currently contains only fictional
sample devices with made-up figures, so the schema and matching logic can be exercised
end to end without asserting real clinical facts.

To add a real device, add an entry to `src/data/devices.ts` following the `Device`
type in `src/types/device.ts`, with figures transcribed directly from the current
manufacturer IFU document, and set:

```ts
ifuSource: {
  verified: true,
  sourceDescription: 'Manufacturer name, IFU document title, revision, date',
  url: '...', // if available
}
```

Devices with `verified: false` are visually flagged throughout the UI as unverified.

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # typecheck + production build
```

## Architecture

- `src/types/device.ts` — `Device` and `IFUCriteria` schema (proximal neck, distal
  iliac fixation, access vessel, aneurysm morphology, thoracic landing zones).
- `src/types/patient.ts` — `PatientAnatomy` measurement schema, mirroring the criteria.
- `src/lib/matching.ts` — pure functions comparing patient measurements against each
  device's IFU criteria, producing per-criterion pass/fail/unknown results.
- `src/data/devices.ts` — the device dataset.
- `src/pages/Planner.tsx` — patient measurement form + live device suitability results.
- `src/pages/DeviceLibrary.tsx` — full reference view of every device's IFU criteria.
