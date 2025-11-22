import React from 'react';
import { UtensilsCrossed, ShoppingBag, Package, LogOut } from 'lucide-react';
import { Button } from '../ui/button';

interface AdminSidebarProps {
  activeTab: 'foods' | 'orders';
  onTabChange: (tab: 'foods' | 'orders') => void;
  onLogout: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, onTabChange, onLogout }) => {
  return (
    <div className="w-64 bg-white border-r h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="size-8 text-orange-500" />
          <div>
            <h2 className="text-orange-500">FoodHub</h2>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <Button
          onClick={() => onTabChange('foods')}
          variant={activeTab === 'foods' ? 'default' : 'ghost'}
          className={`w-full justify-start ${activeTab === 'foods' ? 'bg-orange-500 hover:bg-orange-600' : ''}`}
        >
          <Package className="size-4 mr-3" />
          Food Management
        </Button>

        <Button
          onClick={() => onTabChange('orders')}
          variant={activeTab === 'orders' ? 'default' : 'ghost'}
          className={`w-full justify-start ${activeTab === 'orders' ? 'bg-orange-500 hover:bg-orange-600' : ''}`}
        >
          <ShoppingBag className="size-4 mr-3" />
          Order Management
        </Button>
      </nav>

      <div className="p-4 border-t">
        <Button onClick={onLogout} variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
          <LogOut className="size-4 mr-3" />
          Logout
        </Button>
      </div>
    </div>
  );
};
