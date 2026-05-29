import { useNavigate } from 'react-router-dom';
import { Building2, Lock, Mail } from 'lucide-react';

export default function SignIn() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, integrate Supabase Auth here
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-surface-container-low flex items-center justify-center p-md">
      <div className="max-w-md w-full bg-surface border border-outline-variant rounded-2xl shadow-lg overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-primary-container p-xl flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-xl bg-surface flex items-center justify-center mb-md shadow-sm">
              <Building2 size={32} className="text-primary" />
            </div>
            <h1 className="font-headline-lg text-[28px] font-bold text-on-primary-container mb-xs">CostEngine Pro</h1>
            <p className="font-body-md text-on-primary-container opacity-80">Industrial Procurement & Cost Engine</p>
        </div>

        {/* Form Section */}
        <div className="p-xl">
          <form onSubmit={handleLogin} className="space-y-lg">
            
            <div className="space-y-sm">
              <label className="block font-label-md font-bold text-on-surface">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input 
                  type="email" 
                  required
                  placeholder="admin@industrialcorp.com"
                  defaultValue="admin@industrialcorp.com"
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg py-2 pl-10 pr-4 font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div>

            <div className="space-y-sm">
              <div className="flex justify-between items-center">
                <label className="block font-label-md font-bold text-on-surface">Password</label>
                 <a href="#" className="font-label-sm text-primary hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                 <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input 
                  type="password" 
                  required
                  defaultValue="password123"
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg py-2 pl-10 pr-4 font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-primary text-on-primary font-label-md font-bold rounded-lg py-3 hover:opacity-90 transition-opacity">
              Sign In to Workspace
            </button>
            
          </form>
          
          <div className="mt-xl text-center">
            <p className="font-label-sm text-on-surface-variant">SSO is enabled for your domain.</p>
             <button className="mt-sm w-full bg-surface text-on-surface border border-outline-variant font-label-md rounded-lg py-2 hover:bg-surface-container-high transition-colors">
              Sign in with Corporate SSO
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
