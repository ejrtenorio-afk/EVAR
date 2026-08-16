import type {
  CalcificationThrombusLevel,
  CriterionResult,
  Device,
  DeviceEvaluation,
  PatientMeasurements,
} from "../types";

const THROMBUS_RANK: Record<CalcificationThrombusLevel, number> = {
  none: 0,
  mild: 1,
  moderate: 2,
  severe: 3,
};

function numericRangeResult(
  key: string,
  label: string,
  value: number | null,
  min: number | null,
  max: number | null,
  unit: string
): CriterionResult {
  if (value === null) {
    return { key, label, status: "unknown", detail: "Not entered" };
  }
  const lowOk = min === null || value >= min;
  const highOk = max === null || value <= max;
  const rangeText = `${min ?? "–"}–${max ?? "–"} ${unit}`;
  if (lowOk && highOk) {
    return { key, label, status: "pass", detail: `${value} ${unit} within IFU range ${rangeText}` };
  }
  return {
    key,
    label,
    status: "fail",
    detail: `${value} ${unit} outside IFU range ${rangeText}`,
  };
}

function resolveAngleLimits(
  c: Device["criteria"],
  neckLengthMm: number | null
): { infrarenalAngleMaxDeg: number | null; suprarenalAngleMaxDeg: number | null; tierNote: string | null } {
  const tiers = c.neckLengthAngleTiers;
  if (!tiers || tiers.length === 0) {
    return { infrarenalAngleMaxDeg: c.infrarenalAngleMaxDeg, suprarenalAngleMaxDeg: c.suprarenalAngleMaxDeg, tierNote: null };
  }
  if (neckLengthMm === null) {
    return { infrarenalAngleMaxDeg: null, suprarenalAngleMaxDeg: null, tierNote: "Neck length required to determine the applicable IFU angulation tier" };
  }
  const sorted = [...tiers].sort((a, b) => a.minNeckLengthMm - b.minNeckLengthMm);
  const applicable = [...sorted].reverse().find((t) => neckLengthMm >= t.minNeckLengthMm);
  if (!applicable) {
    const smallest = sorted[0];
    return {
      infrarenalAngleMaxDeg: smallest.infrarenalAngleMaxDeg,
      suprarenalAngleMaxDeg: smallest.suprarenalAngleMaxDeg,
      tierNote: `Neck length is below the shortest IFU angulation tier (${smallest.minNeckLengthMm} mm); showing the most conservative tier`,
    };
  }
  return {
    infrarenalAngleMaxDeg: applicable.infrarenalAngleMaxDeg,
    suprarenalAngleMaxDeg: applicable.suprarenalAngleMaxDeg,
    tierNote: `IFU tier applied for neck length ≥ ${applicable.minNeckLengthMm} mm`,
  };
}

function maxOnlyResult(
  key: string,
  label: string,
  value: number | null,
  max: number | null,
  unit: string
): CriterionResult {
  if (max === null) {
    return { key, label, status: "unknown", detail: "Not specified by device IFU" };
  }
  if (value === null) {
    return { key, label, status: "unknown", detail: "Not entered" };
  }
  if (value <= max) {
    return { key, label, status: "pass", detail: `${value} ${unit} ≤ IFU max ${max} ${unit}` };
  }
  return { key, label, status: "fail", detail: `${value} ${unit} exceeds IFU max ${max} ${unit}` };
}

