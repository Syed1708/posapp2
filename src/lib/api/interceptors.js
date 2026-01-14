import api from "./api";
import { store } from "@/lib/store";
import { clearUser } from "@/lib/store/slices/authSlice";

let isLoggingOut = false;

export const setupInterceptors = () => {
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error?.response?.status;
      const url = error?.config?.url;

      // 🚫 Ignore login request failures
      if (url?.includes("/auth/login")) {
        return Promise.reject(error);
      }

      // 🚫 Ignore auth check on login page
      if (url?.includes("/auth/me") && window.location.pathname === "/login") {
        return Promise.reject(error);
      }

      // ✅ Only logout for real expired sessions
      if (status === 401 && !isLoggingOut) {
        isLoggingOut = true;

        store.dispatch(clearUser());
        store.dispatch({ type: "cart/clearCart" });

        if (typeof window !== "undefined") {
          window.location.replace("/login");
        }
      }

      return Promise.reject(error);
    }
  );
};
