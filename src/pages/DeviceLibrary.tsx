import { devices } from '../data/devices';
import type { Device, MeasurementRange, MinLength } from '../types/device';

function fmtRange(r?: MeasurementRange) {
  if (!r) return undefined;
  if (r.minMm !== undefined && r.maxMm !== undefined) return `${r.minMm}–${r.maxMm}mm`;
  if (r.minMm !== undefined) return `≥${r.minMm}mm`;
  if (r.maxMm !== undefined) return `≤${r.maxMm}mm`;
  return undefined;
}

function fmtMin(l?: MinLength) {
  return l ? `≥${l.minMm}mm` : undefined;
}

function Fact({ label, value }: { label: string; value: string | undefined }) {
  if (!value) return null;
  return (
    <div className="flex justify-between gap-4 border-b border-slate-100 py-1 text-sm last:border-0 dark:border-slate-800">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800 dark:text-slate-200">{value}</span>
    </div>
  );
}

function DeviceCard({ device }: { device: Device }) {
  const c = device.ifuCriteria;
  return (
    <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">
            {device.brandName}
            {device.modelLine ? ` — ${device.modelLine}` : ''}
          </h3>
          <p className="text-sm text-slate-500">{device.manufacturer}</p>
        </div>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
            device.ifuSource.verified
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
              : 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300'
          }`}
        >
          {device.ifuSource.verified ? 'Verified IFU source' : 'Unverified placeholder'}
        </span>
      </div>

      {device.components && device.components.length > 0 && (
        <div className="mt-3">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Components</h4>
          {device.components.map((comp) => (
            <Fact
              key={comp.name}
              label={comp.name}
              value={[fmtRange(comp.diameterRange), comp.lengthOptionsMm ? `lengths: ${comp.lengthOptionsMm.join('/')}mm` : undefined]
                .filter(Boolean)
                .join(' · ')}
            />
          ))}
        </div>
      )}

      {c.proximalNeck && (
        <div className="mt-3">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Proximal neck</h4>
          <Fact label="Diameter" value={fmtRange(c.proximalNeck.diameter)} />
          <Fact label="Length" value={fmtMin(c.proximalNeck.length)} />
          <Fact
            label="Infrarenal angulation"
            value={c.proximalNeck.infrarenalAngulation ? `≤${c.proximalNeck.infrarenalAngulation.maxDegrees}°` : undefined}
          />
          <Fact
            label="Suprarenal angulation"
            value={c.proximalNeck.suprarenalAngulation ? `≤${c.proximalNeck.suprarenalAngulation.maxDegrees}°` : undefined}
          />
          <Fact label="Allowed shapes" value={c.proximalNeck.allowedShapes?.join(', ')} />
          <Fact
            label="Thrombus/calcification"
            value={c.proximalNeck.maxThrombusCalcificationPercent !== undefined ? `≤${c.proximalNeck.maxThrombusCalcificationPercent}%` : undefined}
          />
        </div>
      )}

      {c.distalFixation && (
        <div className="mt-3">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Distal fixation (iliac)</h4>
          <Fact label="Common iliac diameter" value={fmtRange(c.distalFixation.commonIliacDiameter)} />
          <Fact label="Common iliac length" value={fmtMin(c.distalFixation.commonIliacLength)} />
        </div>
      )}

      {c.thoracic && (
        <div className="mt-3">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Thoracic landing zones</h4>
          <Fact label="Proximal landing zone diameter" value={fmtRange(c.thoracic.proximalLandingZoneDiameter)} />
          <Fact label="Distal landing zone diameter" value={fmtRange(c.thoracic.distalLandingZoneDiameter)} />
          <Fact label="Landing zone length" value={fmtMin(c.thoracic.landingZoneLength)} />
        </div>
      )}

      {c.accessVessel && (
        <div className="mt-3">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Access vessel</h4>
          <Fact
            label="Min diameter (main body side)"
            value={c.accessVessel.minDiameterMainBodyMm !== undefined ? `≥${c.accessVessel.minDiameterMainBodyMm}mm` : undefined}
          />
          <Fact
            label="Min diameter (contralateral side)"
            value={c.accessVessel.minDiameterContralateralLimbMm !== undefined ? `≥${c.accessVessel.minDiameterContralateralLimbMm}mm` : undefined}
          />
          <Fact
            label="Tolerates severe tortuosity"
            value={c.accessVessel.toleratesSevereTortuosity !== undefined ? (c.accessVessel.toleratesSevereTortuosity ? 'Yes' : 'No') : undefined}
          />
          <Fact
            label="Tolerates severe calcification"
            value={c.accessVessel.toleratesSevereCalcification !== undefined ? (c.accessVessel.toleratesSevereCalcification ? 'Yes' : 'No') : undefined}
          />
        </div>
      )}

      {c.aneurysmMorphology?.maxAneurysmDiameterMm !== undefined && (
        <div className="mt-3">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Aneurysm morphology</h4>
          <Fact label="Max aneurysm diameter" value={`≤${c.aneurysmMorphology.maxAneurysmDiameterMm}mm`} />
        </div>
      )}

      {c.contraindications && c.contraindications.length > 0 && (
        <div className="mt-3">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Contraindications</h4>
          <ul className="list-inside list-disc text-sm text-slate-600 dark:text-slate-400">
            {c.contraindications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-3 border-t border-slate-100 pt-2 text-xs text-slate-500 dark:border-slate-800">
        Source: {device.ifuSource.sourceDescription}
      </p>
    </div>
  );
}

export function DeviceLibrary() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Device library</h2>
      <p className="text-sm text-slate-500">
        Full reference view of every device in the dataset, including its IFU criteria and data-source status. This
        list currently contains only placeholder devices — see the banner above.
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {devices.map((d) => (
          <DeviceCard key={d.id} device={d} />
        ))}
      </div>
    </div>
  );
}
