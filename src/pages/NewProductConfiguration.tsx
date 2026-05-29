export default function NewProductConfiguration() {
  return (
    <div className="flex-1 overflow-auto bg-surface-container-low p-lg">
      <div className="max-w-[var(--spacing-container-max)] mx-auto space-y-lg">
        <div>
          <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface">New Product Configuration</h1>
          <p className="font-body-md text-on-surface-variant">Define a new product and build its bill of materials.</p>
        </div>
        <div className="bg-surface border border-outline-variant rounded-xl p-xl shadow-sm text-center">
            <p className="font-label-md text-on-surface-variant">Form configuration goes here (WIP)</p>
        </div>
      </div>
    </div>
  );
}
