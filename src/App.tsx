import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Toaster } from './components/ui/sonner';

// Pages
import Home from './pages/client/Home';
import ProductList from './pages/client/ProductList';
import ProductDetail from './pages/client/ProductDetail';
import Cart from './pages/client/Cart';
import Checkout from './pages/client/Checkout';
import Profile from './pages/client/Profile';
import Orders from './pages/client/Orders';
import BreederDashboard from './pages/breeder/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';

// Layout components
import BottomNav from './components/layout/BottomNav';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { useApp } from './context/AppContext';

const AppContent = () => {
  const { role } = useApp();

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Routes>
        {/* Client Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/orders" element={<Orders />} />

        {/* Dashboards */}
        <Route path="/breeder/*" element={<BreederDashboard />} />
        <Route path="/admin/*" element={<AdminDashboard />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Show Bottom Nav only for Client Role on mobile */}
      {role === 'client' && <BottomNav />}
      {role === 'client' && <FloatingWhatsApp />}
      <Toaster position="top-center" />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
