import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getAllCartItems,
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeItem,
  deleteAllCart,
} from "../../helperFun/fetchCart"; // adjust path if needed

// ---------------------- Async Thunks ----------------------

// Fetch all cart items
export const fetchCartItems = createAsyncThunk(
  "cart/fetchCartItems",
  async (_, { rejectWithValue }) => {
    const res = await getAllCartItems();
    if (!res.success) return rejectWithValue(res.message);
    return res.data;
  }
);

// Add product to cart
export const addCartItem = createAsyncThunk(
  "cart/addCartItem",
  async ({ productId, quantity }, { rejectWithValue }) => {
    const res = await addToCart(productId, quantity);
    if (!res.success) return rejectWithValue(res.message);
    return res.data;
  }
);

// Increment quantity
export const incrementCartItem = createAsyncThunk(
  "cart/incrementCartItem",
  async (cartId, { rejectWithValue }) => {
    const res = await incrementQuantity(cartId);
    if (!res.success) return rejectWithValue(res.message);
    return res.data;
  }
);

// Decrement quantity
export const decrementCartItem = createAsyncThunk(
  "cart/decrementCartItem",
  async (cartId, { rejectWithValue }) => {
    const res = await decrementQuantity(cartId);
    if (!res.success) return rejectWithValue(res.message);
    return res.data;
  }
);

// Remove item
export const removeCartItem = createAsyncThunk(
  "cart/removeCartItem",
  async (cartId, { rejectWithValue }) => {
    const res = await removeItem(cartId);
    if (!res.success) return rejectWithValue(res.message);
    return res.data;
  }
);

// Clear cart
export const clearCartData = createAsyncThunk(
  "/cart/clearCart",
  async (_, { rejectWithValue }) => {
    const res = await deleteAllCart();
    if (!res.success) return rejectWithValue(res.message);
    return res.message;
  }
)

//save to localStorage
const saveToLocalStorage = (items) => {
  localStorage.setItem("carts", JSON.stringify(items));
}

// ---------------------- Slice ----------------------
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      // Fetch Cart Items
      .addCase(fetchCartItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCartItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        saveToLocalStorage(state.items);
      })
      .addCase(fetchCartItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add Cart Item
      .addCase(addCartItem.fulfilled, (state, action) => {
        const newItem = action.payload;

        const existingIndex = state.items.findIndex(
          (item) => item.productId._id === newItem.productId
        );

        if (existingIndex !== -1) {
          state.items[existingIndex] = newItem;
        } else {
          state.items.push(newItem);
        }

        saveToLocalStorage(state.items);
      })
      .addCase(addCartItem.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Increment Quantity
      .addCase(incrementCartItem.fulfilled, (state, action) => {
        const updated = action.payload;
        state.items = state.items.map((item) =>
          item._id === updated._id ? updated : item
        );
        saveToLocalStorage(state.items);

      })
      .addCase(incrementCartItem.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Decrement Quantity
      .addCase(decrementCartItem.fulfilled, (state, action) => {
        const updated = action.payload;
        console.log(updated)
        if (updated.quantity <= 0) {
          state.items = state.items.filter(item => item._id !== updated._id);
        } else {
          state.items = state.items.map((item) =>
            item._id === updated._id ? updated : item
          );
        }

        saveToLocalStorage(state.items);

      })
      .addCase(decrementCartItem.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Remove Item
      .addCase(removeCartItem.fulfilled, (state, action) => {
        const removed = action.payload;
        state.items = state.items.filter((item) => item._id !== removed._id);
        saveToLocalStorage(state.items);

      })
      .addCase(removeCartItem.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(clearCartData.fulfilled, (state) => {
        state.items = [];
        state.error = null;
        saveToLocalStorage(state.items);
      })
      .addCase(clearCartData.rejected, (state, action) => {
        state.error = action.payload;
      })
  },
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;
