// Type definitions for the Food Ordering Application

export interface Food {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  category?: string;
}

export interface CartItem {
  food: Food;
  quantity: number;
}

export interface Customer {
  name: string;
  mobile: string;
  address: string;
}

export interface OrderItem {
  foodId: string;
  foodName: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customer: Customer;
  items: OrderItem[];
  totalAmount: number;
  paymentStatus: 'pending' | 'completed' | 'failed';
  orderStatus: 'pending' | 'preparing' | 'on-the-way' | 'delivered';
  createdAt: string;
}

export interface Admin {
  id: string;
  name: string;
  email: string;
}