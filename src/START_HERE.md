# 🚀 START HERE - Food Ordering App

## ✅ What You Have:

- ✅ UPI-only payment system
- ✅ Indian Rupee (₹) pricing
- ✅ Full food ordering app
- ✅ Admin panel

---

## 📋 Setup (3 Steps):

### 1️⃣ Setup Database (5 min)

Open: https://app.supabase.com/project/zkyfnaucmuxzncrzoesu/sql/new

Copy everything from: `FIGMA_SUPABASE_SETUP_INR.sql`

Paste and click **RUN** ✅

---

### 2️⃣ Add Your UPI ID (1 min)

**File:** `/components/customer/Checkout.tsx`

**Lines 28-29:**
```tsx
const MERCHANT_UPI_ID = 'YOUR_UPI@paytm';     // ← Your UPI ID
const MERCHANT_NAME = 'Your Business Name';   // ← Your name
```

Find your UPI ID:
- Google Pay → Profile → Bank
- PhonePe → Profile → UPI IDs
- Paytm → Profile → UPI & Bank

---

### 3️⃣ Run App

```bash
npm install
npm run dev
```

Open: http://localhost:5173/

---

## 💰 You're Done!

Customers can now:
1. Browse food menu (₹ prices)
2. Add to cart
3. Checkout
4. Pay via UPI
5. **Money goes to YOUR UPI account!** 💰

---

## 🧪 Test It:

**Admin Login:**
- Email: `admin@foodapp.com`
- Password: `admin123`

**Customer Test:**
- Add items to cart
- Checkout with any UPI ID
- Order placed! ✅

---

## 📚 Need More Help?

- **Database Setup:** `FIGMA_SUPABASE_SETUP_INR.sql`
- **UPI Setup:** `SETUP_YOUR_UPI_NOW.md`
- **Overview:** `README.md`

---

**That's it! Start taking orders!** 🍕💰📱
