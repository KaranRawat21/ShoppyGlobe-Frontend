import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAllProducts, getProductDetails } from "../../helperFun/fetchProducts";


//get all products
export const fetchAllProducts = createAsyncThunk(
  "products/fetchAllProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAllProducts();
      if (!response.success) return rejectWithValue(response.message);
      return response.data;

    } catch (err) {
      return rejectWithValue(err.message || "Failed to fetch products!");
    }
  }
);


const initialState = {
  error: null,
  products: [],
  loading: false,
  searchTerm: "",
}

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  }
});

export const { setSearchTerm } = productsSlice.actions;
export default productsSlice.reducer;