/** Procedure/device category. Kept broad since "endovascular aortic repair"
 * spans infrarenal EVAR, thoracic (TEVAR), and complex fenestrated/branched repair,
 * each with a different set of relevant IFU anatomical criteria. */
export type DeviceCategory =
  | 'infrarenal-evar'
  | 'tevar'
  | 'fenestrated-branched'
  | 'iliac-branch';

export interface MeasurementRange {
  minMm?: number;
  maxMm?: number;
}

export interface MinLength {
  minMm: number;
}

export interface AngulationLimit {
  maxDegrees: number;
  /** e.g. "infrarenal neck angle" vs "suprarenal angle" — the device IFU's own wording. */
  description?: string;
}

/** Proximal aortic neck (or, for TEVAR, proximal landing zone) criteria. */
export interface ProximalNeckCriteria {
  diameter?: MeasurementRange;
  length?: MinLength;
  infrarenalAngulation?: AngulationLimit;
  suprarenalAngulation?: AngulationLimit;
  /** Neck shapes the IFU permits, e.g. "straight", "tapered", "conical", "hourglass", "reverse-tapered". */
  allowedShapes?: string[];
  /** Max diameter change over the neck length that still counts as non-conical, in mm. */
  maxConicalityMm?: number;
  /** Max circumferential thrombus/calcification, in percent of neck circumference. */
  maxThrombusCalcificationPercent?: number;
}

/** Iliac / distal fixation zone criteria. */
export interface DistalFixationCriteria {
  commonIliacDiameter?: MeasurementRange;
  commonIliacLength?: MinLength;
  externalIliacDiameter?: MeasurementRange;
}

/** Access vessel (femoral/iliac delivery path) criteria. */
export interface AccessVesselCriteria {
  minDiameterMainBodyMm?: number;
  minDiameterContralateralLimbMm?: number;
  toleratesSevereTortuosity?: boolean;
  toleratesSevereCalcification?: boolean;
  notes?: string;
}

export interface AneurysmMorphologyCriteria {
  maxAneurysmDiameterMm?: number;
  notes?: string;
}

/** Thoracic landing zone criteria, relevant to TEVAR devices only. */
export interface ThoracicCriteria {
  proximalLandingZoneDiameter?: MeasurementRange;
  distalLandingZoneDiameter?: MeasurementRange;
  landingZoneLength?: MinLength;
}

export interface IFUCriteria {
  proximalNeck?: ProximalNeckCriteria;
  distalFixation?: DistalFixationCriteria;
  accessVessel?: AccessVesselCriteria;
  aneurysmMorphology?: AneurysmMorphologyCriteria;
  thoracic?: ThoracicCriteria;
  /** Free-text absolute contraindications from the IFU (e.g. "known sensitivity to nitinol"). */
  contraindications?: string[];
  generalNotes?: string;
}

export interface DeviceComponent {
  name: string;
  diameterRange?: MeasurementRange;
  lengthOptionsMm?: number[];
}

/** Provenance of the IFU figures attached to a device, so the UI can flag
 * anything that hasn't been checked against an actual manufacturer IFU. */
export interface IFUSource {
  verified: boolean;
  sourceDescription: string;
  url?: string;
  lastReviewed?: string;
}

export interface Device {
  id: string;
  manufacturer: string;
  brandName: string;
  modelLine?: string;
  category: DeviceCategory;
  components?: DeviceComponent[];
  ifuCriteria: IFUCriteria;
  ifuSource: IFUSource;
}
