import { setupInterceptors } from "./interceptors";


let initialized = false;

export function initApi() {
  if (initialized) return;
  setupInterceptors();
  initialized = true;
}
