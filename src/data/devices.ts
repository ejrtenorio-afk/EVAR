import type { Device } from "../types";

// PLACEHOLDER DATA — being replaced with research-verified IFU figures and
// primary-source citations. Do not use for clinical decisions until the
// dataConfidenceNote fields are cleared.
export const DEVICES: Device[] = [
  {
    id: "gore-excluder",
    deviceName: "GORE EXCLUDER AAA Endoprosthesis",
    manufacturer: "W. L. Gore & Associates",
    graftGeneration: "ePTFE, Conformable configuration available",
    criteria: {
      neckDiameterMinMm: 19,
      neckDiameterMaxMm: 32,
      neckLengthMinMm: 15,
      infrarenalAngleMaxDeg: 60,
      suprarenalAngleMaxDeg: 45,
      neckCalcificationThrombusMax: "moderate",
      iliacSealDiameterMinMm: 8,
      iliacSealDiameterMaxMm: 25,
      iliacSealLengthMinMm: 10,
      accessVesselMinDiameterMm: 6.5,
      accessVesselMinDiameterNotes: "Varies by device profile; verify per graft diameter",
      percutaneousAccessCleared: true,
      tortuosityNotes: null,
    },
    otherCriteria: [],
    sources: [],
    notes: "Placeholder — pending verification against current IFU.",
    dataConfidenceNote: "UNVERIFIED placeholder value pending primary-source research.",
  },
  {
    id: "medtronic-endurant-iis",
    deviceName: "Endurant II / IIs AAA Stent Graft System",
    manufacturer: "Medtronic",
    graftGeneration: "Polyester, low-permeability",
    criteria: {
      neckDiameterMinMm: 19,
      neckDiameterMaxMm: 32,
      neckLengthMinMm: 10,
      infrarenalAngleMaxDeg: 60,
      suprarenalAngleMaxDeg: 45,
      neckCalcificationThrombusMax: "moderate",
      iliacSealDiameterMinMm: 8,
      iliacSealDiameterMaxMm: 25,
      iliacSealLengthMinMm: 15,
      accessVesselMinDiameterMm: 7,
      accessVesselMinDiameterNotes: "Varies by device profile; verify per graft diameter",
      percutaneousAccessCleared: true,
      tortuosityNotes: null,
    },
    otherCriteria: [],
    sources: [],
    notes: "Placeholder — pending verification against current IFU.",
    dataConfidenceNote: "UNVERIFIED placeholder value pending primary-source research.",
  },
];
