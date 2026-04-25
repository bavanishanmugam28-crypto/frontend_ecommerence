import { createSlice } from "@reduxjs/toolkit";

const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

const initialState = {
  user: storedUser || null,
  isLoggedIn: !!storedUser,
  error: null,
  users: storedUsers,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {

    signup: (state, action) => {
      const { email, password } = action.payload;

      const exists = state.users.find((u) => u.email === email);

      if (exists) {
        state.error = "User already exists";
        return;
      }

      const newUser = { email, password };

      state.users.push(newUser);

      localStorage.setItem("users", JSON.stringify(state.users));

      state.error = null;
    },

    login: (state, action) => {
      const { email, password } = action.payload;

      // ⭐ ADMIN LOGIN
      if (email === "admin@gmail.com" && password === "admin123") {
        const adminUser = { email, role: "admin" };

        state.user = adminUser;
        state.isLoggedIn = true;
        state.error = null;

        localStorage.setItem("loggedInUser", JSON.stringify(adminUser));
        return;
      }

      // ⭐ NORMAL USER LOGIN
      const user = state.users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        const normalUser = { email, role: "user" };

        state.user = normalUser;
        state.isLoggedIn = true;
        state.error = null;

        localStorage.setItem("loggedInUser", JSON.stringify(normalUser));
      } else {
        state.error = "Invalid email or password";
        state.isLoggedIn = false;
      }
    },

    logout: (state) => {
      state.user = null;
      state.isLoggedIn = false;
      state.error = null;

      localStorage.removeItem("loggedInUser");
    },

    clearError: (state) => {
      state.error = null;
    },

  },
});

export const { signup, login, logout, clearError } = authSlice.actions;

export default authSlice.reducer;