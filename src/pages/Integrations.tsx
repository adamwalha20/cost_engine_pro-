import { useState } from 'react';
import { UploadCloud, FileSpreadsheet, CheckCircle2, AlertCircle, X, Download, Database, Webhook } from 'lucide-react';

export default function Integrations() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'mapping' | 'validating' | 'success' | 'error'>('idle');

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    if (selectedFile.name.endsWith('.xlsx') || selectedFile.name.endsWith('.csv')) {
       setFile(selectedFile);
       setUploadStatus('mapping');
    } else {
       alert('Please upload a valid Excel (.xlsx) or CSV (.csv) file.');
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-surface-container-low p-lg">
      <div className="max-w-[var(--spacing-container-max)] mx-auto space-y-lg">
        {/* Header */}
        <div>
          <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface">System Integrations & Data Hub</h1>
          <p className="font-body-md text-on-surface-variant">Manage external connections, webhooks, and bulk data imports.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          {/* Excel Import Section */}
          <div className="bg-surface border border-outline-variant rounded-xl p-lg shadow-sm">
            <div className="flex items-center mb-md">
              <div className="w-10 h-10 rounded-lg bg-[#d0e1fb] text-[#131b2e] flex items-center justify-center mr-sm">
                <FileSpreadsheet size={24} />
              </div>
              <div>
                <h2 className="font-headline-md text-[18px] font-bold text-on-surface">Excel / CSV Import</h2>
                <p className="font-label-sm text-on-surface-variant">Bulk import Products, Materials, or BOMs</p>
              </div>
            </div>

            {uploadStatus === 'idle' && (
              <div 
                className={`border-2 border-dashed rounded-xl p-xl text-center transition-colors ${
                  dragActive ? 'border-primary bg-primary-container/20' : 'border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                 <UploadCloud size={48} className="mx-auto text-on-surface-variant mb-md" />
                 <p className="font-body-md text-on-surface mb-xs">Drag and drop your spreadsheet here</p>
                 <p className="font-body-sm text-on-surface-variant mb-md">Supports .xlsx and .csv up to 50MB</p>
                 <label className="btn-primary inline-flex items-center space-x-xs px-md py-sm bg-primary text-on-primary font-label-md rounded-lg hover:opacity-90 cursor-pointer transition-opacity">
                    <input type="file" className="hidden" accept=".xlsx, .csv" onChange={handleChange} />
                    <span>Browse Files</span>
                 </label>
              </div>
            )}

            {uploadStatus === 'mapping' && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="bg-surface-container p-md rounded-lg mb-md flex justify-between items-center">
                   <div className="flex items-center">
                     <FileSpreadsheet size={20} className="text-secondary mr-xs" />
                     <span className="font-label-md text-on-surface">{file?.name}</span>
                   </div>
                   <button onClick={() => { setFile(null); setUploadStatus('idle'); }} className="p-1 hover:bg-surface-variant rounded">
                     <X size={16} className="text-on-surface-variant" />
                   </button>
                </div>

                <h3 className="font-label-md font-bold text-on-surface mb-sm">Column Mapping Preview</h3>
                <div className="border border-outline-variant rounded-lg overflow-hidden mb-lg">
                   <table className="w-full text-left font-body-sm">
                     <thead className="bg-surface-container-low border-b border-outline-variant">
                       <tr>
                         <th className="px-sm py-2 text-on-surface-variant font-label-sm">Spreadsheet Column</th>
                         <th className="px-sm py-2 text-on-surface-variant font-label-sm">Database Field</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-outline-variant">
                        <tr>
                          <td className="px-sm py-2 font-medium">SKU_Code</td>
                          <td className="px-sm py-2"><select className="w-full border rounded p-1"><option>Product SKU</option></select></td>
                        </tr>
                        <tr>
                          <td className="px-sm py-2 font-medium">Name</td>
                          <td className="px-sm py-2"><select className="w-full border rounded p-1"><option>Product Name</option></select></td>
                        </tr>
                        <tr>
                          <td className="px-sm py-2 font-medium">Material_Cost</td>
                          <td className="px-sm py-2"><select className="w-full border rounded p-1"><option>Base Cost</option></select></td>
                        </tr>
                     </tbody>
                   </table>
                </div>

                <div className="flex justify-end space-x-sm">
                   <button onClick={() => setUploadStatus('idle')} className="px-md py-sm border border-outline-variant rounded-lg font-label-md hover:bg-surface-container-high transition-colors">Cancel</button>
                   <button onClick={() => setUploadStatus('validating')} className="px-md py-sm bg-primary text-on-primary rounded-lg font-label-md hover:opacity-90">Continue to Validation</button>
                </div>
              </div>
            )}

            {uploadStatus === 'validating' && (
              <div className="text-center py-xl animate-in fade-in duration-300">
                 <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-md"></div>
                 <h3 className="font-headline-md text-on-surface mb-xs">Validating Data...</h3>
                 <p className="font-body-sm text-on-surface-variant">Checking for duplicates and type errors.</p>
                 {/* Simulate auto-advance after timeout in real app */}
                 <div className="mt-lg space-x-sm">
                   <button onClick={() => setUploadStatus('success')} className="text-xs underline text-primary">Simulate Success</button>
                   <button onClick={() => setUploadStatus('error')} className="text-xs underline text-error">Simulate Error</button>
                 </div>
              </div>
            )}

            {uploadStatus === 'success' && (
               <div className="text-center py-xl animate-in zoom-in-95 duration-300">
                 <CheckCircle2 size={48} className="mx-auto text-[#0b301c] mb-md" />
                 <h3 className="font-headline-md text-on-surface mb-xs">Import Successful</h3>
                 <p className="font-body-sm text-on-surface-variant mb-lg">Successfully transformed and inserted 243 rows into the Products table.</p>
                 <button onClick={() => setUploadStatus('idle')} className="px-md py-sm bg-surface border border-outline-variant text-on-surface rounded-lg font-label-md hover:bg-surface-container-high transition-colors">Import Another File</button>
               </div>
            )}

            {uploadStatus === 'error' && (
               <div className="text-center py-lg animate-in zoom-in-95 duration-300">
                 <AlertCircle size={48} className="mx-auto text-error mb-md" />
                 <h3 className="font-headline-md text-on-surface mb-xs">Validation Failed</h3>
                 <p className="font-body-sm text-on-surface-variant mb-md">Found 12 duplicate SKUs and 4 missing cost values. Please fix the spreadsheet and try again.</p>
                 <div className="bg-[#fff5f5] border border-[#ffdad6] text-[#93000a] text-left p-sm rounded-lg mb-lg font-data-tabular text-sm overflow-auto max-h-32">
                   Row 14: Duplicate SKU AL-EXT-100<br/>
                   Row 89: Material_Cost is empty<br/>
                   Row 102: Duplicate SKU AL-FRM-001
                 </div>
                 <button onClick={() => setUploadStatus('idle')} className="px-md py-sm bg-primary text-on-primary rounded-lg font-label-md hover:opacity-90">Try Again</button>
               </div>
            )}

          </div>

          {/* Webhooks & API Section */}
          <div className="space-y-lg">
            <div className="bg-surface border border-outline-variant rounded-xl p-lg shadow-sm">
               <div className="flex items-center mb-md">
                <div className="w-10 h-10 rounded-lg bg-[#dde3eb] text-[#161c22] flex items-center justify-center mr-sm">
                  <Webhook size={24} />
                </div>
                <div>
                  <h2 className="font-headline-md text-[18px] font-bold text-on-surface">n8n Automation Webhooks</h2>
                  <p className="font-label-sm text-on-surface-variant">Connect with n8n, Make, or Zapier</p>
                </div>
              </div>
              <p className="font-body-sm text-on-surface-variant mb-md">
                Use these endpoints to automatically sync currency rates, LME Aluminum prices, or push alerts to Slack via n8n.
              </p>

              <div className="space-y-sm">
                <div className="flex flex-col">
                  <span className="font-label-sm text-on-surface font-bold mb-xs">Market Price Sync (POST)</span>
                  <div className="flex">
                    <input type="text" readOnly value="https://api.costengine.pro/v1/webhooks/market-prices" className="flex-1 bg-surface-container-lowest border border-outline-variant border-r-0 rounded-l-lg py-1 px-3 font-data-tabular text-xs text-on-surface-variant focus:outline-none" />
                    <button className="px-3 bg-surface-container border border-outline-variant rounded-r-lg hover:bg-surface-container-high transition-colors text-on-surface font-label-sm border-l-0">Copy</button>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-on-surface font-bold mb-xs">Currency Exchange Rates (POST)</span>
                  <div className="flex">
                    <input type="text" readOnly value="https://api.costengine.pro/v1/webhooks/currency-sync" className="flex-1 bg-surface-container-lowest border border-outline-variant border-r-0 rounded-l-lg py-1 px-3 font-data-tabular text-xs text-on-surface-variant focus:outline-none" />
                    <button className="px-3 bg-surface-container border border-outline-variant rounded-r-lg hover:bg-surface-container-high transition-colors text-on-surface font-label-sm border-l-0">Copy</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface border border-outline-variant rounded-xl p-lg shadow-sm">
               <div className="flex items-center mb-md">
                <div className="w-10 h-10 rounded-lg bg-[#dae2fd] text-[#131b2e] flex items-center justify-center mr-sm">
                  <Database size={24} />
                </div>
                <div>
                  <h2 className="font-headline-md text-[18px] font-bold text-on-surface">Supabase Connection</h2>
                  <p className="font-label-sm text-on-surface-variant">Database cluster status</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-sm bg-surface-container-lowest border border-outline-variant rounded-lg mb-sm">
                 <div className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-[#0b301c] mr-xs"></span>
                    <span className="font-label-md text-on-surface">Main Cluster</span>
                 </div>
                 <span className="font-label-sm text-on-surface-variant">Connected</span>
              </div>
              
              <button className="text-primary font-label-md font-bold hover:underline">View Database Schema Documentation &rarr;</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
