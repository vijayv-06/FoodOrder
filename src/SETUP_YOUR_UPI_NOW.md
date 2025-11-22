# 💰 Add Your UPI ID to Receive Payments

## 🎯 Quick Setup (2 Steps):

### Step 1: Find Your UPI ID

Open any UPI app on your phone:
- **Google Pay**: Profile → Bank account → See UPI ID
- **PhonePe**: Profile → UPI IDs → Copy
- **Paytm**: Profile → UPI & Bank → See UPI ID

**Example UPI IDs:**
- `9876543210@paytm`
- `yourname@okicici`
- `businessname@ybl`

---

### Step 2: Update Code with Your UPI

**File:** `/components/customer/Checkout.tsx`

**Find lines 28-29:**
```tsx
const MERCHANT_UPI_ID = 'yourname@paytm';
const MERCHANT_NAME = 'Your Business Name';
```

**Change to YOUR details:**
```tsx
const MERCHANT_UPI_ID = '9876543210@paytm';  // ← Your UPI ID
const MERCHANT_NAME = 'Food Express';        // ← Your business name
```

**Save & Restart:**
```bash
npm run dev
```

---

## ✅ Done!

Now when customers pay:
1. They click "Pay via UPI"
2. Their UPI app opens
3. Shows payment to **YOUR UPI ID**
4. They confirm
5. **💰 Money goes to YOUR account!**

---

## 🧪 Test It:

1. Open app on phone: `http://YOUR_IP:5173`
2. Add items to cart
3. Checkout
4. Enter any UPI ID (for testing)
5. Click "Pay via UPI"
6. **Your UPI app opens showing YOUR merchant ID!** ✅

---

## 💡 How Payment Works:

```
Customer orders food (₹499)
         ↓
Clicks "Pay via UPI"
         ↓
UPI app opens with: "Pay ₹499 to YOUR_UPI_ID"
         ↓
Customer confirms
         ↓
💰 Money transferred to YOUR account!
```

---

## 🔐 Is This Safe?

✅ **YES!** Your UPI ID in code is safe
- It's like sharing your email address
- Meant to be public for receiving payments
- Can't steal money with just UPI ID
- It's your receiving address only

---

## 📱 Supported UPI Apps:

- Google Pay (GPay)
- PhonePe
- Paytm
- BHIM UPI
- Amazon Pay
- Any UPI-enabled app!

---

**That's it! Add your UPI ID and start receiving payments!** 🚀💰
