import { Link } from 'react-router-dom';
import { Package, TrendingUp, AlertTriangle, ArrowRight, Activity, DollarSign, Target } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { month: 'Jan', margin: 21, target: 20 },
  { month: 'Feb', margin: 22, target: 20 },
  { month: 'Mar', margin: 20, target: 20 },
  { month: 'Apr', margin: 18, target: 20 },
  { month: 'May', margin: 19, target: 20 },
  { month: 'Jun', margin: 23, target: 20 },
  { month: 'Jul', margin: 24, target: 20 },
];

export default function Dashboard() {
  return (
    <div className="flex-1 overflow-auto bg-surface-container-low p-lg">
      <div className="max-w-[var(--spacing-container-max)] mx-auto space-y-lg">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-sm md:space-y-0">
           <div>
            <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface">Executive Overview</h1>
            <p className="font-body-md text-on-surface-variant">Real-time manufacturing costs and profitability insights.</p>
          </div>
          <div className="flex space-x-sm">
             <button className="btn-secondary px-md py-sm bg-surface text-on-surface border border-outline font-label-md rounded-lg hover:bg-surface-container-high transition-colors">
              Generate Report
            </button>
            <Link to="/simulations" className="btn-primary flex items-center space-x-xs px-md py-sm bg-primary text-on-primary font-label-md rounded-lg hover:opacity-90 transition-opacity">
              <span>New Simulation</span>
            </Link>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
          <KPICard 
            title="Total Active Products" 
            value="1,248" 
            trend="+12 this week" 
            trendUp={true} 
            icon={<Package size={20} className="text-primary" />} 
          />
          <KPICard 
            title="Avg. Portfolio Margin" 
            value="22.4%" 
            trend="+1.2% vs last month" 
            trendUp={true} 
            icon={<TrendingUp size={20} className="text-secondary" />} 
          />
          <KPICard 
            title="Low Margin Alerts" 
            value="34" 
            trend="Products below 15% target" 
            trendUp={false} 
            icon={<AlertTriangle size={20} className="text-error" />} 
            isError
          />
          <KPICard 
            title="Total Monthly Revenue" 
            value="$4.2M" 
            trend="Estimated based on pricing" 
            trendUp={true} 
            icon={<DollarSign size={20} className="text-[#0b301c]" />} 
          />
        </div>

        {/* Charts & Activity */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-md">
           {/* Chart Section */}
           <div className="xl:col-span-2 bg-surface border border-outline-variant rounded-xl p-md shadow-sm flex flex-col min-h-[400px]">
             <div className="flex justify-between items-center mb-md border-b border-outline-variant pb-sm">
              <h2 className="font-headline-md text-headline-md font-medium text-on-surface flex items-center">
                <Target size={20} className="mr-xs text-primary" />
                Portfolio Margin Trend vs Target
              </h2>
            </div>
            <div className="flex-1 w-full h-full min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorMargin" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#131b2e" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#131b2e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#c6c6cd" opacity={0.5} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#7e848c', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#7e848c', fontSize: 12}} dx={-10} tickFormatter={(val) => `${val}%`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid #c6c6cd', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#131b2e', fontWeight: 500 }}
                  />
                  <Area type="monotone" dataKey="target" stroke="#76777d" strokeDasharray="5 5" fill="none" strokeWidth={2} name="Target (%)" />
                  <Area type="monotone" dataKey="margin" stroke="#131b2e" fillOpacity={1} fill="url(#colorMargin)" strokeWidth={3} name="Actual Margin (%)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
           </div>

           {/* Activity Feed */}
           <div className="bg-surface border border-outline-variant rounded-xl p-md shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-md border-b border-outline-variant pb-sm">
                <h2 className="font-headline-md text-headline-md font-medium text-on-surface flex items-center">
                  <Activity size={20} className="mr-xs text-primary" />
                  Recent Activity
                </h2>
                <Link to="/audit-log" className="text-primary font-label-sm hover:underline flex items-center">
                  View all <ArrowRight size={14} className="ml-[2px]" />
                </Link>
              </div>
              
              <div className="space-y-4 flex-1">
                {/* Activity Item */}
                <div className="flex space-x-3">
                  <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                    <span className="font-bold text-[12px]">JD</span>
                  </div>
                  <div>
                    <p className="font-body-sm text-on-surface">
                      <span className="font-medium text-primary">Jane Doe</span> updated selling price for <Link to="/products/1" className="text-primary hover:underline font-medium">AL-EXT-100</Link>
                    </p>
                    <p className="font-label-sm text-on-surface-variant flex items-center mt-1">
                      10 mins ago • Adjusted from $115 to $120
                    </p>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#fbf2d0] text-[#30260b] flex items-center justify-center shrink-0">
                    <AlertTriangle size={14} />
                  </div>
                  <div>
                    <p className="font-body-sm text-on-surface">
                      <span className="font-medium text-primary">System</span> generated margin alert
                    </p>
                    <p className="font-label-sm text-on-surface-variant flex items-center mt-1">
                      1 hour ago • PVC-PIP-100 fell below 18% target
                    </p>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                    <DollarSign size={14} />
                  </div>
                  <div>
                    <p className="font-body-sm text-on-surface">
                      <span className="font-medium text-primary">Finance Bot</span> updated exchange rates
                    </p>
                    <p className="font-label-sm text-on-surface-variant flex items-center mt-1">
                      2 hours ago • EUR/USD synced
                    </p>
                  </div>
                </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}

function KPICard({ title, value, trend, trendUp, icon, isError = false }: { title: string, value: string, trend: string, trendUp: boolean, icon: React.ReactNode, isError?: boolean }) {
  return (
    <div className={`bg-surface border rounded-xl p-md shadow-sm ${isError ? 'border-error border-opacity-50' : 'border-outline-variant'}`}>
      <div className="flex justify-between items-start mb-sm">
        <p className="font-label-md text-on-surface-variant font-medium">{title}</p>
        <div className="p-1.5 rounded-lg bg-surface-container">
          {icon}
        </div>
      </div>
      <p className="font-display text-[32px] font-bold text-on-surface leading-tight mb-2">{value}</p>
      <div className="flex items-center">
        <span className={`font-label-sm px-1.5 py-0.5 rounded flex items-center mr-2 ${
          trendUp ? 'bg-[#d0fbe1] text-[#0b301c]' : 'bg-[#ffdad6] text-[#93000a]'
        }`}>
          {trendUp ? '↑' : '↓'}
        </span>
        <span className="font-label-sm text-on-surface-variant">{trend}</span>
      </div>
    </div>
  );
}
