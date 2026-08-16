import type { DeviceEvaluation, CriterionStatus } from "../types";

const STATUS_LABEL: Record<DeviceEvaluation["overallStatus"], string> = {
  eligible: "Anatomy within IFU criteria",
  insufficientData: "Incomplete data",
  ineligible: "Outside IFU criteria",
};

const STATUS_CLASS: Record<DeviceEvaluation["overallStatus"], string> = {
  eligible: "status-eligible",
  insufficientData: "status-unknown",
  ineligible: "status-ineligible",
};

const CRITERION_ICON: Record<CriterionStatus, string> = {
  pass: "✓",
  fail: "✕",
  borderline: "!",
  unknown: "?",
};

export function DeviceResults({ evaluations }: { evaluations: DeviceEvaluation[] }) {
  if (evaluations.length === 0) {
    return <p className="empty-state">No devices loaded.</p>;
  }

  return (
    <div className="device-results">
      {evaluations.map((ev) => (
        <details key={ev.device.id} className={`device-card ${STATUS_CLASS[ev.overallStatus]}`} open>
          <summary>
            <div className="device-card-summary">
              <span className="device-name">{ev.device.deviceName}</span>
              <span className="device-manufacturer">{ev.device.manufacturer}</span>
              <span className={`status-pill ${STATUS_CLASS[ev.overallStatus]}`}>
                {STATUS_LABEL[ev.overallStatus]}
              </span>
            </div>
          </summary>

          {ev.device.safetyAlert && <p className="safety-alert">🛑 {ev.device.safetyAlert}</p>}

          {ev.device.dataConfidenceNote && (
            <p className="confidence-note">⚠ {ev.device.dataConfidenceNote}</p>
          )}

          <ul className="criteria-list">
            {ev.criteria.map((c) => (
              <li key={c.key} className={`criterion criterion-${c.status}`}>
                <span className="criterion-icon" aria-hidden>
                  {CRITERION_ICON[c.status]}
                </span>
                <span className="criterion-label">{c.label}</span>
                <span className="criterion-detail">{c.detail}</span>
              </li>
            ))}
          </ul>

          {ev.device.otherCriteria.length > 0 && (
            <div className="other-criteria">
              <h4>Additional IFU considerations</h4>
              <ul>
                {ev.device.otherCriteria.map((oc, i) => (
                  <li key={i}>{oc}</li>
                ))}
              </ul>
            </div>
          )}

          {ev.device.sources.length > 0 && (
            <div className="sources">
              <h4>Source</h4>
              <ul>
                {ev.device.sources.map((s, i) => (
                  <li key={i}>
                    <a href={s.url} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </details>
      ))}
    </div>
  );
}
