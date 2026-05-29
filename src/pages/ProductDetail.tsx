import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, TrendingUp, History, Info, Package, DollarSign, Calculator } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#131b2e', '#505f76', '#bac4e2'];

export default function ProductDetail() {
  const { id } = useParams();
  
  // Dummy data based on ID
  const [sellingPrice, setSellingPrice] = useState(120.00);
  const [isEditingPrice, setIsEditingPrice] = useState(false);

  const baseCost = 65.50;
  const materialCost = 45.00;
  const laborCost = 12.00;
  const overheadCost = 8.50;

  const calculatedMargin = ((sellingPrice - baseCost) / sellingPrice) * 100;
  
  const costData = [
    { name: 'Materials', value: materialCost },
    { name: 'Labor', value: laborCost },
    { name: 'Overhead', value: overheadCost },
  ];

  const handleSavePrice = () => {
    setIsEditingPrice(false);
    // Submit new price
  };

  return (
    <div className="flex-1 overflow-auto bg-surface-container-low p-lg">
      <div className="max-w-[var(--spacing-container-max)] mx-auto space-y-lg">
        {/* Navigation & Header */}
        <div>
          <Link to="/products" className="inline-flex items-center text-on-surface-variant font-label-md mb-md hover:text-primary transition-colors">
            <ArrowLeft size={16} className="mr-xs" /> Back to Catalog
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-md md:space-y-0">
            <div>
              <div className="flex items-center space-x-sm mb-xs">
                <span className="bg-primary-container text-on-primary-container font-label-sm px-2 py-0.5 rounded uppercase tracking-wider">AL-EXT-100</span>
                <span className="bg-[#d0fbe1] text-[#0b301c] font-label-sm px-2 py-0.5 rounded-full">Active</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface">Standard Aluminum Extrusion</h1>
              <p className="font-body-md text-on-surface-variant">Last updated: Today at 10:45 AM by Jane Doe</p>
            </div>
            <div className="flex space-x-sm">
               <button className="btn-secondary flex items-center space-x-xs px-md py-sm bg-surface text-on-surface border border-outline font-label-md rounded-lg hover:bg-surface-container-high transition-colors">
                <History size={16} />
                <span>View History</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-md">
          {/* Price & Margin Card */}
          <div className="col-span-1 lg:col-span-2 bg-surface border border-outline-variant rounded-xl p-md shadow-sm">
            <div className="flex justify-between items-center mb-md border-b border-outline-variant pb-sm">
              <h2 className="font-headline-md text-headline-md font-medium text-on-surface flex items-center">
                <DollarSign size={20} className="mr-xs text-primary" />
                Pricing Engine
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              <div className="bg-surface-container-lowest p-md rounded-lg border border-outline-variant flex flex-col justify-center">
                <p className="font-label-md text-on-surface-variant mb-xs">Total Base Cost</p>
                <p className="font-display text-display text-on-surface">${baseCost.toFixed(2)}</p>
                <div className="mt-2 text-label-sm text-on-surface-variant flex items-center">
                  <Calculator size={14} className="mr-1" />
                  Auto-calculated from BOM
                </div>
              </div>

              <div className="bg-primary-container p-md rounded-lg border border-primary/20 flex flex-col justify-center relative">
                <div className="flex justify-between items-center mb-xs">
                  <p className="font-label-md text-on-primary-container">Selling Price</p>
                  {!isEditingPrice && (
                    <button onClick={() => setIsEditingPrice(true)} className="text-on-primary-container hover:underline font-label-sm cursor-pointer">
                      Edit
                    </button>
                  )}
                </div>
                {isEditingPrice ? (
                  <div className="flex items-center space-x-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-primary-container font-medium">$</span>
                      <input 
                        type="number" 
                        value={sellingPrice}
                        onChange={(e) => setSellingPrice(Number(e.target.value))}
                        className="w-full bg-surface text-on-surface font-display text-[32px] py-1 pl-8 pr-2 rounded-md outline-none focus:ring-2 focus:ring-primary"
                        autoFocus
                      />
                    </div>
                    <button onClick={handleSavePrice} className="bg-primary text-on-primary p-2 rounded-md hover:opacity-90">
                      <Save size={20} />
                    </button>
                  </div>
                ) : (
                  <p className="font-display text-display text-primary">${sellingPrice.toFixed(2)}</p>
                )}
                <div className="mt-2 text-label-sm text-on-primary-container opacity-80 flex items-center">
                  <TrendingUp size={14} className="mr-1" />
                  Manual Override Active
                </div>
              </div>

              <div className={`p-md rounded-lg border flex flex-col justify-center ${calculatedMargin >= 20 ? 'bg-[#f2fcf5] border-[#d0fbe1]' : 'bg-[#fff5f5] border-[#ffdad6]'}`}>
                 <p className="font-label-md text-on-surface-variant mb-xs">Gross Margin (%)</p>
                 <p className={`font-display text-display ${calculatedMargin >= 20 ? 'text-[#0b301c]' : 'text-error'}`}>
                   {calculatedMargin.toFixed(1)}%
                 </p>
                 <div className="mt-2 text-label-sm text-on-surface-variant flex items-center">
                  Target: 20.0%
                </div>
              </div>
            </div>
          </div>

           {/* Cost Breakdown Card */}
           <div className="col-span-1 bg-surface border border-outline-variant rounded-xl p-md shadow-sm flex flex-col">
             <div className="flex justify-between items-center mb-md border-b border-outline-variant pb-sm">
                <h2 className="font-headline-md text-headline-md font-medium text-on-surface flex items-center">
                  <Info size={20} className="mr-xs text-primary" />
                  Cost Breakdown
                </h2>
              </div>
              <div className="flex-1 min-h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={costData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {costData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>

        {/* Bill of Materials Table */}
        <div className="bg-surface rounded-xl border border-outline-variant overflow-hidden shadow-sm">
          <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
            <h2 className="font-headline-md text-headline-md font-medium text-on-surface flex items-center">
              <Package size={20} className="mr-xs text-primary" />
              Bill of Materials (BOM)
            </h2>
            <button className="text-primary font-label-md hover:underline font-medium">Edit Formula</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                <tr className="border-b border-outline-variant">
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold">Material / Item</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold">Category</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold text-right">Quantity</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold text-center">Unit</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold text-right">Unit Cost</th>
                  <th className="font-label-md text-on-surface-variant table-cell-padding font-bold text-right">Total Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                <tr className="hover:bg-surface-container-lowest transition-colors">
                  <td className="table-cell-padding font-body-sm text-on-surface font-medium">Raw Aluminum Ingot</td>
                  <td className="table-cell-padding font-body-sm text-on-surface-variant">Metals</td>
                  <td className="table-cell-padding font-data-tabular text-right">2.5</td>
                  <td className="table-cell-padding font-body-sm text-center">kg</td>
                  <td className="table-cell-padding font-data-tabular text-right">$15.00</td>
                  <td className="table-cell-padding font-data-tabular text-right font-medium">$37.50</td>
                </tr>
                <tr className="hover:bg-surface-container-lowest transition-colors">
                  <td className="table-cell-padding font-body-sm text-on-surface font-medium">Extrusion Die Wear</td>
                  <td className="table-cell-padding font-body-sm text-on-surface-variant">Consumables</td>
                  <td className="table-cell-padding font-data-tabular text-right">1.0</td>
                  <td className="table-cell-padding font-body-sm text-center">unit</td>
                  <td className="table-cell-padding font-data-tabular text-right">$2.50</td>
                  <td className="table-cell-padding font-data-tabular text-right font-medium">$2.50</td>
                </tr>
                <tr className="hover:bg-surface-container-lowest transition-colors bg-surface-container-lowest bg-opacity-50">
                  <td colSpan={5} className="table-cell-padding font-label-md text-right text-on-surface-variant font-bold">Total Material Cost:</td>
                  <td className="table-cell-padding font-data-tabular text-right text-primary font-bold text-[16px]">${materialCost.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
