import type { ChangeEvent } from 'react';
import type { DeviceCategory } from '../types/device';
import type { PatientAnatomy } from '../types/patient';

interface Props {
  patient: PatientAnatomy;
  onChange: (patient: PatientAnatomy) => void;
}

const CATEGORY_LABELS: Record<DeviceCategory, string> = {
  'infrarenal-evar': 'Infrarenal EVAR (abdominal)',
  tevar: 'TEVAR (thoracic)',
  'fenestrated-branched': 'Fenestrated / branched (complex)',
  'iliac-branch': 'Iliac branch device',
};

function NumberField({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: number | undefined;
  onChange: (v: number | undefined) => void;
  suffix?: string;
}) {
  const handle = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    onChange(raw === '' ? undefined : Number(raw));
  };
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-slate-600 dark:text-slate-400">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={value ?? ''}
          onChange={handle}
          className="w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        {suffix && <span className="shrink-0 text-slate-500">{suffix}</span>}
      </div>
    </label>
  );
}

function CheckField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean | undefined;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
      <input
        type="checkbox"
        checked={checked ?? false}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
      />
      {label}
    </label>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
      <legend className="px-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{title}</legend>
      <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function PatientForm({ patient, onChange }: Props) {
  const set = <K extends keyof PatientAnatomy>(key: K, value: PatientAnatomy[K]) =>
    onChange({ ...patient, [key]: value });

  return (
    <div className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm">
        <span className="text-slate-600 dark:text-slate-400">Procedure category</span>
        <select
          value={patient.category}
          onChange={(e) => set('category', e.target.value as DeviceCategory)}
          className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      {patient.category !== 'tevar' && (
        <Section title="Proximal aortic neck">
          <NumberField
            label="Neck diameter"
            suffix="mm"
            value={patient.proximalNeck.diameterMm}
            onChange={(v) => set('proximalNeck', { ...patient.proximalNeck, diameterMm: v })}
          />
          <NumberField
            label="Neck length"
            suffix="mm"
            value={patient.proximalNeck.lengthMm}
            onChange={(v) => set('proximalNeck', { ...patient.proximalNeck, lengthMm: v })}
          />
          <NumberField
            label="Infrarenal angulation"
            suffix="°"
            value={patient.proximalNeck.infrarenalAngulationDeg}
            onChange={(v) => set('proximalNeck', { ...patient.proximalNeck, infrarenalAngulationDeg: v })}
          />
          <NumberField
            label="Suprarenal angulation"
            suffix="°"
            value={patient.proximalNeck.suprarenalAngulationDeg}
            onChange={(v) => set('proximalNeck', { ...patient.proximalNeck, suprarenalAngulationDeg: v })}
          />
          <NumberField
            label="Neck thrombus / calcification"
            suffix="% circumference"
            value={patient.proximalNeck.thrombusCalcificationPercent}
            onChange={(v) => set('proximalNeck', { ...patient.proximalNeck, thrombusCalcificationPercent: v })}
          />
        </Section>
      )}

      {patient.category === 'tevar' && (
        <Section title="Thoracic landing zones">
          <NumberField
            label="Proximal landing zone diameter"
            suffix="mm"
            value={patient.thoracic.proximalLandingZoneDiameterMm}
            onChange={(v) => set('thoracic', { ...patient.thoracic, proximalLandingZoneDiameterMm: v })}
          />
          <NumberField
            label="Distal landing zone diameter"
            suffix="mm"
            value={patient.thoracic.distalLandingZoneDiameterMm}
            onChange={(v) => set('thoracic', { ...patient.thoracic, distalLandingZoneDiameterMm: v })}
          />
          <NumberField
            label="Landing zone length"
            suffix="mm"
            value={patient.thoracic.landingZoneLengthMm}
            onChange={(v) => set('thoracic', { ...patient.thoracic, landingZoneLengthMm: v })}
          />
        </Section>
      )}

      {patient.category !== 'tevar' && (
        <Section title="Distal fixation (iliac)">
          <NumberField
            label="Right common iliac diameter"
            suffix="mm"
            value={patient.distalFixation.rightCommonIliacDiameterMm}
            onChange={(v) => set('distalFixation', { ...patient.distalFixation, rightCommonIliacDiameterMm: v })}
          />
          <NumberField
            label="Left common iliac diameter"
            suffix="mm"
            value={patient.distalFixation.leftCommonIliacDiameterMm}
            onChange={(v) => set('distalFixation', { ...patient.distalFixation, leftCommonIliacDiameterMm: v })}
          />
          <NumberField
            label="Common iliac fixation length"
            suffix="mm"
            value={patient.distalFixation.commonIliacLengthMm}
            onChange={(v) => set('distalFixation', { ...patient.distalFixation, commonIliacLengthMm: v })}
          />
        </Section>
      )}

      <Section title="Access vessels">
        <NumberField
          label="Right access vessel diameter"
          suffix="mm"
          value={patient.accessVessel.rightAccessDiameterMm}
          onChange={(v) => set('accessVessel', { ...patient.accessVessel, rightAccessDiameterMm: v })}
        />
        <NumberField
          label="Left access vessel diameter"
          suffix="mm"
          value={patient.accessVessel.leftAccessDiameterMm}
          onChange={(v) => set('accessVessel', { ...patient.accessVessel, leftAccessDiameterMm: v })}
        />
        <CheckField
          label="Severe tortuosity"
          checked={patient.accessVessel.severeTortuosity}
          onChange={(v) => set('accessVessel', { ...patient.accessVessel, severeTortuosity: v })}
        />
        <CheckField
          label="Severe calcification"
          checked={patient.accessVessel.severeCalcification}
          onChange={(v) => set('accessVessel', { ...patient.accessVessel, severeCalcification: v })}
        />
      </Section>

      {patient.category !== 'tevar' && (
        <Section title="Aneurysm morphology">
          <NumberField
            label="Maximum aneurysm diameter"
            suffix="mm"
            value={patient.aneurysm.maxDiameterMm}
            onChange={(v) => set('aneurysm', { ...patient.aneurysm, maxDiameterMm: v })}
          />
        </Section>
      )}
    </div>
  );
}
