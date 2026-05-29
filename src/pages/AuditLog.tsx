import { History, Filter, Search } from 'lucide-react';

const mockLogs = [
  { id: 1, user: 'Jane Doe', action: 'Update Price', entity: 'Product (AL-EXT-100)', details: 'Selling price updated from $115 to $120', timestamp: '2024-05-24 10:45 AM' },
  { id: 2, user: 'System', action: 'Margin Alert', entity: 'Product (PVC-PIP-100)', details: 'Margin fell below target (15% < 18%)', timestamp: '2024-05-24 09:30 AM' },
  { id: 3, user: 'John Smith', action: 'Imported Data', entity: 'Raw Materials', details: 'Imported 45 new material prices from supplier_rates.xlsx', timestamp: '2024-05-23 16:20 PM' },
  { id: 4, user: 'Finance Bot', action: 'Exchange Sync', entity: 'Currency', details: 'Synced EUR/USD rate: 1.08', timestamp: '2024-05-23 12:00 PM' },
  { id: 5, user: 'Jane Doe', action: 'Create Entity', entity: 'Formula (BOM-200)', details: 'Created new bill of materials version v1.2', timestamp: '2024-05-22 14:15 PM' },
];

export default function AuditLog() {
  return (
    <div className="flex-1 overflow-auto bg-surface-container-low p-lg">
      <div className="max-w-[var(--spacing-container-max)] mx-auto space-y-lg">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-sm md:space-y-0">
          <div>
            <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface">Activity Audit Log</h1>
            <p className="font-body-md text-on-surface-variant">Immutable record of system changes.</p>
          </div>
          <div className="flex space-x-sm">
             <button className="btn-secondary px-md py-sm bg-surface text-on-surface border border-outline font-label-md rounded-lg hover:bg-surface-container-high transition-colors">
              Export CSV
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-surface p-sm rounded-xl border border-outline-variant space-y-sm sm:space-y-0">
          <div className="relative w-full sm:w-96">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Search users or actions..." 
              className="w-full bg-surface border border-outline-variant rounded-lg py-2 pl-10 pr-4 font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
            />
          </div>
          <div className="flex space-x-sm w-full sm:w-auto">
            <button className="flex-1 sm:flex-none flex items-center justify-center space-x-xs px-md py-2 bg-surface text-on-surface border border-outline-variant font-label-md rounded-lg hover:bg-surface-container-high transition-colors">
              <Filter size={16} />
              <span>Filter Range</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-surface rounded-xl border border-outline-variant overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold w-48">Timestamp</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold w-40">User / Agent</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold w-40">Action</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold w-48">Entity</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {mockLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-surface-container-lowest transition-colors group">
                    <td className="table-cell-padding font-data-tabular text-on-surface-variant text-xs">
                      {log.timestamp}
                    </td>
                    <td className="table-cell-padding font-body-sm text-on-surface font-medium">
                      {log.user}
                    </td>
                    <td className="table-cell-padding font-body-sm text-on-surface-variant">
                       <span className="bg-surface-container px-2 py-0.5 rounded font-label-sm text-on-surface">{log.action}</span>
                    </td>
                    <td className="table-cell-padding font-body-sm text-primary font-medium">
                      {log.entity}
                    </td>
                    <td className="table-cell-padding font-body-sm text-on-surface">
                      {log.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
