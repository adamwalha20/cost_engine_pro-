import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import SignIn from './pages/SignIn';
import Dashboard from './pages/Dashboard';
import ProductCatalog from './pages/ProductCatalog';
import ProductDetail from './pages/ProductDetail';
import NewProductConfiguration from './pages/NewProductConfiguration';
import MaterialInventory from './pages/MaterialInventory';
import Formulas from './pages/Formulas';
import Simulations from './pages/Simulations';
import Integrations from './pages/Integrations';
import AuditLog from './pages/AuditLog';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<SignIn />} />
        
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<ProductCatalog />} />
          <Route path="/products/new" element={<NewProductConfiguration />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          
          <Route path="/materials" element={<MaterialInventory />} />
          <Route path="/formulas" element={<Formulas />} />
          <Route path="/simulations" element={<Simulations />} />
          
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/audit-log" element={<AuditLog />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
