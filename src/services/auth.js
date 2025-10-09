import axiosInstance from "./api";

export const login = async (credentials) => {
  const response = await axiosInstance.post("/auth/login", credentials);
  return response;
}

export const register = async (userInfo) => {
  const response = await axiosInstance.post("/auth/register", userInfo);
  return response;
}
