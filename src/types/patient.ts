import type { DeviceCategory } from './device';

export interface PatientProximalNeck {
  diameterMm?: number;
  lengthMm?: number;
  infrarenalAngulationDeg?: number;
  suprarenalAngulationDeg?: number;
  shape?: string;
  thrombusCalcificationPercent?: number;
}

export interface PatientDistalFixation {
  rightCommonIliacDiameterMm?: number;
  leftCommonIliacDiameterMm?: number;
  commonIliacLengthMm?: number;
}

export interface PatientAccessVessel {
  rightAccessDiameterMm?: number;
  leftAccessDiameterMm?: number;
  severeTortuosity?: boolean;
  severeCalcification?: boolean;
}

export interface PatientAneurysm {
  maxDiameterMm?: number;
}

export interface PatientThoracic {
  proximalLandingZoneDiameterMm?: number;
  distalLandingZoneDiameterMm?: number;
  landingZoneLengthMm?: number;
}

export interface PatientAnatomy {
  category: DeviceCategory;
  proximalNeck: PatientProximalNeck;
  distalFixation: PatientDistalFixation;
  accessVessel: PatientAccessVessel;
  aneurysm: PatientAneurysm;
  thoracic: PatientThoracic;
}

export const emptyPatientAnatomy: PatientAnatomy = {
  category: 'infrarenal-evar',
  proximalNeck: {},
  distalFixation: {},
  accessVessel: {},
  aneurysm: {},
  thoracic: {},
};
