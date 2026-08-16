import type { PatientMeasurements } from "../types";
import { BLANK_PATIENT } from "../types";

interface Props {
  value: PatientMeasurements;
  onChange: (value: PatientMeasurements) => void;
}

function NumberField({
  label,
  value,
  onChange,
  unit,
  step = 1,
}: {
  label: string;
  value: number | null;
  onChange: (v: number | null) => void;
  unit: string;
  step?: number;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <div className="field-input-row">
        <input
          type="number"
          step={step}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
          placeholder="—"
        />
        <span className="field-unit">{unit}</span>
      </div>
    </label>
  );
}

export function PatientForm({ value, onChange }: Props) {
  const set = <K extends keyof PatientMeasurements>(key: K, v: PatientMeasurements[K]) =>
    onChange({ ...value, [key]: v });

  return (
    <form className="patient-form" onSubmit={(e) => e.preventDefault()}>
      <section className="form-section">
        <h3>Proximal aortic neck</h3>
        <div className="field-grid">
          <NumberField
            label="Neck diameter"
            value={value.neckDiameterMm}
            onChange={(v) => set("neckDiameterMm", v)}
            unit="mm"
            step={0.5}
          />
          <NumberField
            label="Neck length"
            value={value.neckLengthMm}
            onChange={(v) => set("neckLengthMm", v)}
            unit="mm"
            step={1}
          />
          <NumberField
            label="Infrarenal angulation"
            value={value.infrarenalAngleDeg}
            onChange={(v) => set("infrarenalAngleDeg", v)}
            unit="°"
            step={1}
          />
          <NumberField
            label="Suprarenal angulation"
            value={value.suprarenalAngleDeg}
            onChange={(v) => set("suprarenalAngleDeg", v)}
            unit="°"
            step={1}
          />
          <label className="field">
            <span className="field-label">Neck shape</span>
            <select
              value={value.neckShape}
              onChange={(e) => set("neckShape", e.target.value as PatientMeasurements["neckShape"])}
            >
              <option value="unknown">Unknown / not assessed</option>
              <option value="straight">Straight (cylindrical)</option>
              <option value="tapered">Tapered</option>
              <option value="reverseTaper">Reverse taper</option>
            </select>
          </label>
          <label className="field">
            <span className="field-label">Neck calcification / thrombus</span>
            <select
              value={value.neckCalcificationThrombus}
              onChange={(e) =>
                set("neckCalcificationThrombus", e.target.value as PatientMeasurements["neckCalcificationThrombus"])
              }
            >
              <option value="none">None</option>
              <option value="mild">Mild (&lt;25% circumference)</option>
              <option value="moderate">Moderate (25–50% circumference)</option>
              <option value="severe">Severe (&gt;50% circumference)</option>
            </select>
          </label>
        </div>
      </section>

      <section className="form-section">
        <h3>Iliac fixation / seal zone</h3>
        <div className="field-grid two-col">
          <NumberField
            label="Right iliac seal diameter"
            value={value.rightIliacSealDiameterMm}
            onChange={(v) => set("rightIliacSealDiameterMm", v)}
            unit="mm"
            step={0.5}
          />
          <NumberField
            label="Left iliac seal diameter"
            value={value.leftIliacSealDiameterMm}
            onChange={(v) => set("leftIliacSealDiameterMm", v)}
            unit="mm"
            step={0.5}
          />
          <NumberField
            label="Right iliac seal length"
            value={value.rightIliacSealLengthMm}
            onChange={(v) => set("rightIliacSealLengthMm", v)}
            unit="mm"
            step={1}
          />
          <NumberField
            label="Left iliac seal length"
            value={value.leftIliacSealLengthMm}
            onChange={(v) => set("leftIliacSealLengthMm", v)}
            unit="mm"
            step={1}
          />
        </div>
      </section>

      <section className="form-section">
        <h3>Access vessels</h3>
        <div className="field-grid two-col">
          <NumberField
            label="Right access vessel min diameter"
            value={value.rightAccessVesselMinDiameterMm}
            onChange={(v) => set("rightAccessVesselMinDiameterMm", v)}
            unit="mm"
            step={0.5}
          />
          <NumberField
            label="Left access vessel min diameter"
            value={value.leftAccessVesselMinDiameterMm}
            onChange={(v) => set("leftAccessVesselMinDiameterMm", v)}
            unit="mm"
            step={0.5}
          />
        </div>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={value.accessVesselSevereCalcification}
            onChange={(e) => set("accessVesselSevereCalcification", e.target.checked)}
          />
          Severe access vessel calcification
        </label>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={value.percutaneousAccessDesired}
            onChange={(e) => set("percutaneousAccessDesired", e.target.checked)}
          />
          Percutaneous access desired
        </label>
      </section>

      <section className="form-section">
        <h3>General</h3>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={value.severeAorticIliacTortuosity}
            onChange={(e) => set("severeAorticIliacTortuosity", e.target.checked)}
          />
          Severe aorto-iliac tortuosity
        </label>
      </section>

      <button type="button" className="reset-button" onClick={() => onChange(BLANK_PATIENT)}>
        Clear all fields
      </button>
    </form>
  );
}
