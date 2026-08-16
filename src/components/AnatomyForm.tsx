"use client";

import type { PatientAnatomy } from "@/lib/types";

interface Props {
  value: PatientAnatomy;
  onChange: (next: PatientAnatomy) => void;
}

function NumberField({
  label,
  value,
  onChange,
  unit,
  step = "0.1",
}: {
  label: string;
  value: number | undefined;
  onChange: (v: number | undefined) => void;
  unit: string;
  step?: string;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-neutral-700 dark:text-neutral-300">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="number"
          step={step}
          className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={value ?? ""}
          onChange={(e) =>
            onChange(e.target.value === "" ? undefined : Number(e.target.value))
          }
        />
        <span className="w-8 shrink-0 text-neutral-500 text-xs">{unit}</span>
      </div>
    </label>
  );
}

function BoolField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean | undefined;
  onChange: (v: boolean | undefined) => void;
}) {
  return (
    <label className="flex items-start gap-2 text-sm py-1">
      <input
        type="checkbox"
        className="mt-0.5"
        checked={value ?? false}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="text-neutral-700 dark:text-neutral-300">{label}</span>
    </label>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-4">
      <legend className="px-1 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
        {title}
      </legend>
      <div className="grid grid-cols-2 gap-3 mt-2">{children}</div>
    </fieldset>
  );
}

export function AnatomyForm({ value, onChange }: Props) {
  const set = <K extends keyof PatientAnatomy>(key: K, v: PatientAnatomy[K]) =>
    onChange({ ...value, [key]: v });

  return (
    <div className="flex flex-col gap-4">
      <Section title="Proximal aortic neck">
        <NumberField
          label="Neck diameter"
          unit="mm"
          value={value.neckDiameter}
          onChange={(v) => set("neckDiameter", v)}
        />
        <NumberField
          label="Neck length"
          unit="mm"
          value={value.neckLength}
          onChange={(v) => set("neckLength", v)}
        />
        <NumberField
          label="Infrarenal angulation"
          unit="deg"
          step="1"
          value={value.infrarenalAngulation}
          onChange={(v) => set("infrarenalAngulation", v)}
        />
        <NumberField
          label="Suprarenal angulation"
          unit="deg"
          step="1"
          value={value.suprarenalAngulation}
          onChange={(v) => set("suprarenalAngulation", v)}
        />
        <div className="col-span-2">
          <BoolField
            label="Severe neck conicality / reverse taper"
            value={value.severeNeckConicality}
            onChange={(v) => set("severeNeckConicality", v)}
          />
          <BoolField
            label="Significant circumferential thrombus/calcification at seal zone"
            value={value.significantSealZoneThrombusCalcification}
            onChange={(v) => set("significantSealZoneThrombusCalcification", v)}
          />
        </div>
      </Section>

      <Section title="Distal iliac fixation">
        <NumberField
          label="Left common iliac diameter"
          unit="mm"
          value={value.leftIliacDiameter}
          onChange={(v) => set("leftIliacDiameter", v)}
        />
        <NumberField
          label="Right common iliac diameter"
          unit="mm"
          value={value.rightIliacDiameter}
          onChange={(v) => set("rightIliacDiameter", v)}
        />
        <NumberField
          label="Left iliac seal length"
          unit="mm"
          value={value.leftIliacSealLength}
          onChange={(v) => set("leftIliacSealLength", v)}
        />
        <NumberField
          label="Right iliac seal length"
          unit="mm"
          value={value.rightIliacSealLength}
          onChange={(v) => set("rightIliacSealLength", v)}
        />
      </Section>

      <Section title="Access vessels">
        <NumberField
          label="Left access vessel diameter"
          unit="mm"
          value={value.leftAccessVesselDiameter}
          onChange={(v) => set("leftAccessVesselDiameter", v)}
        />
        <NumberField
          label="Right access vessel diameter"
          unit="mm"
          value={value.rightAccessVesselDiameter}
          onChange={(v) => set("rightAccessVesselDiameter", v)}
        />
        <div className="col-span-2">
          <BoolField
            label="Severe iliac/access-vessel tortuosity or calcification"
            value={value.severeIliacTortuosityOrCalcification}
            onChange={(v) => set("severeIliacTortuosityOrCalcification", v)}
          />
        </div>
      </Section>

      <button
        type="button"
        className="text-xs text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 self-start underline"
        onClick={() => onChange({})}
      >
        Clear all fields
      </button>
    </div>
  );
}
