import { configureStore } from "@reduxjs/toolkit";
import allProductsReducer from "./slice/ProductsSlice";
import cartReducer from "./slice/CartSlice";
import authReducer from "./slice/authSlice";
import popupReducer from "./slice/popupSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    allProducts: allProductsReducer,
    cartItems: cartReducer,
    popup: popupReducer,
  },
  preloadedState: {
    auth: {
      loading: false,
      authInfo: JSON.parse(localStorage.getItem("authInfo")),
      error: null
    },
    cartItems: {
      items: JSON.parse(localStorage.getItem("carts")) || [],
      loading: false,
      error: null
    },
  },
});

export default store;
