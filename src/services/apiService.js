import api from "./axiosConfig"

export async function login(loginData, captchToken) {
  const payload = { ...loginData, captchToken};
  try {
    const response = await api.post("/apiAuth/login", payload);
    return response.data;
  } catch (error) {
    throw new Error("Login failed");
  }
}