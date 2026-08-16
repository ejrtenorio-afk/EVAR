export function DisclaimerBanner() {
  return (
    <div className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-2">
        <span className="font-semibold">Educational planning aid only.</span>
        <span>
          Not a medical device, not a substitute for clinical judgment, and not validated for use in real patient
          care. Always confirm device selection against the current official manufacturer Instructions for Use.
        </span>
      </div>
    </div>
  );
}

export function DataVerificationNote() {
  return (
    <div className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
      The device dataset in this app is placeholder/unverified data for demonstration only — see each device's data
      source status below. No figures shown here should be treated as accurate IFU criteria.
    </div>
  );
}
