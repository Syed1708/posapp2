
import { store } from "@/lib/store";
import { clearUser } from "@/lib/store/slices/authSlice";
import api from "./api";

let isLoggingOut = false;

export const setupInterceptors = () => {
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error?.response?.status;

      if (status === 401 && !isLoggingOut) {
        isLoggingOut = true;

        // Clear redux auth state
        store.dispatch(clearUser());

        // Optional: clear cart / UI
        store.dispatch({ type: "cart/clearCart" });

        // Redirect to login
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
      }

      return Promise.reject(error);
    }
  );
};
