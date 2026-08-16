import type { CriterionStatus, DeviceMatchResult, DeviceVerdict } from "@/lib/types";

const verdictStyles: Record<DeviceVerdict, { label: string; className: string }> = {
  "within-ifu": {
    label: "Within IFU",
    className:
      "bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800",
  },
  "off-label": {
    label: "Off-label / outside IFU",
    className:
      "bg-red-50 text-red-800 border-red-300 dark:bg-red-950 dark:text-red-300 dark:border-red-800",
  },
  "insufficient-data": {
    label: "Enter anatomy to evaluate",
    className:
      "bg-neutral-100 text-neutral-600 border-neutral-300 dark:bg-neutral-900 dark:text-neutral-400 dark:border-neutral-700",
  },
};

const statusDot: Record<CriterionStatus, string> = {
  pass: "bg-emerald-500",
  fail: "bg-red-500",
  borderline: "bg-amber-500",
  "not-evaluated": "bg-neutral-300 dark:bg-neutral-700",
};

function marketBadge(status: string) {
  if (status === "active") return null;
  return (
    <span className="ml-2 rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300">
      {status}
    </span>
  );
}

export function DeviceResults({ results }: { results: DeviceMatchResult[] }) {
  return (
    <div className="flex flex-col gap-4">
      {results.map((r) => {
        const v = verdictStyles[r.verdict];
        const needsReview = r.device.source.confidence === "needs-review";
        return (
          <div
            key={r.device.id}
            className="rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-neutral-50 dark:bg-neutral-900/50">
              <div>
                <div className="font-semibold text-neutral-900 dark:text-neutral-100">
                  {r.device.manufacturer} {r.device.name}
                  {marketBadge(r.device.marketStatus)}
                </div>
                {r.device.variant && (
                  <div className="text-xs text-neutral-500">{r.device.variant}</div>
                )}
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-medium ${v.className}`}
              >
                {v.label}
              </span>
            </div>

            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {r.criteria.map((c) => (
                <div
                  key={c.key}
                  className="flex items-center justify-between gap-3 px-4 py-2 text-sm"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${statusDot[c.status]}`}
                    />
                    <span className="truncate text-neutral-700 dark:text-neutral-300">
                      {c.label}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-xs text-neutral-500">
                    <span>{c.patientValue ?? "—"}</span>
                    <span className="text-neutral-400">IFU: {c.ifuRequirement}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-4 py-2 text-[11px] text-neutral-500 bg-neutral-50 dark:bg-neutral-900/50 border-t border-neutral-100 dark:border-neutral-800">
              Source: {r.device.source.label}
              {r.device.source.url && (
                <>
                  {" · "}
                  <a
                    href={r.device.source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    link
                  </a>
                </>
              )}
              {" · verified "}
              {r.device.source.verifiedDate}
              {needsReview && (
                <span className="ml-2 font-medium text-amber-700 dark:text-amber-400">
                  ⚠ needs review against current IFU
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
