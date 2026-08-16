import { useState } from 'react';
import { DisclaimerBanner } from './components/Disclaimer';
import { Planner } from './pages/Planner';
import { DeviceLibrary } from './pages/DeviceLibrary';

type Tab = 'planner' | 'library';

function App() {
  const [tab, setTab] = useState<Tab>('planner');

  return (
    <div className="flex min-h-svh flex-col">
      <DisclaimerBanner />
      <header className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">EVAR Planning Aid</h1>
            <p className="text-sm text-slate-500">Endovascular aortic repair device selection reference</p>
          </div>
          <nav className="flex gap-1 rounded-lg border border-slate-200 p-1 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setTab('planner')}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                tab === 'planner'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              Planner
            </button>
            <button
              type="button"
              onClick={() => setTab('library')}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                tab === 'library'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              Device library
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1">{tab === 'planner' ? <Planner /> : <DeviceLibrary />}</main>

      <footer className="border-t border-slate-200 px-4 py-4 text-center text-xs text-slate-400 dark:border-slate-800">
        Educational planning aid only — not for real clinical decision-making. Always verify against the current
        official manufacturer IFU.
      </footer>
    </div>
  );
}

export default App;
