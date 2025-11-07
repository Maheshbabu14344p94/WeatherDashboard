import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: { showModal: false, selectedCity: null },
  reducers: {
    openModal: (state, action) => {
      state.showModal = true;
      state.selectedCity = action.payload;
    },
    closeModal: (state) => {
      state.showModal = false;
      state.selectedCity = null;
    },
  },
});

export const { openModal, closeModal } = uiSlice.actions;
export default uiSlice.reducer;
