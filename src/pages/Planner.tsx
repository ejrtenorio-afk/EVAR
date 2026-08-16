import { useMemo, useState } from 'react';
import { PatientForm } from '../components/PatientForm';
import { ResultsList } from '../components/ResultsList';
import { DataVerificationNote } from '../components/Disclaimer';
import { devices } from '../data/devices';
import { matchAllDevices } from '../lib/matching';
import { emptyPatientAnatomy, type PatientAnatomy } from '../types/patient';

export function Planner() {
  const [patient, setPatient] = useState<PatientAnatomy>(emptyPatientAnatomy);

  const results = useMemo(() => matchAllDevices(devices, patient), [patient]);

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-2">
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Patient anatomy</h2>
        <p className="text-sm text-slate-500">
          Measurements stay in your browser only — nothing is sent to a server or stored anywhere.
        </p>
        <PatientForm patient={patient} onChange={setPatient} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Device suitability</h2>
        <DataVerificationNote />
        <ResultsList results={results} />
      </section>
    </div>
  );
}
