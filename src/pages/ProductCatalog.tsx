import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Search, Filter, Download, Plus, MoreVertical, Edit2, Archive } from 'lucide-react';

const mockProducts: Product[] = [
  { id: '1', sku: 'AL-EXT-100', name: 'Standard Aluminum Extrusion', status: 'Active', category: 'Aluminum', base_cost: 14.50, calculated_margin: 22, target_margin: 20, labor_cost: 4.00, overhead_cost: 2.50, created_at: '2024-01-01', updated_at: '2024-01-15' },
  { id: '2', sku: 'AL-EXT-200', name: 'Premium Aluminum Extrusion', status: 'Active', category: 'Aluminum', base_cost: 24.00, calculated_margin: 28, target_margin: 25, labor_cost: 6.00, overhead_cost: 3.50, created_at: '2024-01-02', updated_at: '2024-01-16' },
  { id: '3', sku: 'PVC-PIP-100', name: 'Industrial PVC Pipe 4"', status: 'Draft', category: 'PVC', base_cost: 8.20, calculated_margin: 15, target_margin: 18, labor_cost: 2.00, overhead_cost: 1.50, created_at: '2024-01-05', updated_at: '2024-01-05' },
  { id: '4', sku: 'AL-FRM-001', name: 'Window Frame Assembly', status: 'Active', category: 'Aluminum', base_cost: 45.00, calculated_margin: 35, target_margin: 30, labor_cost: 12.00, overhead_cost: 8.00, created_at: '2024-01-10', updated_at: '2024-01-20' },
  { id: '5', sku: 'PVC-FIT-050', name: 'PVC T-Fitting 2"', status: 'Archived', category: 'PVC', base_cost: 1.50, calculated_margin: 40, target_margin: 35, labor_cost: 0.50, overhead_cost: 0.25, created_at: '2023-11-01', updated_at: '2023-12-01' },
];

export default function ProductCatalog() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="flex-1 overflow-auto bg-surface-container-low p-lg">
      <div className="max-w-[var(--spacing-container-max)] mx-auto space-y-lg">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-sm md:space-y-0">
          <div>
            <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface">Product Catalog</h1>
            <p className="font-body-md text-on-surface-variant">Manage your product definitions, base costs, and target margins.</p>
          </div>
          <div className="flex space-x-sm">
            <button className="btn-secondary flex items-center space-x-xs px-md py-sm bg-surface text-on-surface border border-outline font-label-md rounded-lg hover:bg-surface-container-high transition-colors">
              <Download size={16} />
              <span>Export</span>
            </button>
            <Link to="/products/new" className="btn-primary flex items-center space-x-xs px-md py-sm bg-primary text-on-primary font-label-md rounded-lg hover:opacity-90 transition-opacity">
              <Plus size={16} />
              <span>New Product</span>
            </Link>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-surface p-sm rounded-xl border border-outline-variant space-y-sm sm:space-y-0">
          <div className="relative w-full sm:w-96">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Search by SKU or name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-surface border border-outline-variant rounded-lg py-2 pl-10 pr-4 font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
            />
          </div>
          <div className="flex space-x-sm w-full sm:w-auto">
            <button className="flex-1 sm:flex-none flex items-center justify-center space-x-xs px-md py-2 bg-surface text-on-surface border border-outline-variant font-label-md rounded-lg hover:bg-surface-container-high transition-colors">
              <Filter size={16} />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-surface rounded-xl border border-outline-variant overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold">SKU</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold">Product Name</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold">Category</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold">Status</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold text-right">Base Cost</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold text-right">Target Margin</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {mockProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-surface-container-lowest transition-colors group">
                    <td className="table-cell-padding">
                      <Link to={`/products/${product.id}`} className="font-data-tabular text-primary font-medium hover:underline">
                        {product.sku}
                      </Link>
                    </td>
                    <td className="table-cell-padding font-body-sm text-on-surface">
                      <div className="font-medium">{product.name}</div>
                    </td>
                    <td className="table-cell-padding font-body-sm text-on-surface-variant">{product.category}</td>
                    <td className="table-cell-padding">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full font-label-sm ${
                        product.status === 'Active' ? 'bg-[#d0fbe1] text-[#0b301c]' : 
                        product.status === 'Draft' ? 'bg-[#fbf2d0] text-[#30260b]' : 
                        'bg-surface-variant text-on-surface-variant'
                      }`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="table-cell-padding font-data-tabular text-on-surface text-right font-medium">
                      ${product.base_cost.toFixed(2)}
                    </td>
                    <td className="table-cell-padding text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <span className={`font-data-tabular font-medium ${product.calculated_margin >= product.target_margin ? 'text-[#0b301c]' : 'text-error'}`}>
                          {product.calculated_margin}%
                        </span>
                        <span className="font-label-sm text-on-surface-variant">/ {product.target_margin}%</span>
                      </div>
                    </td>
                    <td className="table-cell-padding">
                      <div className="flex items-center justify-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-primary-container rounded transition-colors" title="Edit Product">
                          <Edit2 size={16} />
                        </button>
                        <button className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-primary-container rounded transition-colors" title="Archive Product">
                          <Archive size={16} />
                        </button>
                        <button className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-primary-container rounded transition-colors" title="More Options">
                          <MoreVertical size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="border-t border-outline-variant p-sm flex justify-between items-center bg-surface-container-low text-on-surface-variant font-label-sm">
            <span>Showing 1-5 of 124 results</span>
            <div className="flex space-x-1">
              <button className="px-3 py-1 border border-outline-variant rounded bg-surface hover:bg-surface-container transition-colors disabled:opacity-50">Prev</button>
              <button className="px-3 py-1 border border-outline-variant rounded bg-surface hover:bg-surface-container transition-colors">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
