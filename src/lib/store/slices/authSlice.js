import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null, // { id, name, role, branchId }
  isAuthenticated: false,
  permissions: [],
  dashboardBase: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.permissions = action.payload.permissions || [];
      state.dashboardBase = action.payload.dashboardBase;
    },
    clearUser(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.permissions = [];
      state.dashboardBase = null;
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
