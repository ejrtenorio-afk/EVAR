import type { Device } from '../types/device';

/**
 * PLACEHOLDER DATASET.
 *
 * These are fictional devices with made-up figures, included only to exercise
 * the data model and matching engine end to end. They are deliberately named
 * so they cannot be mistaken for a real, FDA-approved product. Do not use
 * these numbers for anything.
 *
 * To populate this app with real devices (e.g. Gore EXCLUDER, Medtronic
 * Endurant, Cook Zenith, Terumo Aortic Treo/RelayPro, Endologix), add entries
 * here with `ifuSource.verified: true` and figures transcribed directly from
 * the current manufacturer IFU, citing the document revision and date.
 */
export const devices: Device[] = [
  {
    id: 'sample-infrarenal-alpha',
    manufacturer: '— Placeholder —',
    brandName: 'Sample Device Alpha',
    modelLine: 'Fictional, for demo purposes only',
    category: 'infrarenal-evar',
    components: [
      { name: 'Main body', diameterRange: { minMm: 23, maxMm: 36 }, lengthOptionsMm: [82, 96, 113] },
      { name: 'Contralateral limb', diameterRange: { minMm: 13, maxMm: 24 }, lengthOptionsMm: [37, 55, 70, 93, 124] },
    ],
    ifuCriteria: {
      proximalNeck: {
        diameter: { minMm: 19, maxMm: 32 },
        length: { minMm: 15 },
        infrarenalAngulation: { maxDegrees: 60, description: 'infrarenal neck angle' },
        suprarenalAngulation: { maxDegrees: 45, description: 'suprarenal angle' },
        allowedShapes: ['straight', 'tapered'],
        maxThrombusCalcificationPercent: 50,
      },
      distalFixation: {
        commonIliacDiameter: { minMm: 8, maxMm: 25 },
        commonIliacLength: { minMm: 15 },
      },
      accessVessel: {
        minDiameterMainBodyMm: 6.5,
        minDiameterContralateralLimbMm: 5.5,
        toleratesSevereTortuosity: false,
        toleratesSevereCalcification: false,
        notes: 'Fictional figures. Replace with real IFU access-vessel guidance before use.',
      },
      aneurysmMorphology: {
        notes: 'Fictional entry — no real morphology constraints encoded.',
      },
      contraindications: ['Placeholder contraindication text only — not sourced from a real IFU.'],
      generalNotes: 'This is fictional sample data used to demonstrate the app. It is not a real device.',
    },
    ifuSource: {
      verified: false,
      sourceDescription: 'PLACEHOLDER — fabricated for demo purposes, not sourced from any manufacturer IFU.',
    },
  },
  {
    id: 'sample-infrarenal-beta',
    manufacturer: '— Placeholder —',
    brandName: 'Sample Device Beta',
    modelLine: 'Fictional, for demo purposes only',
    category: 'infrarenal-evar',
    components: [
      { name: 'Main body', diameterRange: { minMm: 22, maxMm: 34 }, lengthOptionsMm: [78, 98, 120] },
    ],
    ifuCriteria: {
      proximalNeck: {
        diameter: { minMm: 17, maxMm: 30 },
        length: { minMm: 10 },
        infrarenalAngulation: { maxDegrees: 75, description: 'infrarenal neck angle' },
        allowedShapes: ['straight', 'tapered', 'conical'],
        maxThrombusCalcificationPercent: 40,
      },
      distalFixation: {
        commonIliacDiameter: { minMm: 9, maxMm: 22 },
        commonIliacLength: { minMm: 20 },
      },
      accessVessel: {
        minDiameterMainBodyMm: 7,
        minDiameterContralateralLimbMm: 6,
        toleratesSevereTortuosity: false,
        toleratesSevereCalcification: true,
        notes: 'Fictional figures. Replace with real IFU access-vessel guidance before use.',
      },
      generalNotes: 'This is fictional sample data used to demonstrate the app. It is not a real device.',
    },
    ifuSource: {
      verified: false,
      sourceDescription: 'PLACEHOLDER — fabricated for demo purposes, not sourced from any manufacturer IFU.',
    },
  },
  {
    id: 'sample-tevar-gamma',
    manufacturer: '— Placeholder —',
    brandName: 'Sample Device Gamma',
    modelLine: 'Fictional TEVAR device, for demo purposes only',
    category: 'tevar',
    ifuCriteria: {
      thoracic: {
        proximalLandingZoneDiameter: { minMm: 20, maxMm: 42 },
        distalLandingZoneDiameter: { minMm: 20, maxMm: 42 },
        landingZoneLength: { minMm: 20 },
      },
      accessVessel: {
        minDiameterMainBodyMm: 7.5,
        toleratesSevereTortuosity: false,
        notes: 'Fictional figures. Replace with real IFU access-vessel guidance before use.',
      },
      generalNotes: 'This is fictional sample data used to demonstrate the app. It is not a real device.',
    },
    ifuSource: {
      verified: false,
      sourceDescription: 'PLACEHOLDER — fabricated for demo purposes, not sourced from any manufacturer IFU.',
    },
  },
];
