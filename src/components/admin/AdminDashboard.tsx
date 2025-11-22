import React, { useState } from 'react';
import { AdminSidebar } from './AdminSidebar';
import { FoodManagement } from './FoodManagement';
import { OrderManagement } from './OrderManagement';
import { adminLogout } from '../../lib/api-supabase';

interface AdminDashboardProps {
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'foods' | 'orders'>('foods');

  const handleLogout = () => {
    adminLogout();
    onLogout();
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        onLogout={handleLogout}
      />
      
      <div className="flex-1 overflow-auto">
        {activeTab === 'foods' ? <FoodManagement /> : <OrderManagement />}
      </div>
    </div>
  );
};