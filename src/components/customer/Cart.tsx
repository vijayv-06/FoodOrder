import React from 'react';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CartProps {
  onCheckout: () => void;
  onBack: () => void;
}

export const Cart: React.FC<CartProps> = ({ onCheckout, onBack }) => {
  const { cartItems, updateQuantity, removeFromCart, getTotalAmount } = useCart();
  const total = getTotalAmount();

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Button onClick={onBack} variant="ghost" className="mb-6">
          <ArrowLeft className="size-4 mr-2" />
          Back to Menu
        </Button>
        
        <div className="flex flex-col items-center justify-center py-16">
          <ShoppingBag className="size-24 text-muted-foreground mb-4" />
          <h2 className="mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Add some delicious items to get started</p>
          <Button onClick={onBack} className="bg-orange-500 hover:bg-orange-600">
            Browse Menu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button onClick={onBack} variant="ghost" className="mb-6">
        <ArrowLeft className="size-4 mr-2" />
        Back to Menu
      </Button>

      <h2 className="mb-6">Shopping Cart</h2>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map(item => (
            <Card key={item.food.id}>
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="size-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <ImageWithFallback
                      src={item.food.image}
                      alt={item.food.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="mb-1">{item.food.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {item.food.description}
                        </p>
                      </div>
                      <Button
                        onClick={() => removeFromCart(item.food.id)}
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-3">
                        <Button
                          onClick={() => updateQuantity(item.food.id, item.quantity - 1)}
                          variant="outline"
                          size="sm"
                          className="size-8 p-0"
                        >
                          <Minus className="size-4" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button
                          onClick={() => updateQuantity(item.food.id, item.quantity + 1)}
                          variant="outline"
                          size="sm"
                          className="size-8 p-0"
                        >
                          <Plus className="size-4" />
                        </Button>
                      </div>
                      
                      <span className="text-orange-500">
                        ₹{(item.food.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h3 className="mb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span>₹40.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">GST (5%)</span>
                  <span>₹{(total * 0.05).toFixed(2)}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span>Total</span>
                    <span className="text-orange-500">
                      ₹{(total + 40 + total * 0.05).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <Button 
                onClick={onCheckout} 
                className="w-full bg-orange-500 hover:bg-orange-600"
              >
                Proceed to Checkout
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};