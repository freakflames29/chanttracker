import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User, Session } from "@supabase/supabase-js";
interface AuthState {
  user: User | null;
  session: Session | null;
}

const initialState: AuthState = {
  user: null,
  session: null,
};

export const authSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {
    setUserAndSession: (state, action: PayloadAction<AuthState>) => {
      state.user = action.payload.user;
      state.session = action.payload.session;
    },
    clearUserAndSession: (state) => {
      state.user = null;
      state.session = null;
    },
  },
});

export const authActions = authSlice.actions;
export default authSlice;