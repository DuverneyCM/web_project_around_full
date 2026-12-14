import type { CurrentUser } from "../types/types.js";

const AUTH_URL = "https://se-register-api.en.tripleten-services.com/v1";

async function authRequest(path: string, options: RequestInit = {}) {
  const res = await fetch(`${AUTH_URL}${path}`, {
    ...options,
    headers: {
    "Content-Type": "application/json",
    ...options.headers,
    },
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || error.message || "Error de autenticación");
  }
  return res.json();
}

export async function getCurrentUser(token: string): Promise<CurrentUser> {
  const { data } = await authRequest("/users/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
}

export async function loginUser(
  email: string,
  password: string,
): Promise<{ token: string; user: CurrentUser }> {
  const { token } = await authRequest("/signin", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const user = await getCurrentUser(token);
  return { token, user };
}

export async function registerUser(
  email: string,
  password: string,
): Promise<CurrentUser> {
  const { data } = await authRequest("/signup", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  return data;
}