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
  if (!token || !isValidTokenJWT(token)) {
    throw new Error("400 — Token no proporcionado o proporcionado en formato incorrecto");
  }
  const { data } = await authRequest("/users/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!data) throw new Error("401 — El token provisto es inválido");
  return data;
}

export async function loginUser(
  email: string,
  password: string,
): Promise<{ token: string; user: CurrentUser }> {
  if (!email || !password ) throw new Error(`400 - no se ha proporcionado uno o más campos`);
  const { token } = await authRequest("/signin", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const user = await getCurrentUser(token);
  if (!user) throw new Error(`401 - no se ha encontrado al usuario con el correo electrónico especificado`);
  return { token, user };
}

export async function registerUser(
  email: string,
  password: string,
): Promise<CurrentUser> {
  if (!email || !password ) throw new Error(`400 - uno de los campos se rellenó de forma incorrecta`);
  const { data } = await authRequest("/signup", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  return data;
}


function isValidTokenJWT(token:string) {
  if (typeof token !== "string") return false;

  const trimmed = token.trim();
  const parts = trimmed.split(".");
  const base64UrlRegex = /^[A-Za-z0-9_-]+$/;

  if (parts.length !== 3) return false;
  if (!parts[0] || !parts[1] || !base64UrlRegex.test(parts[0]) || !base64UrlRegex.test(parts[1])) return false;
  if (parts[2] && !base64UrlRegex.test(parts[2])) return false;

  return true;
}