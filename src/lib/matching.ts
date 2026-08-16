import type { Device } from '../types/device';
import type { PatientAnatomy } from '../types/patient';

export type CriterionStatus = 'pass' | 'fail' | 'unknown';

export interface CriterionResult {
  key: string;
  label: string;
  status: CriterionStatus;
  detail: string;
}

export type OverallStatus = 'within-ifu' | 'outside-ifu' | 'incomplete';

export interface DeviceMatchResult {
  device: Device;
  overallStatus: OverallStatus;
  criteria: CriterionResult[];
}

function rangeResult(
  key: string,
  label: string,
  patientMm: number | undefined,
  minMm: number | undefined,
  maxMm: number | undefined,
): CriterionResult {
  const bounds =
    minMm !== undefined && maxMm !== undefined
      ? `${minMm}-${maxMm}mm`
      : minMm !== undefined
        ? `≥${minMm}mm`
        : `≤${maxMm}mm`;
  if (patientMm === undefined) {
    return { key, label, status: 'unknown', detail: `IFU requires ${bounds}; no patient measurement entered.` };
  }
  const withinMin = minMm === undefined || patientMm >= minMm;
  const withinMax = maxMm === undefined || patientMm <= maxMm;
  const status: CriterionStatus = withinMin && withinMax ? 'pass' : 'fail';
  return { key, label, status, detail: `Patient: ${patientMm}mm — IFU requires ${bounds}.` };
}

function maxDegResult(
  key: string,
  label: string,
  patientDeg: number | undefined,
  maxDeg: number | undefined,
): CriterionResult | undefined {
  if (maxDeg === undefined) return undefined;
  if (patientDeg === undefined) {
    return { key, label, status: 'unknown', detail: `IFU requires ≤${maxDeg}°; no patient measurement entered.` };
  }
  const status: CriterionStatus = patientDeg <= maxDeg ? 'pass' : 'fail';
  return { key, label, status, detail: `Patient: ${patientDeg}° — IFU requires ≤${maxDeg}°.` };
}

function maxPercentResult(
  key: string,
  label: string,
  patientPercent: number | undefined,
  maxPercent: number | undefined,
): CriterionResult | undefined {
  if (maxPercent === undefined) return undefined;
  if (patientPercent === undefined) {
    return { key, label, status: 'unknown', detail: `IFU requires ≤${maxPercent}%; no patient measurement entered.` };
  }
  const status: CriterionStatus = patientPercent <= maxPercent ? 'pass' : 'fail';
  return { key, label, status, detail: `Patient: ${patientPercent}% — IFU requires ≤${maxPercent}%.` };
}

function toleranceResult(
  key: string,
  label: string,
  patientHasCondition: boolean | undefined,
  deviceTolerates: boolean | undefined,
): CriterionResult | undefined {
  if (deviceTolerates === undefined) return undefined;
  if (deviceTolerates) {
    return { key, label, status: 'pass', detail: 'IFU states this device tolerates this condition.' };
  }
  if (patientHasCondition === undefined) {
    return { key, label, status: 'unknown', detail: 'IFU excludes this condition; not indicated for patient.' };
  }
  const status: CriterionStatus = patientHasCondition ? 'fail' : 'pass';
  return {
    key,
    label,
    status,
    detail: patientHasCondition
      ? 'Patient has this condition — IFU excludes it.'
      : 'Patient does not have this condition — consistent with IFU.',
  };
}

