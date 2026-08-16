// Core data model for EVAR device IFU-based planning

export type CalcificationThrombusLevel = "none" | "mild" | "moderate" | "severe";

/** Patient-side anatomical measurements entered by the clinician. */
export interface PatientMeasurements {
  // Proximal neck
  neckDiameterMm: number | null;
  neckLengthMm: number | null;
  infrarenalAngleDeg: number | null;
  suprarenalAngleDeg: number | null;
  neckShape: "straight" | "tapered" | "reverseTaper" | "unknown";
  neckCalcificationThrombus: CalcificationThrombusLevel;

  // Distal iliac fixation/seal (right/left)
  rightIliacSealDiameterMm: number | null;
  leftIliacSealDiameterMm: number | null;
  rightIliacSealLengthMm: number | null;
  leftIliacSealLengthMm: number | null;

  // Access vessels
  rightAccessVesselMinDiameterMm: number | null;
  leftAccessVesselMinDiameterMm: number | null;
  accessVesselSevereCalcification: boolean;
  percutaneousAccessDesired: boolean;

  // Tortuosity / general
  severeAorticIliacTortuosity: boolean;
}

export const BLANK_PATIENT: PatientMeasurements = {
  neckDiameterMm: null,
  neckLengthMm: null,
  infrarenalAngleDeg: null,
  suprarenalAngleDeg: null,
  neckShape: "unknown",
  neckCalcificationThrombus: "none",
  rightIliacSealDiameterMm: null,
  leftIliacSealDiameterMm: null,
  rightIliacSealLengthMm: null,
  leftIliacSealLengthMm: null,
  rightAccessVesselMinDiameterMm: null,
  leftAccessVesselMinDiameterMm: null,
  accessVesselSevereCalcification: false,
  percutaneousAccessDesired: false,
  severeAorticIliacTortuosity: false,
};

/** IFU-derived anatomical eligibility criteria for a single device. */
export interface NeckLengthAngleTier {
  minNeckLengthMm: number;
  infrarenalAngleMaxDeg: number;
  suprarenalAngleMaxDeg: number | null;
}

export interface DeviceCriteria {
  neckDiameterMinMm: number;
  neckDiameterMaxMm: number;
  neckLengthMinMm: number;
  infrarenalAngleMaxDeg: number | null;
  suprarenalAngleMaxDeg: number | null;
  /**
   * Some IFUs permit greater angulation as neck length increases (e.g. Endurant II/IIs,
   * Ovation Alto). When present, this overrides the flat infrarenalAngleMaxDeg/
   * suprarenalAngleMaxDeg above for evaluation — those flat fields still show the most
   * permissive tier for reference. Sorted ascending by minNeckLengthMm.
   */
  neckLengthAngleTiers: NeckLengthAngleTier[] | null;
  neckCalcificationThrombusMax: CalcificationThrombusLevel | null;
  iliacSealDiameterMinMm: number;
  iliacSealDiameterMaxMm: number;
  iliacSealLengthMinMm: number;
  accessVesselMinDiameterMm: number | null;
  accessVesselMinDiameterNotes: string | null;
  /** null when clearance status could not be confirmed. */
  percutaneousAccessCleared: boolean | null;
  tortuosityNotes: string | null;
}

export interface DeviceSource {
  label: string;
  url: string;
}

export interface Device {
  id: string;
  deviceName: string;
  manufacturer: string;
  graftGeneration: string | null;
  criteria: DeviceCriteria;
  otherCriteria: string[];
  sources: DeviceSource[];
  notes: string | null;
  /** Free-text confidence note when a value could not be fully verified from a primary source. */
  dataConfidenceNote: string | null;
  /** Prominent safety/regulatory flag (e.g. FDA safety communication), shown distinctly from the confidence note. */
  safetyAlert: string | null;
}

export type CriterionStatus = "pass" | "fail" | "borderline" | "unknown";

export interface CriterionResult {
  key: string;
  label: string;
  status: CriterionStatus;
  detail: string;
}

export interface DeviceEvaluation {
  device: Device;
  overallStatus: "eligible" | "ineligible" | "insufficientData";
  criteria: CriterionResult[];
  failCount: number;
  unknownCount: number;
}
