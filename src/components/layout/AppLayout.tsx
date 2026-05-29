import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  Building2, Plus, LayoutDashboard, Package, 
  Settings2, FlaskConical, TestTube, Network, 
  History, HelpCircle, Settings, Bell, Menu, Search
} from 'lucide-react';

export default function AppLayout() {
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="bg-background text-on-background font-body-md h-screen w-full flex overflow-hidden">
      {/* SideNavBar Component */}
      <nav className="bg-surface border-r border-outline-variant w-64 h-screen flex-col p-md space-y-base overflow-y-auto shrink-0 hidden md:flex">
        {/* Header */}
        <div className="mb-lg px-sm">
          <div className="flex items-center space-x-sm mb-xs">
            <div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
              <Building2 size={20} className="text-on-primary-container" />
            </div>
            <div>
              <h2 className="font-headline-md text-[16px] font-bold text-primary">Industrial Corp</h2>
              <p className="font-label-sm text-label-sm text-on-surface-variant">Global Procurement</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mb-lg">
          <Link to="/products/new" className="w-full bg-primary text-on-primary font-label-md text-label-md py-sm rounded-lg flex items-center justify-center space-x-sm hover:opacity-90 transition-opacity">
            <Plus size={18} />
            <span>New Simulation</span>
          </Link>
        </div>

        {/* Main Nav Links */}
        <div className="flex-1 space-y-xs">
          <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" active={path === '/'} />
          <NavItem to="/products" icon={<Package size={20} />} label="Products" active={path === '/products' || path.startsWith('/products/')} />
          <NavItem to="/materials" icon={<Settings2 size={20} />} label="Materials" active={path === '/materials'} />
          <NavItem to="/formulas" icon={<FlaskConical size={20} />} label="Formulas" active={path === '/formulas'} />
          <NavItem to="/simulations" icon={<TestTube size={20} />} label="Simulations" active={path === '/simulations'} />
          <NavItem to="/integrations" icon={<Network size={20} />} label="Integrations" active={path === '/integrations'} />
          <NavItem to="/audit-log" icon={<History size={20} />} label="Activity Log" active={path === '/audit-log'} />
        </div>

        {/* Footer Links */}
        <div className="mt-auto pt-md border-t border-outline-variant space-y-xs">
          <NavItem to="/support" icon={<HelpCircle size={20} />} label="Support" active={path === '/support'} />
          <NavItem to="/docs" icon={<Menu size={20} />} label="Documentation" active={path === '/docs'} />
        </div>
      </nav>

      {/* Main Content Wrapper */}
      <main className="flex-1 flex flex-col min-w-0 bg-surface-container-low">
        {/* TopAppBar Component */}
        <header className="bg-surface border-b border-outline-variant flex justify-between items-center w-full px-lg py-sm sticky top-0 z-50 shrink-0">
          <div className="flex items-center">
            <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface md:hidden mr-md flex items-center gap-2">
              <Menu size={24} className="text-on-surface-variant" />
              CostEngine Pro
            </h1>
            {/* Search Bar */}
            <div className="relative hidden sm:block w-64">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input 
                type="text" 
                placeholder="Search products, materials..." 
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-full py-[6px] pl-10 pr-4 font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
              />
            </div>
          </div>
          
          {/* Trailing Actions */}
          <div className="flex items-center space-x-sm">
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors relative flex items-center justify-center">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
            </button>
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors flex items-center justify-center">
              <HelpCircle size={22} />
            </button>
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors flex items-center justify-center">
              <Settings size={22} />
            </button>
            <Link to="/login" className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center ml-sm cursor-pointer border border-outline-variant" title="User profile avatar">
              <span className="font-label-md text-label-md text-on-secondary-container font-bold">JD</span>
            </Link>
          </div>
        </header>

        {/* Sub-Views render here */}
        <Outlet />
      </main>
    </div>
  );
}

function NavItem({ to, icon, label, active }: { to: string, icon: React.ReactNode, label: string, active: boolean }) {
  if (active) {
    return (
      <Link to={to} className="flex items-center space-x-sm px-sm py-sm bg-secondary-container text-on-secondary-container rounded-lg font-bold transition-all scale-[0.98]">
        {icon}
        <span className="font-label-md text-label-md">{label}</span>
      </Link>
    );
  }

  return (
    <Link to={to} className="flex items-center space-x-sm px-sm py-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded-lg transition-all">
      {icon}
      <span className="font-label-md text-label-md">{label}</span>
    </Link>
  );
}
