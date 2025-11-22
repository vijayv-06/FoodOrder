// Mock API functions - In production, these would call real backend endpoints
import { Food, Order, Customer, OrderItem } from './types';

const STORAGE_KEYS = {
  FOODS: 'food_ordering_foods',
  ORDERS: 'food_ordering_orders',
  ADMIN_TOKEN: 'food_ordering_admin_token',
};

// Initialize with dummy data
const initializeDummyData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.FOODS)) {
    const dummyFoods: Food[] = [
      {
        id: '1',
        name: 'Margherita Pizza',
        description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
        image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500',
        price: 12.99,
        category: 'Pizza'
      },
      {
        id: '2',
        name: 'Chicken Burger',
        description: 'Juicy grilled chicken burger with lettuce, tomato, and special sauce',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
        price: 9.99,
        category: 'Burgers'
      },
      {
        id: '3',
        name: 'Caesar Salad',
        description: 'Fresh romaine lettuce with caesar dressing, croutons, and parmesan',
        image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500',
        price: 8.99,
        category: 'Salads'
      },
      {
        id: '4',
        name: 'Pasta Carbonara',
        description: 'Creamy pasta with bacon, eggs, and parmesan cheese',
        image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500',
        price: 13.99,
        category: 'Pasta'
      },
      {
        id: '5',
        name: 'Sushi Platter',
        description: 'Assorted fresh sushi rolls with wasabi and soy sauce',
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500',
        price: 18.99,
        category: 'Sushi'
      },
      {
        id: '6',
        name: 'Chocolate Cake',
        description: 'Rich chocolate cake with chocolate ganache frosting',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500',
        price: 6.99,
        category: 'Desserts'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.FOODS, JSON.stringify(dummyFoods));
  }
  
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
  }
};

initializeDummyData();

// Admin API
export const adminLogin = async (email: string, password: string): Promise<{ token: string; admin: any }> => {
  // Mock admin credentials: admin@foodapp.com / admin123
  await new Promise(resolve => setTimeout(resolve, 500));
  
  if (email === 'admin@foodapp.com' && password === 'admin123') {
    const token = 'mock_jwt_token_' + Date.now();
    localStorage.setItem(STORAGE_KEYS.ADMIN_TOKEN, token);
    return {
      token,
      admin: { id: '1', name: 'Admin User', email }
    };
  }
  
  throw new Error('Invalid credentials');
};

export const adminLogout = () => {
  localStorage.removeItem(STORAGE_KEYS.ADMIN_TOKEN);
};

export const isAdminAuthenticated = (): boolean => {
  return !!localStorage.getItem(STORAGE_KEYS.ADMIN_TOKEN);
};

// Food API
export const getAllFoods = async (): Promise<Food[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const foods = localStorage.getItem(STORAGE_KEYS.FOODS);
  return foods ? JSON.parse(foods) : [];
};

export const addFood = async (food: Omit<Food, 'id'>): Promise<Food> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const foods = await getAllFoods();
  const newFood: Food = {
    ...food,
    id: Date.now().toString()
  };
  foods.push(newFood);
  localStorage.setItem(STORAGE_KEYS.FOODS, JSON.stringify(foods));
  return newFood;
};

export const updateFood = async (id: string, food: Partial<Food>): Promise<Food> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const foods = await getAllFoods();
  const index = foods.findIndex(f => f.id === id);
  if (index === -1) throw new Error('Food not found');
  
  foods[index] = { ...foods[index], ...food };
  localStorage.setItem(STORAGE_KEYS.FOODS, JSON.stringify(foods));
  return foods[index];
};

export const deleteFood = async (id: string): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const foods = await getAllFoods();
  const filtered = foods.filter(f => f.id !== id);
  localStorage.setItem(STORAGE_KEYS.FOODS, JSON.stringify(filtered));
};

// Order API
export const createOrder = async (customer: Customer, items: OrderItem[], totalAmount: number): Promise<Order> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const orders = await getAllOrders();
  const newOrder: Order = {
    id: Date.now().toString(),
    customer,
    items,
    totalAmount,
    paymentStatus: 'completed',
    orderStatus: 'pending',
    createdAt: new Date().toISOString()
  };
  
  orders.push(newOrder);
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  return newOrder;
};

export const getAllOrders = async (): Promise<Order[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const orders = localStorage.getItem(STORAGE_KEYS.ORDERS);
  return orders ? JSON.parse(orders) : [];
};

export const updateOrderStatus = async (id: string, status: Order['orderStatus']): Promise<Order> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const orders = await getAllOrders();
  const index = orders.findIndex(o => o.id === id);
  if (index === -1) throw new Error('Order not found');
  
  orders[index].orderStatus = status;
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  return orders[index];
};

// Payment API (Mock)
export const processPayment = async (amount: number, customerDetails: Customer): Promise<{ success: boolean; transactionId: string }> => {
  // Simulate payment processing
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Mock success (in real app, this would integrate with Razorpay or similar)
  return {
    success: true,
    transactionId: 'TXN' + Date.now()
  };
};
