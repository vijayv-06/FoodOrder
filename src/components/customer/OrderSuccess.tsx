import React from 'react';
import { CheckCircle, Home } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';

interface OrderSuccessProps {
  orderId: string;
  onBackToHome: () => void;
}

export const OrderSuccess: React.FC<OrderSuccessProps> = ({ orderId, onBackToHome }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <CheckCircle className="size-20 mx-auto text-green-500" />
            </div>
            
            <h2 className="mb-2">Order Placed Successfully!</h2>
            
            <p className="text-muted-foreground mb-6">
              Your order has been received and is being prepared. You will receive updates on your order status.
            </p>

            <div className="bg-muted p-4 rounded-lg mb-6">
              <p className="text-sm text-muted-foreground mb-1">Order ID</p>
              <p className="font-mono">{orderId}</p>
            </div>

            <div className="space-y-3">
              <Button onClick={onBackToHome} className="w-full bg-orange-500 hover:bg-orange-600">
                <Home className="size-4 mr-2" />
                Back to Home
              </Button>
            </div>

            <div className="mt-6 pt-6 border-t">
              <p className="text-sm text-muted-foreground">
                Thank you for ordering with FoodHub!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
