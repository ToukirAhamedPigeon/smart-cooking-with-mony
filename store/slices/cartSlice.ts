import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartItem {
  id: string;
  courseId: string;
  titleEn: string;
  titleBn: string;
  price: number;
  discountedPrice?: number;
  image: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  totalAmount: number;
  couponCode: string | null;
  discount: number;
}

const initialState: CartState = {
  items: [],
  totalAmount: 0,
  couponCode: null,
  discount: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) => item.courseId === action.payload.courseId
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      // Recalculate total
      state.totalAmount = state.items.reduce((total, item) => {
        const price = item.discountedPrice || item.price;
        return total + price * item.quantity;
      }, 0);
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.courseId !== action.payload
      );
      // Recalculate total
      state.totalAmount = state.items.reduce((total, item) => {
        const price = item.discountedPrice || item.price;
        return total + price * item.quantity;
      }, 0);
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ courseId: string; quantity: number }>
    ) => {
      const item = state.items.find(
        (item) => item.courseId === action.payload.courseId
      );
      if (item && action.payload.quantity > 0) {
        item.quantity = action.payload.quantity;
        // Recalculate total
        state.totalAmount = state.items.reduce((total, item) => {
          const price = item.discountedPrice || item.price;
          return total + price * item.quantity;
        }, 0);
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.totalAmount = 0;
      state.couponCode = null;
      state.discount = 0;
    },
    applyCoupon: (state, action: PayloadAction<{ code: string; discount: number }>) => {
      state.couponCode = action.payload.code;
      state.discount = action.payload.discount;
      // Apply discount to total
      const subtotal = state.totalAmount;
      state.totalAmount = subtotal - (subtotal * action.payload.discount) / 100;
    },
    removeCoupon: (state) => {
      const subtotal = state.items.reduce((total, item) => {
        const price = item.discountedPrice || item.price;
        return total + price * item.quantity;
      }, 0);
      state.totalAmount = subtotal;
      state.couponCode = null;
      state.discount = 0;
    },
    setCartFromCookies: (state, action: PayloadAction<CartItem[]>) => {
      state.items = action.payload;
      state.totalAmount = action.payload.reduce((total, item) => {
        const price = item.discountedPrice || item.price;
        return total + price * item.quantity;
      }, 0);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  applyCoupon,
  removeCoupon,
  setCartFromCookies,
} = cartSlice.actions;

export default cartSlice.reducer;