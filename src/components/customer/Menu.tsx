import React, { useEffect, useState } from 'react';
import { Food } from '../../lib/types';
import { getAllFoods } from '../../lib/api-supabase';
import { FoodCard } from './FoodCard';
import { useCart } from '../../context/CartContext';
import { toast } from 'sonner@2.0.3';

export const Menu: React.FC = () => {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    try {
      const data = await getAllFoods();
      setFoods(data);
    } catch (error) {
      toast.error('Failed to load menu');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (food: Food) => {
    addToCart(food);
    toast.success(`${food.name} added to cart!`);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-96 bg-muted animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="mb-2">Our Menu</h2>
        <p className="text-muted-foreground">Choose from our delicious selection</p>
      </div>
      
      {foods.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No items available at the moment</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {foods.map(food => (
            <FoodCard key={food.id} food={food} onAddToCart={handleAddToCart} />
          ))}
        </div>
      )}
    </div>
  );
};