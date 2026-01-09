import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      const item = action.payload;
      const existing = state.items.find(
        i => i.productId === item.productId
      );

      if (existing) {
        existing.qty += item.qty;
      } else {
        state.items.push(item);
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter(
        i => i.productId !== action.payload
      );
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
