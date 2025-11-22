import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import logoImage from 'figma:asset/94cc182e5abb3682cb411e44a14d1163a5578f5b.png';

interface HeaderProps {
  onCartClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ImageWithFallback 
              src={logoImage} 
              alt="Sathak College Logo" 
              className="h-12 w-auto object-contain"
            />
            <div>
              <h1 className="text-orange-500">Welcome to MetaVers Hackathon-2025</h1>
              <p className="text-sm text-muted-foreground">(Order your food)</p>
            </div>
          </div>
          
          <Button onClick={onCartClick} variant="outline" className="relative">
            <ShoppingCart className="size-5 mr-2" />
            Cart
            {totalItems > 0 && (
              <Badge className="ml-2 bg-orange-500 hover:bg-orange-600">
                {totalItems}
              </Badge>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
};