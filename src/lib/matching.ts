import type {
  CriterionResult,
  Device,
  DeviceMatchResult,
  DeviceVerdict,
  PatientAnatomy,
  Range,
} from "./types";

function fmtRange(r: Range, unit: string): string {
  if (r.min != null && r.max != null) return `${r.min}–${r.max} ${unit}`;
  if (r.min != null) return `≥${r.min} ${unit}`;
  if (r.max != null) return `≤${r.max} ${unit}`;
  return "no limit specified";
}

function inRange(value: number, r: Range): boolean {
  if (r.min != null && value < r.min) return false;
  if (r.max != null && value > r.max) return false;
  return true;
}

/** How close to a boundary (as a fraction of the value) counts as "borderline". */
const BORDERLINE_FRACTION = 0.03;

function numericStatus(
  value: number | undefined,
  requirementLabel: string,
  check: (v: number) => boolean,
  nearBoundary: (v: number) => boolean
): { status: CriterionResult["status"]; patientValue?: string } {
  if (value == null) return { status: "not-evaluated" };
  const pass = check(value);
  if (pass && nearBoundary(value)) {
    return { status: "borderline", patientValue: String(value) };
  }
  return { status: pass ? "pass" : "fail", patientValue: String(value) };
}

function evaluateDevice(device: Device, anatomy: PatientAnatomy): DeviceMatchResult {
  const c = device.criteria;
  const results: CriterionResult[] = [];

  // Proximal neck diameter
  {
    const { status, patientValue } = numericStatus(
      anatomy.neckDiameter,
      "neck diameter",
      (v) => inRange(v, c.neckDiameter),
      (v) =>
        (c.neckDiameter.min != null &&
          v - c.neckDiameter.min <= c.neckDiameter.min * BORDERLINE_FRACTION) ||
        (c.neckDiameter.max != null &&
          c.neckDiameter.max - v <= c.neckDiameter.max * BORDERLINE_FRACTION)
    );
    results.push({
      key: "neckDiameter",
      label: "Proximal neck diameter",
      patientValue: patientValue ? `${patientValue} mm` : undefined,
      ifuRequirement: fmtRange(c.neckDiameter, "mm"),
      status,
    });
  }

  // Neck length
  if (c.neckLengthMin != null) {
    const min = c.neckLengthMin;
    const { status, patientValue } = numericStatus(
      anatomy.neckLength,
      "neck length",
      (v) => v >= min,
      (v) => v - min <= min * BORDERLINE_FRACTION
    );
    results.push({
      key: "neckLength",
      label: "Proximal neck length",
      patientValue: patientValue ? `${patientValue} mm` : undefined,
      ifuRequirement: `≥${min} mm`,
      status,
    });
  } else {
    results.push({
      key: "neckLength",
      label: "Proximal neck length",
      patientValue: anatomy.neckLength != null ? `${anatomy.neckLength} mm` : undefined,
      ifuRequirement: "not confirmed from available sources",
      status: "not-evaluated",
    });
  }

  // Infrarenal angulation
  if (c.infrarenalAngulationMax != null) {
    const max = c.infrarenalAngulationMax;
    const { status, patientValue } = numericStatus(
      anatomy.infrarenalAngulation,
      "infrarenal angulation",
      (v) => v <= max,
      (v) => max - v <= max * BORDERLINE_FRACTION
    );
    results.push({
      key: "infrarenalAngulation",
      label: "Infrarenal neck angulation",
      patientValue: patientValue ? `${patientValue}°` : undefined,
      ifuRequirement: `≤${max}°`,
      status,
    });
  } else {
    results.push({
      key: "infrarenalAngulation",
      label: "Infrarenal neck angulation",
      patientValue:
        anatomy.infrarenalAngulation != null ? `${anatomy.infrarenalAngulation}°` : undefined,
      ifuRequirement: "not confirmed from available sources",
      status: "not-evaluated",
    });
  }

  // Suprarenal angulation (optional)
  if (c.suprarenalAngulationMax != null) {
    const max = c.suprarenalAngulationMax;
    const { status, patientValue } = numericStatus(
      anatomy.suprarenalAngulation,
      "suprarenal angulation",
      (v) => v <= max,
      (v) => max - v <= max * BORDERLINE_FRACTION
    );
    results.push({
      key: "suprarenalAngulation",
      label: "Suprarenal neck angulation",
      patientValue: patientValue ? `${patientValue}°` : undefined,
      ifuRequirement: `≤${max}°`,
      status,
    });
  }

  // Iliac fixation diameter (evaluate both sides independently, worse side drives verdict)
  for (const side of ["left", "right"] as const) {
    const value = side === "left" ? anatomy.leftIliacDiameter : anatomy.rightIliacDiameter;
    const { status, patientValue } = numericStatus(
      value,
      "iliac diameter",
      (v) => inRange(v, c.iliacDiameter),
      (v) =>
        (c.iliacDiameter.min != null &&
          v - c.iliacDiameter.min <= c.iliacDiameter.min * BORDERLINE_FRACTION) ||
        (c.iliacDiameter.max != null &&
          c.iliacDiameter.max - v <= c.iliacDiameter.max * BORDERLINE_FRACTION)
    );
    results.push({
      key: `${side}IliacDiameter`,
      label: `${side === "left" ? "Left" : "Right"} iliac fixation diameter`,
      patientValue: patientValue ? `${patientValue} mm` : undefined,
      ifuRequirement: fmtRange(c.iliacDiameter, "mm"),
      status,
    });
  }

  // Iliac seal length (optional)
  if (c.iliacSealLengthMin != null) {
    const min = c.iliacSealLengthMin;
    for (const side of ["left", "right"] as const) {
      const value =
        side === "left" ? anatomy.leftIliacSealLength : anatomy.rightIliacSealLength;
      const { status, patientValue } = numericStatus(
        value,
        "iliac seal length",
        (v) => v >= min,
        (v) => v - min <= min * BORDERLINE_FRACTION
      );
      results.push({
        key: `${side}IliacSealLength`,
        label: `${side === "left" ? "Left" : "Right"} iliac seal length`,
        patientValue: patientValue ? `${patientValue} mm` : undefined,
        ifuRequirement: `≥${min} mm`,
        status,
      });
    }
  }

  // Access vessel diameter
  for (const side of ["left", "right"] as const) {
    const value =
      side === "left" ? anatomy.leftAccessVesselDiameter : anatomy.rightAccessVesselDiameter;
    const label = `${side === "left" ? "Left" : "Right"} access vessel diameter`;
    if (c.accessVesselDiameterMin != null) {
      const min = c.accessVesselDiameterMin;
      const { status, patientValue } = numericStatus(
        value,
        "access vessel diameter",
        (v) => v >= min,
        (v) => v - min <= min * BORDERLINE_FRACTION
      );
      results.push({
        key: `${side}AccessVessel`,
        label,
        patientValue: patientValue ? `${patientValue} mm` : undefined,
        ifuRequirement: `≥${min} mm`,
        status,
      });
    } else {
      results.push({
        key: `${side}AccessVessel`,
        label,
        patientValue: value != null ? `${value} mm` : undefined,
        ifuRequirement: "not confirmed from available sources",
        status: "not-evaluated",
      });
    }
  }

  // Qualitative flags
  if (anatomy.severeNeckConicality != null) {
    results.push({
      key: "neckConicality",
      label: "Severe neck conicality / reverse taper",
      patientValue: anatomy.severeNeckConicality ? "Present" : "Absent",
      ifuRequirement: c.neckConicalityNote ?? "Not specifically limited in IFU",
      status: anatomy.severeNeckConicality ? (c.neckConicalityNote ? "fail" : "not-evaluated") : "pass",
    });
  }

  if (anatomy.significantSealZoneThrombusCalcification != null) {
    results.push({
      key: "sealZoneThrombusCalcification",
      label: "Significant seal-zone thrombus/calcification",
      patientValue: anatomy.significantSealZoneThrombusCalcification ? "Present" : "Absent",
      ifuRequirement:
        c.sealZoneThrombusCalcificationNote ?? "Not specifically limited in IFU",
      status: anatomy.significantSealZoneThrombusCalcification
        ? c.sealZoneThrombusCalcificationNote
          ? "fail"
          : "not-evaluated"
        : "pass",
    });
  }

  if (anatomy.severeIliacTortuosityOrCalcification != null) {
    results.push({
      key: "iliacTortuosity",
      label: "Severe iliac/access-vessel tortuosity or calcification",
      patientValue: anatomy.severeIliacTortuosityOrCalcification ? "Present" : "Absent",
      ifuRequirement: "Relative contraindication per IFU; may preclude safe access",
      status: anatomy.severeIliacTortuosityOrCalcification ? "borderline" : "pass",
    });
  }

  const failedCount = results.filter((r) => r.status === "fail").length;
  const notEvaluatedCount = results.filter((r) => r.status === "not-evaluated").length;

  let verdict: DeviceVerdict;
  if (failedCount > 0) {
    verdict = "off-label";
  } else if (notEvaluatedCount === results.length) {
    verdict = "insufficient-data";
  } else {
    verdict = "within-ifu";
  }

  return { device, verdict, criteria: results, failedCount, notEvaluatedCount };
}

export function matchDevices(devices: Device[], anatomy: PatientAnatomy): DeviceMatchResult[] {
  return devices
    .map((d) => evaluateDevice(d, anatomy))
    .sort((a, b) => {
      const order: Record<DeviceVerdict, number> = {
        "within-ifu": 0,
        "insufficient-data": 1,
        "off-label": 2,
      };
      if (order[a.verdict] !== order[b.verdict]) return order[a.verdict] - order[b.verdict];
      return a.failedCount - b.failedCount;
    });
}
