import { createSlice } from "@reduxjs/toolkit";

const popupSlice = createSlice({
  name: "popup",
  initialState: {
    showLoginPopup: false,
  },
  reducers: {
    openLoginPopup: (state) => {
      state.showLoginPopup = true;
    },
    closeLoginPopup: (state) => {
      state.showLoginPopup = false;
    },
  },
});

export const { openLoginPopup, closeLoginPopup } = popupSlice.actions;
export default popupSlice.reducer;
