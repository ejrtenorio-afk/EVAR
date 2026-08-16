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
export interface DeviceCriteria {
  neckDiameterMinMm: number;
  neckDiameterMaxMm: number;
  neckLengthMinMm: number;
  infrarenalAngleMaxDeg: number | null;
  suprarenalAngleMaxDeg: number | null;
  neckCalcificationThrombusMax: CalcificationThrombusLevel | null;
  iliacSealDiameterMinMm: number;
  iliacSealDiameterMaxMm: number;
  iliacSealLengthMinMm: number;
  accessVesselMinDiameterMm: number;
  accessVesselMinDiameterNotes: string | null;
  percutaneousAccessCleared: boolean;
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
