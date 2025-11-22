import React from 'react';
import { Plus } from 'lucide-react';
import { Food } from '../../lib/types';
import { Button } from '../ui/button';
import { Card, CardContent, CardFooter } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface FoodCardProps {
  food: Food;
  onAddToCart: (food: Food) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food, onAddToCart }) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <ImageWithFallback
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3>{food.name}</h3>
          {food.category && (
            <Badge variant="secondary" className="text-xs">
              {food.category}
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {food.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-orange-500">₹{food.price.toFixed(2)}</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={() => onAddToCart(food)} 
          className="w-full bg-orange-500 hover:bg-orange-600"
        >
          <Plus className="size-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};