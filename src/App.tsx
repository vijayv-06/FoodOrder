import React, { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { Header } from './components/customer/Header';
import { Menu } from './components/customer/Menu';
import { Cart } from './components/customer/Cart';
import { Checkout } from './components/customer/Checkout';
import { OrderSuccess } from './components/customer/OrderSuccess';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Button } from './components/ui/button';
import { Toaster } from './components/ui/sonner';
import { isAdminAuthenticated } from './lib/api-supabase';

type CustomerView = 'menu' | 'cart' | 'checkout' | 'success';
type AppView = 'customer' | 'admin-login' | 'admin-dashboard';

export default function App() {
  const [appView, setAppView] = useState<AppView>('customer');
  const [customerView, setCustomerView] = useState<CustomerView>('menu');
  const [orderId, setOrderId] = useState<string>('');

  useEffect(() => {
    // Check if admin is already authenticated
    if (isAdminAuthenticated()) {
      setAppView('admin-dashboard');
    }
  }, []);

  const handleAdminLoginSuccess = () => {
    setAppView('admin-dashboard');
  };

  const handleAdminLogout = () => {
    setAppView('customer');
    setCustomerView('menu');
  };

  const handleOrderSuccess = (id: string) => {
    setOrderId(id);
    setCustomerView('success');
  };

  const handleBackToHome = () => {
    setCustomerView('menu');
  };

  // Admin Views
  if (appView === 'admin-login') {
    return <AdminLogin onLoginSuccess={handleAdminLoginSuccess} />;
  }

  if (appView === 'admin-dashboard') {
    return (
      <>
        <AdminDashboard onLogout={handleAdminLogout} />
        <Toaster position="top-right" />
      </>
    );
  }

  // Customer Views
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        {customerView !== 'success' && (
          <>
            <Header onCartClick={() => setCustomerView('cart')} />
            
            {/* Hackathon Welcome Banner */}
            <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 py-8 shadow-lg">
              <div className="container mx-auto px-4 text-center">
                <h1 className="text-white mb-2 animate-pulse">
                  🎉 Welcome to MetaVers Hackathon-2025 🎉
                </h1>
                <p className="text-white/90 text-xl md:text-2xl">
                  Order your food 🍕🍔🍜
                </p>
              </div>
            </div>
            
            <div className="container mx-auto px-4 py-4">
              <div className="flex justify-end">
                <Button
                  onClick={() => setAppView('admin-login')}
                  variant="outline"
                  size="sm"
                >
                  Admin Login
                </Button>
              </div>
            </div>
          </>
        )}

        {customerView === 'menu' && <Menu />}
        
        {customerView === 'cart' && (
          <Cart
            onCheckout={() => setCustomerView('checkout')}
            onBack={() => setCustomerView('menu')}
          />
        )}
        
        {customerView === 'checkout' && (
          <Checkout
            onBack={() => setCustomerView('cart')}
            onSuccess={handleOrderSuccess}
          />
        )}
        
        {customerView === 'success' && (
          <OrderSuccess
            orderId={orderId}
            onBackToHome={handleBackToHome}
          />
        )}
      </div>
      
      <Toaster position="top-right" />
    </CartProvider>
  );
}