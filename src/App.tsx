import { useMemo, useState } from "react";
import { PatientForm } from "./components/PatientForm";
import { DeviceResults } from "./components/DeviceResults";
import { DEVICES, DISCONTINUED_DEVICES } from "./data/devices";
import { BLANK_PATIENT, type PatientMeasurements } from "./types";
import { evaluateAllDevices } from "./lib/evaluate";
import "./App.css";

function App() {
  const [patient, setPatient] = useState<PatientMeasurements>(BLANK_PATIENT);

  const evaluations = useMemo(() => evaluateAllDevices(DEVICES, patient), [patient]);
  const enteredFieldCount = useMemo(
    () => Object.values(patient).filter((v) => v !== null && v !== false && v !== "unknown").length,
    [patient]
  );

  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="eyebrow">Anatomic sizing worksheet</span>
        <h1>EVAR Device Planner</h1>
        <p className="subtitle">
          Compare patient aortoiliac anatomy against FDA-cleared IFU criteria for standard infrarenal endovascular
          aneurysm repair (EVAR) devices marketed in the United States.
        </p>
      </header>

      <div className="disclaimer" role="note">
        <span className="disclaimer-icon" aria-hidden>⚠</span>
        <span>
          <strong>Not a substitute for clinical judgment.</strong> This tool is an educational/planning aid only.
          Device eligibility must be confirmed against the manufacturer's current Instructions for Use, CT-based
          3D center-lumen-line measurements, and the treating physician's judgment. Verify all figures against the
          current IFU before use in patient care.
        </span>
      </div>

      <main className="app-main">
        <section className="panel patient-panel">
          <div className="panel-heading">
            <h2>Patient anatomy</h2>
            <span className="panel-count">{enteredFieldCount} entered</span>
          </div>
          <p className="panel-hint">Enter measurements from center-lumen-line CTA reconstruction where possible.</p>
          <PatientForm value={patient} onChange={setPatient} />
        </section>

        <section className="panel results-panel">
          <div className="panel-heading">
            <h2>Device eligibility</h2>
            <span className="panel-count">
              {evaluations.filter((e) => e.overallStatus === "eligible").length} / {evaluations.length} eligible
            </span>
          </div>
          <p className="panel-hint">Devices are ranked eligible first, then by how many criteria remain unmet.</p>
          <DeviceResults evaluations={evaluations} />
        </section>
      </main>

      <footer className="app-footer">
        <p>
          Device criteria are compiled from manufacturer IFU documents and FDA summary safety/effectiveness data via
          automated research, and have not been independently verified against every primary source. Always confirm
          against the current, device-specific IFU revision before clinical use.
        </p>
        <details className="discontinued-list">
          <summary>Devices considered but excluded as no longer commercially available in the US ({DISCONTINUED_DEVICES.length})</summary>
          <ul>
            {DISCONTINUED_DEVICES.map((d) => (
              <li key={d.name}>
                <strong>{d.name}:</strong> {d.note}
              </li>
            ))}
          </ul>
        </details>
      </footer>
    </div>
  );
}

export default App;
