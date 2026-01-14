"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { store, persistor } from "@/lib/store";
import AuthBootstrap from "./AuthBootstrap";
import { initApi } from "@/lib/api/init";

const queryClient = new QueryClient();





export default function Providers({ children }) {
  initApi(); // 🔥 runs ONCE at module load
  
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <AuthBootstrap>{children}</AuthBootstrap>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
}
