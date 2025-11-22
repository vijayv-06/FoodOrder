import React, { useState } from 'react';
import { ArrowLeft, Loader2, Smartphone, Copy, Check, QrCode } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { createOrder, processPayment } from '../../lib/api-supabase';
import { toast } from 'sonner@2.0.3';
import { Customer } from '../../lib/types';
import { QRCodeSVG } from 'qrcode.react';

interface CheckoutProps {
  onBack: () => void;
  onSuccess: (orderId: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ onBack, onSuccess }) => {
  const { cartItems, getTotalAmount, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [customer, setCustomer] = useState<Customer>({
    name: '',
    mobile: '',
    address: ''
  });

  // YOUR UPI DETAILS - Add your UPI ID here to receive payments
  const MERCHANT_UPI_ID = 'varsashri-1@okaxis'; // 👈 CHANGE THIS TO YOUR UPI ID
  const MERCHANT_NAME = 'Varsashri'; // 👈 CHANGE THIS TO YOUR BUSINESS NAME

  const subtotal = getTotalAmount();
  const deliveryFee = 40;
  const tax = subtotal * 0.05;
  const total = subtotal + deliveryFee + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCustomer(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handlePayment = async () => {
    if (!customer.name || !customer.address) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      // Generate UPI payment URL
      const upiPaymentUrl = generateUpiPaymentUrl(MERCHANT_UPI_ID, MERCHANT_NAME, total, customer.name);
      
      // Try to open UPI payment (works on mobile devices)
      const opened = window.open(upiPaymentUrl, '_blank');
      
      // Show success message
      toast.success('Payment link generated! Click the button below to pay', { duration: 5000 });
      
      // For demo: Auto-complete order after showing payment link
      // In production, payment verification would happen via webhook
      setTimeout(async () => {
        // Process payment
        const paymentResult = await processPayment(total, customer);
        
        if (paymentResult.success) {
          // Create order
          const orderItems = cartItems.map(item => ({
            foodId: item.food.id,
            foodName: item.food.name,
            price: item.food.price,
            quantity: item.quantity
          }));

          const order = await createOrder(customer, orderItems, total);
          
          // Clear cart
          clearCart();
          
          toast.success('Order placed successfully!');
          onSuccess(order.id);
        } else {
          toast.error('Failed to place order. Please try again.');
        }
        setLoading(false);
      }, 2000);
      
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  // Generate UPI payment URL
  const generateUpiPaymentUrl = (upiId: string, name: string, amount: number, teamName: string) => {
    const params = new URLSearchParams({
      pa: upiId,
      pn: name,
      am: amount.toFixed(2),
      cu: 'INR',
      tn: `Food Order - ${teamName}`
    });
    return `upi://pay?${params.toString()}`;
  };

  // Copy UPI payment URL to clipboard
  const copyPaymentUrl = () => {
    if (!customer.name || !customer.address) {
      toast.error('Please fill in team name and venue first');
      return;
    }
    
    const upiUrl = generateUpiPaymentUrl(MERCHANT_UPI_ID, MERCHANT_NAME, total, customer.name);
    navigator.clipboard.writeText(upiUrl);
    setCopied(true);
    toast.success('Payment URL copied to clipboard!');
    
    setTimeout(() => setCopied(false), 2000);
  };

  // Toggle QR code visibility
  const toggleQR = () => {
    if (!customer.name || !customer.address) {
      toast.error('Please fill in team name and venue first');
      return;
    }
    setShowQR(!showQR);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button onClick={onBack} variant="ghost" className="mb-6" disabled={loading}>
        <ArrowLeft className="size-4 mr-2" />
        Back to Cart
      </Button>

      <h2 className="mb-6">Checkout</h2>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Delivery Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Team Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={customer.name}
                  onChange={handleInputChange}
                  placeholder="Enter your team name"
                  disabled={loading}
                />
              </div>

              <div>
                <Label htmlFor="address">Venue or Room No *</Label>
                <Input
                  id="address"
                  name="address"
                  value={customer.address}
                  onChange={handleInputChange}
                  placeholder="e.g., Room 201, Lab 3, Canteen Area"
                  disabled={loading}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="size-5 text-green-600" />
                UPI Payment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm font-medium text-green-800 mb-2">
                  Pay using any UPI app
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-white px-2 py-1 rounded border">Google Pay</span>
                  <span className="text-xs bg-white px-2 py-1 rounded border">PhonePe</span>
                  <span className="text-xs bg-white px-2 py-1 rounded border">Paytm</span>
                  <span className="text-xs bg-white px-2 py-1 rounded border">BHIM</span>
                  <span className="text-xs bg-white px-2 py-1 rounded border">Amazon Pay</span>
                </div>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm font-medium mb-2">Payment will be sent to:</p>
                <p className="text-sm text-muted-foreground">
                  <span className="font-mono bg-white px-2 py-1 rounded">{MERCHANT_UPI_ID}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  (Merchant UPI ID)
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mb-6">
                {cartItems.map(item => (
                  <div key={item.food.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.food.name} x{item.quantity}
                    </span>
                    <span>₹{(item.food.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                
                <div className="border-t pt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span>₹{deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">GST (5%)</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between">
                      <span>Total</span>
                      <span className="text-orange-500">₹{total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handlePayment}
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 mr-2 animate-spin" />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <Smartphone className="size-4 mr-2" />
                    Pay ₹{total.toFixed(2)} via UPI
                  </>
                )}
              </Button>

              <Button 
                onClick={copyPaymentUrl}
                disabled={loading}
                variant="outline"
                className="w-full mt-2"
              >
                {copied ? (
                  <>
                    <Check className="size-4 mr-2 text-green-600" />
                    Payment URL Copied!
                  </>
                ) : (
                  <>
                    <Copy className="size-4 mr-2" />
                    Copy Payment URL
                  </>
                )}
              </Button>

              <Button 
                onClick={toggleQR}
                disabled={loading}
                variant="outline"
                className="w-full mt-2"
              >
                <QrCode className="size-4 mr-2" />
                {showQR ? 'Hide QR Code' : 'Generate QR to Pay'}
              </Button>

              {showQR && customer.name && customer.address && (
                <div className="mt-4 p-4 bg-white border-2 border-green-500 rounded-lg">
                  <p className="text-sm text-center mb-3">
                    Scan this QR code with any UPI app
                  </p>
                  <div className="flex justify-center">
                    <QRCodeSVG 
                      value={generateUpiPaymentUrl(MERCHANT_UPI_ID, MERCHANT_NAME, total, customer.name)}
                      size={200}
                      level="H"
                      includeMargin={true}
                    />
                  </div>
                  <div className="mt-3 text-center">
                    <p className="text-xs text-muted-foreground">
                      Amount: <span className="font-medium text-green-600">₹{total.toFixed(2)}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      To: <span className="font-mono text-xs">{MERCHANT_UPI_ID}</span>
                    </p>
                  </div>
                </div>
              )}
              
              <div className="mt-4 space-y-2">
                <p className="text-xs text-center text-muted-foreground">
                  🔒 Secure UPI payment • Money goes to merchant UPI ID
                </p>
                <p className="text-xs text-center text-muted-foreground border-t pt-3 mt-3">
                  This is created by <span className="font-medium text-orange-600">VIJAY V - CSE</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};