# EVAR Device Selector

A web app that helps match a patient's aortic/iliac anatomy against the
Instructions For Use (IFU) anatomic criteria of infrarenal EVAR (abdominal
aortic aneurysm endograft) devices available in the United States.

Enter patient measurements (proximal neck diameter/length/angulation, iliac
fixation diameters and seal lengths, access vessel diameters, and relevant
risk flags) and the app evaluates each device against its IFU, showing which
criteria pass, fail, or are borderline, and an overall "within IFU" /
"off-label" / "insufficient data" verdict per device.

**⚠️ This is a reference / decision-support tool only.** It is not a
substitute for reading the current manufacturer IFU or for clinical
judgment. Device data is maintained in [`src/data/devices.ts`](src/data/devices.ts);
each entry has a `source.confidence` field — `"needs-review"` means that
device's numbers have not yet been verified against a primary source
(manufacturer IFU / FDA SSED) and must not be relied on clinically until
verified.

## Scope

Infrarenal EVAR devices only. Thoracic (TEVAR) and complex fenestrated /
branched (F/BEVAR) devices are intentionally out of scope.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
```

## Project structure

- `src/lib/types.ts` — data model (`Device`, `PatientAnatomy`, match result types)
- `src/lib/matching.ts` — matching engine comparing patient anatomy to each device's IFU
- `src/data/devices.ts` — device IFU criteria database
- `src/components/AnatomyForm.tsx` — patient anatomy input form
- `src/components/DeviceResults.tsx` — per-device IFU compatibility results
- `src/app/page.tsx` — page wiring form state to results

## Updating device data

Each device in `src/data/devices.ts` carries a `source` object with a
`label`, optional `url`/`revision`, `verifiedDate`, and `confidence`. When
you verify a device's criteria against its current IFU, update those fields
and set `confidence: "verified"`.
