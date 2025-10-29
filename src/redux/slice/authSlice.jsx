import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { handleLogin } from "../../helperFun/userAuth";


export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await handleLogin(email, password);
      if (!response.success) return rejectWithValue(response.message);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message ||
        err.message ||
        "Something went wrong, please try again."

      )
    }
  }
);


const initialState = {
  loading: false,
  authInfo: null,
  error: null
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthInfo: (state, action) => {
      state.authInfo = action.payload;
      localStorage.setItem("authInfo", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.authInfo = null;
      localStorage.removeItem("authInfo");
      localStorage.removeItem("carts");
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.authInfo = action.payload;

        //store token in localStorage
        localStorage.setItem("authInfo", JSON.stringify(action.payload))
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  }
});

export const { logout, setAuthInfo } = authSlice.actions;
export default authSlice.reducer;