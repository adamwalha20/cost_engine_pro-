export default function Simulations() {
  return (
    <div className="flex-1 overflow-auto bg-surface-container-low p-lg">
      <div className="max-w-[var(--spacing-container-max)] mx-auto space-y-lg">
        <div>
          <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface">Cost Simulations</h1>
          <p className="font-body-md text-on-surface-variant">Run what-if scenarios on material costs and margins.</p>
        </div>
        <div className="bg-surface border border-outline-variant rounded-xl p-xl shadow-sm text-center">
            <p className="font-label-md text-on-surface-variant">Simulation engine interface goes here (WIP)</p>
        </div>
      </div>
    </div>
  );
}