export function matchDevice(device: Device, patient: PatientAnatomy): DeviceMatchResult {
  const criteria: CriterionResult[] = [];
  const c = device.ifuCriteria;

  if (c.proximalNeck) {
    const n = c.proximalNeck;
    const p = patient.proximalNeck;
    if (n.diameter) {
      criteria.push(rangeResult('neckDiameter', 'Proximal neck diameter', p.diameterMm, n.diameter.minMm, n.diameter.maxMm));
    }
    if (n.length) {
      criteria.push(rangeResult('neckLength', 'Proximal neck length', p.lengthMm, n.length.minMm, undefined));
    }
    const infrarenal = maxDegResult('infrarenalAngulation', 'Infrarenal neck angulation', p.infrarenalAngulationDeg, n.infrarenalAngulation?.maxDegrees);
    if (infrarenal) criteria.push(infrarenal);
    const suprarenal = maxDegResult('suprarenalAngulation', 'Suprarenal neck angulation', p.suprarenalAngulationDeg, n.suprarenalAngulation?.maxDegrees);
    if (suprarenal) criteria.push(suprarenal);
    const thrombus = maxPercentResult('neckThrombusCalcification', 'Neck thrombus/calcification', p.thrombusCalcificationPercent, n.maxThrombusCalcificationPercent);
    if (thrombus) criteria.push(thrombus);
  }

  if (c.distalFixation) {
    const d = c.distalFixation;
    const p = patient.distalFixation;
    if (d.commonIliacDiameter) {
      criteria.push(rangeResult('rightCommonIliacDiameter', 'Right common iliac diameter', p.rightCommonIliacDiameterMm, d.commonIliacDiameter.minMm, d.commonIliacDiameter.maxMm));
      criteria.push(rangeResult('leftCommonIliacDiameter', 'Left common iliac diameter', p.leftCommonIliacDiameterMm, d.commonIliacDiameter.minMm, d.commonIliacDiameter.maxMm));
    }
    if (d.commonIliacLength) {
      criteria.push(rangeResult('commonIliacLength', 'Common iliac fixation length', p.commonIliacLengthMm, d.commonIliacLength.minMm, undefined));
    }
  }

  if (c.accessVessel) {
    const a = c.accessVessel;
    const p = patient.accessVessel;
    if (a.minDiameterMainBodyMm !== undefined) {
      criteria.push(rangeResult('accessDiameterMainBody', 'Access vessel diameter (main body side)', p.rightAccessDiameterMm, a.minDiameterMainBodyMm, undefined));
    }
    if (a.minDiameterContralateralLimbMm !== undefined) {
      criteria.push(rangeResult('accessDiameterContralateral', 'Access vessel diameter (contralateral limb side)', p.leftAccessDiameterMm, a.minDiameterContralateralLimbMm, undefined));
    }
    const tortuosity = toleranceResult('accessTortuosity', 'Severe access vessel tortuosity', p.severeTortuosity, a.toleratesSevereTortuosity);
    if (tortuosity) criteria.push(tortuosity);
    const calcification = toleranceResult('accessCalcification', 'Severe access vessel calcification', p.severeCalcification, a.toleratesSevereCalcification);
    if (calcification) criteria.push(calcification);
  }

  if (c.aneurysmMorphology?.maxAneurysmDiameterMm !== undefined) {
    criteria.push(
      rangeResult('aneurysmDiameter', 'Aneurysm diameter', patient.aneurysm.maxDiameterMm, undefined, c.aneurysmMorphology.maxAneurysmDiameterMm),
    );
  }

  if (c.thoracic) {
    const t = c.thoracic;
    const p = patient.thoracic;
    if (t.proximalLandingZoneDiameter) {
      criteria.push(rangeResult('proximalLandingZoneDiameter', 'Proximal landing zone diameter', p.proximalLandingZoneDiameterMm, t.proximalLandingZoneDiameter.minMm, t.proximalLandingZoneDiameter.maxMm));
    }
    if (t.distalLandingZoneDiameter) {
      criteria.push(rangeResult('distalLandingZoneDiameter', 'Distal landing zone diameter', p.distalLandingZoneDiameterMm, t.distalLandingZoneDiameter.minMm, t.distalLandingZoneDiameter.maxMm));
    }
    if (t.landingZoneLength) {
      criteria.push(rangeResult('landingZoneLength', 'Landing zone length', p.landingZoneLengthMm, t.landingZoneLength.minMm, undefined));
    }
  }

  const hasFail = criteria.some((r) => r.status === 'fail');
  const hasUnknown = criteria.some((r) => r.status === 'unknown');
  const overallStatus: OverallStatus = hasFail ? 'outside-ifu' : hasUnknown ? 'incomplete' : 'within-ifu';

  return { device, overallStatus, criteria };
}

export function matchAllDevices(devices: Device[], patient: PatientAnatomy): DeviceMatchResult[] {
  return devices
    .filter((d) => d.category === patient.category)
    .map((d) => matchDevice(d, patient))
    .sort((a, b) => {
      const order: Record<OverallStatus, number> = { 'within-ifu': 0, incomplete: 1, 'outside-ifu': 2 };
      return order[a.overallStatus] - order[b.overallStatus];
    });
}
