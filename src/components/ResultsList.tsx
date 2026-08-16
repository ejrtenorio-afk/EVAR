import { useState } from 'react';
import type { CriterionResult, DeviceMatchResult, OverallStatus } from '../lib/matching';

const STATUS_STYLES: Record<OverallStatus, { label: string; classes: string }> = {
  'within-ifu': {
    label: 'Within IFU criteria',
    classes: 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800',
  },
  incomplete: {
    label: 'Incomplete — missing measurements',
    classes: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  },
  'outside-ifu': {
    label: 'Outside IFU criteria',
    classes: 'bg-rose-50 text-rose-800 border-rose-300 dark:bg-rose-950 dark:text-rose-300 dark:border-rose-800',
  },
};

const CRITERION_DOT: Record<CriterionResult['status'], string> = {
  pass: 'bg-emerald-500',
  fail: 'bg-rose-500',
  unknown: 'bg-slate-400',
};

function DeviceResultCard({ result }: { result: DeviceMatchResult }) {
  const [expanded, setExpanded] = useState(false);
  const status = STATUS_STYLES[result.overallStatus];
  const { device } = result;

  return (
    <div className={`rounded-lg border p-4 ${status.classes}`}>
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-start justify-between gap-4 text-left"
      >
        <div>
          <div className="font-semibold text-slate-900 dark:text-slate-100">
            {device.brandName}
            {device.modelLine ? ` — ${device.modelLine}` : ''}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">{device.manufacturer}</div>
          {!device.ifuSource.verified && (
            <div className="mt-1 text-xs font-medium uppercase tracking-wide text-amber-700 dark:text-amber-400">
              Unverified placeholder data
            </div>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-full border px-2.5 py-1 text-xs font-medium">{status.label}</span>
          <span className="text-slate-400">{expanded ? '−' : '+'}</span>
        </div>
      </button>

      {expanded && (
        <div className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-3 dark:border-slate-700">
          {result.criteria.length === 0 && (
            <p className="text-sm text-slate-500">This device's IFU data doesn't define any checkable criteria yet.</p>
          )}
          {result.criteria.map((c) => (
            <div key={c.key} className="flex items-start gap-2 text-sm">
              <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${CRITERION_DOT[c.status]}`} />
              <div>
                <span className="font-medium text-slate-800 dark:text-slate-200">{c.label}: </span>
                <span className="text-slate-600 dark:text-slate-400">{c.detail}</span>
              </div>
            </div>
          ))}
          <div className="mt-2 text-xs text-slate-500 dark:text-slate-500">
            Data source: {device.ifuSource.sourceDescription}
          </div>
        </div>
      )}
    </div>
  );
}

export function ResultsList({ results }: { results: DeviceMatchResult[] }) {
  if (results.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        No devices in the dataset match the selected procedure category yet.
      </p>
    );
  }
  return (
    <div className="flex flex-col gap-3">
      {results.map((r) => (
        <DeviceResultCard key={r.device.id} result={r} />
      ))}
    </div>
  );
}
