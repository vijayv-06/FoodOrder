// Supabase API functions for the Food Ordering Application
import { supabase } from './supabase';
import { Food, Order, Customer, OrderItem, Admin } from './types';

// Helper function to hash passwords (simple version - in production use bcrypt)
const hashPassword = async (password: string): Promise<string> => {
  // Simple hash for demo - in production, use bcrypt or similar
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
};

// Admin API
export const adminLogin = async (email: string, password: string): Promise<{ token: string; admin: Admin }> => {
  try {
    const hashedPassword = await hashPassword(password);
    
    const { data, error } = await supabase
      .from('admins')
      .select('*')
      .eq('email', email)
      .eq('password', hashedPassword)
      .single();

    if (error || !data) {
      throw new Error('Invalid credentials');
    }

    // Create a simple token (in production, use JWT)
    const token = btoa(`${data.id}:${Date.now()}`);
    localStorage.setItem('supabase_admin_token', token);
    localStorage.setItem('supabase_admin_id', data.id);

    return {
      token,
      admin: {
        id: data.id,
        name: data.name,
        email: data.email
      }
    };
  } catch (error) {
    console.error('Login error:', error);
    throw new Error('Invalid credentials');
  }
};

export const adminLogout = () => {
  localStorage.removeItem('supabase_admin_token');
  localStorage.removeItem('supabase_admin_id');
};

export const isAdminAuthenticated = (): boolean => {
  return !!localStorage.getItem('supabase_admin_token');
};

// Food API
export const getAllFoods = async (): Promise<Food[]> => {
  try {
    const { data, error } = await supabase
      .from('foods')
      .select('*')
      .eq('is_available', true)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(item => ({
      id: item.id,
      name: item.name,
      description: item.description,
      image: item.image_url,
      price: item.price,
      category: item.category || undefined
    }));
  } catch (error) {
    console.error('Error fetching foods:', error);
    return [];
  }
};

export const addFood = async (food: Omit<Food, 'id'>): Promise<Food> => {
  try {
    const { data, error } = await supabase
      .from('foods')
      .insert([{
        name: food.name,
        description: food.description,
        image_url: food.image,
        price: food.price,
        category: food.category || null,
        is_available: true
      }])
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      name: data.name,
      description: data.description,
      image: data.image_url,
      price: data.price,
      category: data.category || undefined
    };
  } catch (error) {
    console.error('Error adding food:', error);
    throw error;
  }
};

export const updateFood = async (id: string, food: Partial<Food>): Promise<Food> => {
  try {
    const updateData: any = {};
    if (food.name !== undefined) updateData.name = food.name;
    if (food.description !== undefined) updateData.description = food.description;
    if (food.image !== undefined) updateData.image_url = food.image;
    if (food.price !== undefined) updateData.price = food.price;
    if (food.category !== undefined) updateData.category = food.category || null;

    const { data, error } = await supabase
      .from('foods')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      name: data.name,
      description: data.description,
      image: data.image_url,
      price: data.price,
      category: data.category || undefined
    };
  } catch (error) {
    console.error('Error updating food:', error);
    throw error;
  }
};

export const deleteFood = async (id: string): Promise<void> => {
  try {
    const { error } = await supabase
      .from('foods')
      .delete()
      .eq('id', id);

    if (error) throw error;
  } catch (error) {
    console.error('Error deleting food:', error);
    throw error;
  }
};

// Order API
export const createOrder = async (customer: Customer, items: OrderItem[], totalAmount: number): Promise<Order> => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .insert([{
        customer_name: customer.name,
        customer_mobile: customer.mobile,
        customer_address: customer.address,
        items: items,
        total_amount: totalAmount,
        payment_status: 'completed',
        order_status: 'pending',
        transaction_id: 'TXN' + Date.now()
      }])
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      customer: {
        name: data.customer_name,
        mobile: data.customer_mobile,
        address: data.customer_address
      },
      items: data.items,
      totalAmount: data.total_amount,
      paymentStatus: data.payment_status as any,
      orderStatus: data.order_status as any,
      createdAt: data.created_at
    };
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};

export const getAllOrders = async (): Promise<Order[]> => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(item => ({
      id: item.id,
      customer: {
        name: item.customer_name,
        mobile: item.customer_mobile,
        address: item.customer_address
      },
      items: item.items,
      totalAmount: item.total_amount,
      paymentStatus: item.payment_status as any,
      orderStatus: item.order_status as any,
      createdAt: item.created_at
    }));
  } catch (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
};

export const updateOrderStatus = async (id: string, status: Order['orderStatus']): Promise<Order> => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .update({ order_status: status })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      customer: {
        name: data.customer_name,
        mobile: data.customer_mobile,
        address: data.customer_address
      },
      items: data.items,
      totalAmount: data.total_amount,
      paymentStatus: data.payment_status as any,
      orderStatus: data.order_status as any,
      createdAt: data.created_at
    };
  } catch (error) {
    console.error('Error updating order status:', error);
    throw error;
  }
};

// Payment API (Mock)
export const processPayment = async (amount: number, customerDetails: Customer): Promise<{ success: boolean; transactionId: string }> => {
  // Simulate payment processing
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  return {
    success: true,
    transactionId: 'TXN' + Date.now()
  };
};
