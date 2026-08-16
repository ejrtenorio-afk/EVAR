"use client";

import { useMemo, useState } from "react";
import { AnatomyForm } from "@/components/AnatomyForm";
import { DeviceResults } from "@/components/DeviceResults";
import { devices } from "@/data/devices";
import { matchDevices } from "@/lib/matching";
import type { PatientAnatomy } from "@/lib/types";

export default function Home() {
  const [anatomy, setAnatomy] = useState<PatientAnatomy>({});

  const results = useMemo(() => matchDevices(devices, anatomy), [anatomy]);
  const hasAnyInput = Object.values(anatomy).some((v) => v !== undefined);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <header className="border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <h1 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
            EVAR Device Selector
          </h1>
          <p className="text-sm text-neutral-500">
            Infrarenal AAA endograft selection support, matched against manufacturer
            Instructions For Use (IFU) anatomic criteria.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
        <div className="rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
          <strong>Not a substitute for clinical judgment or the official IFU.</strong>{" "}
          This tool is a reference aid only. Device criteria shown here may be
          incomplete, out of date, or based on drafted/unverified data (see the
          &ldquo;needs review&rdquo; flag on each device). Always confirm sizing and
          eligibility against the current manufacturer IFU and use independent
          clinical judgment before treatment.
        </div>
      </div>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[380px_1fr]">
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Patient anatomy
          </h2>
          <AnatomyForm value={anatomy} onChange={setAnatomy} />
        </section>

        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Device compatibility
          </h2>
          {!hasAnyInput && (
            <p className="text-sm text-neutral-500 mb-4">
              Enter patient anatomy on the left to see which devices fall within
              their IFU criteria. Devices are listed for every measurement entered;
              fields left blank are marked &ldquo;not evaluated&rdquo;.
            </p>
          )}
          <DeviceResults results={results} />
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-4 py-6 text-xs text-neutral-400 sm:px-6">
        Scope: infrarenal EVAR devices only. Thoracic (TEVAR) and complex
        fenestrated/branched (F/BEVAR) devices are out of scope for this tool.
      </footer>
    </div>
  );
}
