// Core data model for infrarenal EVAR (AAA endograft) device selection.
//
// All numeric IFU thresholds live in `DeviceIfuCriteria` and are sourced from
// each manufacturer's current Instructions For Use (IFU). This is a reference
// / decision-support tool only — it does not replace reading the actual IFU.

export type MarketStatus = "active" | "discontinued" | "legacy";

export interface Range {
  /** Inclusive minimum, in the given unit. Omit if there is no lower bound. */
  min?: number;
  /** Inclusive maximum, in the given unit. Omit if there is no upper bound. */
  max?: number;
}

export interface Source {
  /** Human-readable label, e.g. "Gore Excluder AAA Endoprosthesis IFU" */
  label: string;
  /** Direct URL to the IFU / SSED / manufacturer reference, if available. */
  url?: string;
  /** IFU revision code or date printed on the document, if known. */
  revision?: string;
  /** Date (YYYY-MM-DD) this entry was last checked against a primary source. */
  verifiedDate: string;
  /** Free-text confidence / caveat note about this data. */
  confidence?: "verified" | "needs-review";
}

export interface DeviceIfuCriteria {
  /** Proximal aortic neck diameter, mm. */
  neckDiameter: Range;
  /** Minimum proximal aortic neck length, mm. Undefined if not confirmed from a source. */
  neckLengthMin?: number;
  /** Maximum infrarenal neck angulation, degrees. Undefined if not confirmed from a source. */
  infrarenalAngulationMax?: number;
  /** Maximum suprarenal neck angulation, degrees, if separately specified / applicable. */
  suprarenalAngulationMax?: number;
  /** Distal (iliac) fixation / seal zone diameter, mm. */
  iliacDiameter: Range;
  /** Minimum iliac seal zone length, mm. */
  iliacSealLengthMin?: number;
  /** Minimum access vessel (femoral/external iliac) diameter, mm. Undefined if not confirmed from a source. */
  accessVesselDiameterMin?: number;
  /** Free-text note on neck shape / conicality limits, if specified in IFU. */
  neckConicalityNote?: string;
  /** Free-text note on thrombus/calcification limits at seal zones. */
  sealZoneThrombusCalcificationNote?: string;
  /** Any other notable anatomic inclusion/exclusion criteria. */
  otherNotes?: string;
}

export interface Device {
  id: string;
  name: string;
  manufacturer: string;
  /** Delivery system / generation, e.g. "C3 Delivery System" */
  variant?: string;
  marketStatus: MarketStatus;
  criteria: DeviceIfuCriteria;
  source: Source;
}

/** Patient anatomic measurements entered by the user. All values in mm/degrees. */
export interface PatientAnatomy {
  neckDiameter?: number;
  neckLength?: number;
  infrarenalAngulation?: number;
  suprarenalAngulation?: number;
  severeNeckConicality?: boolean;
  significantSealZoneThrombusCalcification?: boolean;

  leftIliacDiameter?: number;
  rightIliacDiameter?: number;
  leftIliacSealLength?: number;
  rightIliacSealLength?: number;

  leftAccessVesselDiameter?: number;
  rightAccessVesselDiameter?: number;
  severeIliacTortuosityOrCalcification?: boolean;
}

export type CriterionStatus = "pass" | "fail" | "borderline" | "not-evaluated";

export interface CriterionResult {
  key: string;
  label: string;
  patientValue?: string;
  ifuRequirement: string;
  status: CriterionStatus;
}

export type DeviceVerdict = "within-ifu" | "off-label" | "insufficient-data";

export interface DeviceMatchResult {
  device: Device;
  verdict: DeviceVerdict;
  criteria: CriterionResult[];
  failedCount: number;
  notEvaluatedCount: number;
}
