# 🍕 Food Ordering Web Application

Complete food ordering system with UPI payment integration, built with React, TypeScript, Tailwind CSS, and Supabase.

---

## 🚀 Quick Start

### Step 1: Setup Database

1. Open Supabase SQL Editor:
   ```
   https://app.supabase.com/project/zkyfnaucmuxzncrzoesu/sql/new
   ```

2. Copy all content from `FIGMA_SUPABASE_SETUP_INR.sql`

3. Paste and click **RUN**

4. Verify:
   ```
   Admins: 1
   Foods: 10 (prices in ₹)
   Orders: 0
   ```

### Step 2: Add Your UPI ID to Receive Payments

**File:** `/components/customer/Checkout.tsx` (lines 28-29)

```tsx
const MERCHANT_UPI_ID = 'yourname@paytm';     // ← Change to YOUR UPI ID
const MERCHANT_NAME = 'Your Business Name';   // ← Change to YOUR business name
```

**Example:**
```tsx
const MERCHANT_UPI_ID = '9876543210@paytm';
const MERCHANT_NAME = 'Food Express';
```

See `SETUP_YOUR_UPI_NOW.md` for detailed instructions.

### Step 3: Run the App

```bash
npm install
npm run dev
```

Open: http://localhost:5173/

---

## 💰 How Payment Works

1. Customer orders food (e.g., ₹499)
2. Goes to checkout
3. Enters their UPI ID
4. Clicks "Pay via UPI"
5. Their UPI app opens
6. Shows: "Pay ₹499 to **YOUR_UPI_ID**"
7. Customer confirms
8. 💰 **Money goes directly to YOUR UPI account!**

---

## 🎯 Features

### Customer Features:
- 🍔 Browse food menu with ₹ prices
- 🛒 Shopping cart
- 📱 **UPI Payment** (Google Pay, PhonePe, Paytm, BHIM)
- ₹ Indian Rupee pricing with 5% GST
- 📦 Order confirmation

### Admin Features:
- 🔐 Secure admin login
- ➕ Add/Edit/Delete food items
- 📋 View all orders
- 🔄 Update order status (Pending → Preparing → On the Way → Delivered)

### Payment:
- 📱 **UPI-only payment** system
- Pay using any UPI app
- Money goes directly to your UPI ID
- Automatic UPI app opening

---

## 💰 Pricing

### Sample Food Prices (INR):
- Pizzas: ₹499 - ₹549
- Burgers: ₹299 - ₹349
- Sushi: ₹799
- Desserts: ₹199 - ₹219

### Checkout Costs:
- **Delivery Fee:** ₹40.00
- **GST:** 5%

---

## 🏗️ Tech Stack

- React 18 + TypeScript
- Tailwind CSS
- shadcn/ui components
- Supabase (PostgreSQL)
- UPI Payment Integration

---

## 🧪 Testing

### Customer Flow:
1. Browse menu
2. Add items to cart
3. Checkout
4. Enter UPI ID: `test@paytm`
5. Fill details:
   - Name: Test User
   - Mobile: 9876543210
   - Address: 123 Test St, Mumbai
6. Click "Pay via UPI"
7. Order saved! ✅

### Admin Flow:
1. Click "Admin Login"
2. Email: `admin@foodapp.com`
3. Password: `admin123`
4. Manage foods and orders

---

## 📊 Database

**Project ID:** `zkyfnaucmuxzncrzoesu`

**Tables:**
1. **admins** - Admin users
2. **foods** - Menu items (₹ prices)
3. **orders** - Customer orders

**Admin Login:**
- Email: `admin@foodapp.com`
- Password: `admin123`

---

## 💡 Important Files

- `FIGMA_SUPABASE_SETUP_INR.sql` - Database setup with INR prices
- `SETUP_YOUR_UPI_NOW.md` - How to add your UPI ID
- `README.md` - This file

---

## 🆘 Need Help?

See `SETUP_YOUR_UPI_NOW.md` for:
- How to find your UPI ID
- Step-by-step setup
- Testing instructions
- Troubleshooting

---

**Start receiving UPI payments now!** 🚀💰📱