import api from "./api";


export const loginRequest = async (data) => {
  const res = await api.post("/auth/login", data);
  return res.data;
};

export const getMeRequest = async () => {
  const res = await api.get("/auth/me");
  return res.data;
};

export const logoutRequest = async () => {
  await api.post("/auth/logout");
};