export function evaluateDevice(device: Device, p: PatientMeasurements): DeviceEvaluation {
  const c = device.criteria;
  const results: CriterionResult[] = [];

  results.push(
    numericRangeResult(
      "neckDiameter",
      "Proximal neck diameter",
      p.neckDiameterMm,
      c.neckDiameterMinMm,
      c.neckDiameterMaxMm,
      "mm"
    )
  );

  if (p.neckLengthMm === null) {
    results.push({ key: "neckLength", label: "Proximal neck length", status: "unknown", detail: "Not entered" });
  } else if (p.neckLengthMm >= c.neckLengthMinMm) {
    results.push({
      key: "neckLength",
      label: "Proximal neck length",
      status: "pass",
      detail: `${p.neckLengthMm} mm ≥ IFU minimum ${c.neckLengthMinMm} mm`,
    });
  } else {
    results.push({
      key: "neckLength",
      label: "Proximal neck length",
      status: "fail",
      detail: `${p.neckLengthMm} mm < IFU minimum ${c.neckLengthMinMm} mm`,
    });
  }

  const angleLimits = resolveAngleLimits(c, p.neckLengthMm);
  const infrarenalResult = maxOnlyResult(
    "infrarenalAngle",
    "Infrarenal neck angulation",
    p.infrarenalAngleDeg,
    angleLimits.infrarenalAngleMaxDeg,
    "°"
  );
  const suprarenalResult = maxOnlyResult(
    "suprarenalAngle",
    "Suprarenal angulation",
    p.suprarenalAngleDeg,
    angleLimits.suprarenalAngleMaxDeg,
    "°"
  );
  if (angleLimits.tierNote) {
    infrarenalResult.detail += ` (${angleLimits.tierNote})`;
    suprarenalResult.detail += ` (${angleLimits.tierNote})`;
  }
  results.push(infrarenalResult);
  results.push(suprarenalResult);

  if (c.neckCalcificationThrombusMax === null) {
    results.push({
      key: "neckCalcThrombus",
      label: "Neck calcification / thrombus",
      status: "unknown",
      detail: "Not specified by device IFU",
    });
  } else {
    const patientRank = THROMBUS_RANK[p.neckCalcificationThrombus];
    const maxRank = THROMBUS_RANK[c.neckCalcificationThrombusMax];
    results.push({
      key: "neckCalcThrombus",
      label: "Neck calcification / thrombus",
      status: patientRank <= maxRank ? "pass" : "fail",
      detail: `Patient: ${p.neckCalcificationThrombus}, IFU max: ${c.neckCalcificationThrombusMax}`,
    });
  }

  for (const side of ["right", "left"] as const) {
    const sealDiameter = side === "right" ? p.rightIliacSealDiameterMm : p.leftIliacSealDiameterMm;
    const sealLength = side === "right" ? p.rightIliacSealLengthMm : p.leftIliacSealLengthMm;
    const accessDiameter =
      side === "right" ? p.rightAccessVesselMinDiameterMm : p.leftAccessVesselMinDiameterMm;
    const sideLabel = side === "right" ? "Right" : "Left";

    results.push(
      numericRangeResult(
        `${side}IliacSealDiameter`,
        `${sideLabel} iliac seal diameter`,
        sealDiameter,
        c.iliacSealDiameterMinMm,
        c.iliacSealDiameterMaxMm,
        "mm"
      )
    );

    if (sealLength === null) {
      results.push({
        key: `${side}IliacSealLength`,
        label: `${sideLabel} iliac seal length`,
        status: "unknown",
        detail: "Not entered",
      });
    } else if (sealLength >= c.iliacSealLengthMinMm) {
      results.push({
        key: `${side}IliacSealLength`,
        label: `${sideLabel} iliac seal length`,
        status: "pass",
        detail: `${sealLength} mm ≥ IFU minimum ${c.iliacSealLengthMinMm} mm`,
      });
    } else {
      results.push({
        key: `${side}IliacSealLength`,
        label: `${sideLabel} iliac seal length`,
        status: "fail",
        detail: `${sealLength} mm < IFU minimum ${c.iliacSealLengthMinMm} mm`,
      });
    }

    if (c.accessVesselMinDiameterMm === null) {
      results.push({
        key: `${side}AccessVessel`,
        label: `${sideLabel} access vessel diameter`,
        status: "unknown",
        detail: c.accessVesselMinDiameterNotes ?? "Not specified by device IFU",
      });
    } else if (accessDiameter === null) {
      results.push({
        key: `${side}AccessVessel`,
        label: `${sideLabel} access vessel diameter`,
        status: "unknown",
        detail: "Not entered",
      });
    } else if (accessDiameter >= c.accessVesselMinDiameterMm) {
      results.push({
        key: `${side}AccessVessel`,
        label: `${sideLabel} access vessel diameter`,
        status: "pass",
        detail: `${accessDiameter} mm ≥ IFU minimum ${c.accessVesselMinDiameterMm} mm${
          c.accessVesselMinDiameterNotes ? ` (${c.accessVesselMinDiameterNotes})` : ""
        }`,
      });
    } else {
      results.push({
        key: `${side}AccessVessel`,
        label: `${sideLabel} access vessel diameter`,
        status: "fail",
        detail: `${accessDiameter} mm < IFU minimum ${c.accessVesselMinDiameterMm} mm${
          c.accessVesselMinDiameterNotes ? ` (${c.accessVesselMinDiameterNotes})` : ""
        }`,
      });
    }
  }

  if (p.accessVesselSevereCalcification) {
    results.push({
      key: "accessCalcification",
      label: "Access vessel calcification",
      status: "borderline",
      detail: "Severe access vessel calcification reported — review IFU access vessel exclusions and consider alternate access.",
    });
  }

  if (p.severeAorticIliacTortuosity) {
    results.push({
      key: "tortuosity",
      label: "Aorto-iliac tortuosity",
      status: "borderline",
      detail: c.tortuosityNotes
        ? `Severe tortuosity reported. Device IFU notes: ${c.tortuosityNotes}`
        : "Severe tortuosity reported. Device IFU does not give a specific numeric tortuosity limit — use clinical judgment.",
    });
  }

  if (p.percutaneousAccessDesired) {
    let status: CriterionResult["status"];
    let detail: string;
    if (c.percutaneousAccessCleared === true) {
      status = "pass";
      detail = "Percutaneous (pre-close) access is cleared per IFU/device labeling.";
    } else if (c.percutaneousAccessCleared === false) {
      status = "borderline";
      detail = "Percutaneous access does not appear to be cleared for this device — verify current IFU.";
    } else {
      status = "unknown";
      detail = "Percutaneous access clearance could not be confirmed during research — verify current IFU.";
    }
    results.push({ key: "percutaneousAccess", label: "Percutaneous access", status, detail });
  }

  const failCount = results.filter((r) => r.status === "fail").length;
  const unknownCount = results.filter((r) => r.status === "unknown").length;

  let overallStatus: DeviceEvaluation["overallStatus"];
  if (failCount > 0) {
    overallStatus = "ineligible";
  } else if (unknownCount > 0) {
    overallStatus = "insufficientData";
  } else {
    overallStatus = "eligible";
  }

  return { device, overallStatus, criteria: results, failCount, unknownCount };
}

export function evaluateAllDevices(devices: Device[], p: PatientMeasurements): DeviceEvaluation[] {
  const evaluations = devices.map((d) => evaluateDevice(d, p));
  const statusRank = { eligible: 0, insufficientData: 1, ineligible: 2 } as const;
  return evaluations.sort((a, b) => {
    const rankDiff = statusRank[a.overallStatus] - statusRank[b.overallStatus];
    if (rankDiff !== 0) return rankDiff;
    return a.failCount - b.failCount || a.unknownCount - b.unknownCount;
  });
}
